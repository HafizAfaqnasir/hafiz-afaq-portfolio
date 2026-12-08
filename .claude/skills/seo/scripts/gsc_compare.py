#!/usr/bin/env python3
"""Compare two Google Search Console performance exports (period A vs period B).

Input: CSV exports with a key column (e.g. "Top pages"/"Page"/"Query") and
Clicks, Impressions, CTR, Position columns (GSC UI export or API output), OR a
single CSV with a 'date' column plus --split-date.

Outputs winners/losers and classifies each change as position-, CTR- or
demand-driven (heuristic, labelled as such). Standard library only.

Examples:
  python3 gsc_compare.py --before before.csv --after after.csv --key page
  python3 gsc_compare.py --data daily.csv --split-date 2026-05-21 --key query --brand "acme|acmee"
"""
import argparse
import csv
import re
import sys
from collections import defaultdict

ALIASES = {
    "clicks": ["clicks"],
    "impressions": ["impressions", "impr."],
    "position": ["position", "average position", "avg. position"],
    "date": ["date"],
}
KEY_ALIASES = {
    "page": ["page", "pages", "top pages", "landing page", "url", "address"],
    "query": ["query", "queries", "top queries", "keyword"],
    "country": ["country", "countries"],
    "device": ["device", "devices"],
}


def norm(h):
    return h.strip().lower()


def find_col(headers, wanted, key=None):
    hs = {norm(h): h for h in headers}
    if key:
        names = KEY_ALIASES.get(key, [key])
        for h in headers:
            if norm(h) in names:
                return h
        return None
    for alias in ALIASES[wanted]:
        if alias in hs:
            return hs[alias]
    return None


def to_num(v):
    if v is None:
        return 0.0
    v = str(v).strip().replace(",", "")
    if v.endswith("%"):
        v = v[:-1]
    try:
        return float(v)
    except ValueError:
        return 0.0


def load(path, key, split_date=None):
    with open(path, newline="", encoding="utf-8-sig") as f:
        r = csv.DictReader(f)
        headers = r.fieldnames or []
        kc = find_col(headers, None, key)
        cc, ic, pc = (find_col(headers, x) for x in ("clicks", "impressions", "position"))
        dc = find_col(headers, "date")
        if not (kc and cc and ic):
            sys.exit(f"{path}: need columns for '{key}', clicks, impressions. Found: {headers}")
        out = [defaultdict(lambda: [0.0, 0.0, 0.0]), defaultdict(lambda: [0.0, 0.0, 0.0])]
        for row in r:
            bucket = 0
            if split_date:
                if not dc:
                    sys.exit("--split-date requires a 'date' column")
                bucket = 0 if row[dc] < split_date else 1
            k = row[kc].strip()
            c, i = to_num(row[cc]), to_num(row[ic])
            p = to_num(row[pc]) if pc else 0.0
            agg = out[bucket][k]
            agg[0] += c
            agg[1] += i
            agg[2] += p * i  # impression-weighted position
        return out if split_date else out[0]


def finalize(d):
    res = {}
    for k, (c, i, pw) in d.items():
        res[k] = {"clicks": c, "impr": i, "ctr": (c / i if i else 0.0), "pos": (pw / i if i else 0.0)}
    return res


