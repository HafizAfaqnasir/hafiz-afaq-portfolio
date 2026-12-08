#!/usr/bin/env python3
"""Cluster keywords by lexical similarity, or by SERP overlap when SERP data is supplied.

Input: --keywords CSV with a 'keyword' column (optional 'volume' column: tool estimate,
       kept as-is and labelled with --volume-source; never invented).
Optional: --serp CSV with columns keyword, url (top-10 organic URLs per keyword from a
       licensed SERP tool/API; do NOT scrape Google).
Method:
  * SERP mode: keywords are linked when they share >= --min-overlap URLs; clusters are
    connected components (union-find). This approximates "one page can rank for both".
  * Lexical mode: token-set Jaccard on normalised tokens (lowercase, stopwords removed,
    light plural stripping); greedy clustering around highest-volume/longest seeds.
Lexical clusters are a first pass only; validate intent on the live SERP.
Standard library only.
"""
import argparse
import csv
import re
import sys
from collections import defaultdict

# Generic stopwords only. Intent modifiers (best, price, how, near...) are KEPT as tokens, and
# lexical mode only merges keywords with the same intent_guess, so "best X" and "X price" stay apart.
# SERP-overlap mode (--serp) is still the better test of whether one page can rank for both.
STOP = set("""a an the of for to in on at by with and or is are be do does my your our
2024 2025 2026 2027 ki ka ke mein""".split())


def tokens(kw):
    t = re.findall(r"[\w']+", kw.lower(), flags=re.UNICODE)
    out = []
    for w in t:
        if w in STOP:
            continue
        if len(w) > 4 and w.endswith("ies"):
            w = w[:-3] + "y"
        elif len(w) > 3 and w.endswith("s") and not w.endswith("ss"):
            w = w[:-1]
        out.append(w)
    return frozenset(out)


def intent_guess(kw):
    k = kw.lower()
    if re.search(r"\b(buy|price|prices|cost|cheap|deal|discount|order|shop|for sale|qeemat)\b", k):
        return "transactional"
    if re.search(r"\b(best|top|vs|versus|review|reviews|compare|alternative|alternatives)\b", k):
        return "commercial-investigation"
    if re.search(r"\b(near me|in [a-z]+|nearby|open now)\b", k):
        return "local (verify)"
    if re.search(r"\b(how|what|why|when|guide|tutorial|ideas|meaning|kya|kaise)\b", k):
        return "informational"
    return "unclear (check SERP)"


class UF:
    def __init__(self, items):
        self.p = {i: i for i in items}

    def find(self, x):
        while self.p[x] != x:
            self.p[x] = self.p[self.p[x]]
            x = self.p[x]
        return x

    def union(self, a, b):
        ra, rb = self.find(a), self.find(b)
        if ra != rb:
            self.p[rb] = ra


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--keywords", required=True)
    ap.add_argument("--serp")
    ap.add_argument("--min-overlap", type=int, default=3, help="shared top-10 URLs to link keywords (SERP mode)")
    ap.add_argument("--threshold", type=float, default=0.5, help="Jaccard threshold (lexical mode)")
    ap.add_argument("--volume-source", default="unspecified tool", help="label for the volume column")
    ap.add_argument("--out", default="clusters.csv")
    a = ap.parse_args()

    kws, vol = [], {}
    with open(a.keywords, newline="", encoding="utf-8-sig") as f:
        r = csv.DictReader(f)
        cols = {c.strip().lower(): c for c in (r.fieldnames or [])}
        if "keyword" not in cols:
            sys.exit("keywords CSV needs a 'keyword' column")
        for row in r:
            k = row[cols["keyword"]].strip()
            if not k or k.lower() in vol:
                continue
            kws.append(k)
            v = row.get(cols.get("volume", ""), "") if "volume" in cols else ""
            try:
                vol[k.lower()] = float(str(v).replace(",", "")) if str(v).strip() else None
            except ValueError:
                vol[k.lower()] = None

    clusters = {}
    if a.serp:
        urls = defaultdict(set)
        with open(a.serp, newline="", encoding="utf-8-sig") as f:
            for row in csv.DictReader(f):
                row = {k.strip().lower(): (v or "").strip() for k, v in row.items()}
                urls[row["keyword"].lower()].add(row["url"].rstrip("/"))
        uf = UF([k.lower() for k in kws])
        keys = [k.lower() for k in kws]
        for i in range(len(keys)):
            for j in range(i + 1, len(keys)):
                if len(urls[keys[i]] & urls[keys[j]]) >= a.min_overlap:
                    uf.union(keys[i], keys[j])
        groups = defaultdict(list)
        for k in kws:
            groups[uf.find(k.lower())].append(k)
        method = f"serp-overlap>={a.min_overlap}"
        missing = [k for k in kws if not urls[k.lower()]]
        if missing:
            print(f"Note: {len(missing)} keywords had no SERP rows and stay as singletons.")
    else:
        toks = {k: tokens(k) for k in kws}
        order = sorted(kws, key=lambda k: (-(vol.get(k.lower()) or 0), len(k)))
        assigned, groups = set(), {}
        for seed in order:
            if seed in assigned:
                continue
            grp = [seed]
            assigned.add(seed)
            for k in order:
                if k in assigned:
                    continue
                s, t = toks[seed], toks[k]
                if intent_guess(seed) != intent_guess(k):
                    continue
                if s and t and len(s & t) / len(s | t) >= a.threshold:
                    grp.append(k)
                    assigned.add(k)
            groups[seed] = grp
        method = f"lexical-jaccard>={a.threshold}"

    rows = []
    for cid, (_, members) in enumerate(sorted(groups.items(), key=lambda t: -sum(vol.get(m.lower()) or 0 for m in t[1])), 1):
        members.sort(key=lambda m: -(vol.get(m.lower()) or 0))
        primary = members[0]
        total = sum(vol.get(m.lower()) or 0 for m in members)
        has_vol = any(vol.get(m.lower()) is not None for m in members)
        for m in members:
            rows.append({"cluster_id": f"C{cid:03d}", "primary_keyword": primary, "keyword": m,
                         "volume": "" if vol.get(m.lower()) is None else int(vol[m.lower()]),
                         "cluster_volume": int(total) if has_vol else "",
                         "volume_source": a.volume_source if has_vol else "none",
                         "intent_guess": intent_guess(m), "method": method})
    with open(a.out, "w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=list(rows[0].keys()))
        w.writeheader()
        w.writerows(rows)
    n_clusters = len({r["cluster_id"] for r in rows})
    print(f"{len(kws)} keywords -> {n_clusters} clusters ({method}). Wrote {a.out}")
    for cid in sorted({r["cluster_id"] for r in rows})[:10]:
        mem = [r["keyword"] for r in rows if r["cluster_id"] == cid]
        print(f"  {cid}: {mem[0]}  (+{len(mem) - 1})  e.g. {', '.join(mem[1:4])}")
    print("Intent labels are regex guesses; confirm on the live SERP in the target market.")


if __name__ == "__main__":
    main()