def classify(a, b):
    """Heuristic driver label. Not a causal claim."""
    if a["impr"] == 0 and b["impr"] > 0:
        return "new"
    if b["impr"] == 0 and a["impr"] > 0:
        return "lost-visibility"
    dpos = b["pos"] - a["pos"]  # positive = worse
    dimpr = (b["impr"] - a["impr"]) / a["impr"] if a["impr"] else 0
    dctr = (b["ctr"] - a["ctr"]) / a["ctr"] if a["ctr"] else 0
    if a["pos"] and dpos >= 2:
        return "position-loss"
    if a["pos"] and dpos <= -2:
        return "position-gain"
    if abs(dpos) < 1.5 and dctr <= -0.2 and abs(dimpr) < 0.25:
        return "ctr-drop (check SERP features/AI Overviews/titles)"
    if abs(dpos) < 1.5 and dimpr <= -0.25:
        return "demand-or-coverage-drop (check Trends/seasonality)"
    if abs(dpos) < 1.5 and dimpr >= 0.25:
        return "demand-or-coverage-gain"
    return "mixed/minor"


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--before")
    ap.add_argument("--after")
    ap.add_argument("--data", help="single CSV with a date column")
    ap.add_argument("--split-date", help="YYYY-MM-DD; rows before go to period A")
    ap.add_argument("--key", default="page", help="key column: page or query (default page)")
    ap.add_argument("--brand", help="regex for brand queries to exclude/segment (only with --key query)")
    ap.add_argument("--top", type=int, default=15)
    ap.add_argument("--out", help="write full comparison CSV here")
    a = ap.parse_args()

    if a.data and a.split_date:
        A, B = load(a.data, a.key, a.split_date)
    elif a.before and a.after:
        A, B = load(a.before, a.key), load(a.after, a.key)
    else:
        ap.error("use --before/--after or --data/--split-date")
    A, B = finalize(A), finalize(B)

    brand_re = re.compile(a.brand, re.I) if a.brand else None
    rows = []
    for k in set(A) | set(B):
        x = A.get(k, {"clicks": 0, "impr": 0, "ctr": 0, "pos": 0})
        y = B.get(k, {"clicks": 0, "impr": 0, "ctr": 0, "pos": 0})
        seg = "brand" if (brand_re and brand_re.search(k)) else "non-brand"
        rows.append({
            "key": k, "segment": seg,
            "clicks_a": round(x["clicks"]), "clicks_b": round(y["clicks"]),
            "clicks_delta": round(y["clicks"] - x["clicks"]),
            "impr_a": round(x["impr"]), "impr_b": round(y["impr"]),
            "ctr_a": round(x["ctr"] * 100, 2), "ctr_b": round(y["ctr"] * 100, 2),
            "pos_a": round(x["pos"], 1), "pos_b": round(y["pos"], 1),
            "driver_heuristic": classify(x, y),
        })

    def tot(seg=None):
        s = [r for r in rows if seg is None or r["segment"] == seg]
        return sum(r["clicks_a"] for r in s), sum(r["clicks_b"] for r in s)

    ca, cb = tot()
    print(f"Total clicks: A={ca}  B={cb}  delta={cb - ca} ({((cb - ca) / ca * 100 if ca else 0):+.1f}%)")
    if brand_re:
        for seg in ("brand", "non-brand"):
            x, y = tot(seg)
            print(f"  {seg:9s}: A={x}  B={y}  delta={y - x} ({((y - x) / x * 100 if x else 0):+.1f}%)")
    drivers = defaultdict(int)
    for r in rows:
        if r["clicks_delta"] < 0:
            drivers[r["driver_heuristic"]] += -r["clicks_delta"]
    if drivers:
        print("\nClick losses by heuristic driver (not causal proof):")
        for d, v in sorted(drivers.items(), key=lambda t: -t[1]):
            print(f"  {d}: -{v}")
    rows.sort(key=lambda r: r["clicks_delta"])
    print(f"\nTop {a.top} losers:")
    for r in rows[: a.top]:
        if r["clicks_delta"] >= 0:
            break
        print(f"  {r['clicks_delta']:>7}  pos {r['pos_a']}->{r['pos_b']}  ctr {r['ctr_a']}%->{r['ctr_b']}%  [{r['driver_heuristic']}]  {r['key']}")
    print(f"\nTop {a.top} winners:")
    for r in reversed(rows[-a.top:]):
        if r["clicks_delta"] <= 0:
            break
        print(f"  +{r['clicks_delta']:>6}  pos {r['pos_a']}->{r['pos_b']}  [{r['driver_heuristic']}]  {r['key']}")
    if a.out:
        with open(a.out, "w", newline="", encoding="utf-8") as f:
            w = csv.DictWriter(f, fieldnames=list(rows[0].keys()))
            w.writeheader()
            w.writerows(rows)
        print(f"\nWrote {len(rows)} rows to {a.out}")


if __name__ == "__main__":
    main()
