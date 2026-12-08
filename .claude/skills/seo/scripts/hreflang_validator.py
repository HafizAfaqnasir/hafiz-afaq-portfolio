#!/usr/bin/env python3
"""Validate hreflang clusters (reciprocity, self-reference, codes, x-default, duplicates).

Input options:
  --sitemap FILE.xml   XML sitemap(s) using <xhtml:link rel="alternate" hreflang=...>
  --csv FILE.csv       columns: url, hreflang, alternate_url  (one row per annotation,
                       e.g. exported from a crawler's hreflang tab)
Optional: --canonicals FILE.csv with columns url, canonical (to flag non-canonical targets)

Checks (based on Google's documented hreflang requirements and BCP 47 / ISO codes):
  - invalid language/region codes (e.g. en-UK, pk), malformed tags
  - missing self-reference
  - missing return links (non-reciprocal)
  - same hreflang value pointing to different URLs on one page
  - one URL used for multiple hreflang values (warning; legitimate for some setups)
  - missing x-default (warning)
  - alternates that are not self-canonical (if canonicals supplied)
Standard library only.
"""
import argparse
import csv
import re
import sys
import xml.etree.ElementTree as ET
from collections import defaultdict

# ISO 639-1 language codes (complete list of 2-letter codes)
ISO639_1 = set("""aa ab ae af ak am an ar as av ay az ba be bg bh bi bm bn bo br bs ca ce ch co cr cs cu cv cy da de dv dz ee el en eo es et eu fa ff fi fj fo fr fy ga gd gl gn gu gv ha he hi ho hr ht hu hy hz ia id ie ig ii ik io is it iu ja jv ka kg ki kj kk kl km kn ko kr ks ku kv kw ky la lb lg li ln lo lt lu lv mg mh mi mk ml mn mr ms mt my na nb nd ne ng nl nn no nr nv ny oc oj om or os pa pi pl ps pt qu rm rn ro ru rw sa sc sd se sg si sk sl sm sn so sq sr ss st su sv sw ta te tg th ti tk tl tn to tr ts tt tw ty ug uk ur uz ve vi vo wa wo xh yi yo za zh zu""".split())
# ISO 3166-1 alpha-2 (officially assigned)
ISO3166 = set("""AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BV BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY HK HM HN HR HT HU ID IE IL IM IN IO IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TF TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS YE YT ZA ZM ZW""".split())
COMMON_MISTAKES = {"uk": "language 'uk' is Ukrainian; for the United Kingdom use en-GB",
                   "en-uk": "use en-GB (UK is not an ISO 3166-1 code)",
                   "pk": "'pk' is not a language; use ur-PK or en-PK",
                   "jp": "use ja (language) / ja-JP", "cn": "use zh-CN or zh-Hans", "kr": "use ko / ko-KR",
                   "dk": "use da / da-DK", "se": "'se' is Northern Sami; Swedish is sv", "gr": "use el / el-GR",
                   "ae": "'ae' is Avestan; for UAE use ar-AE or en-AE"}
TAG_RE = re.compile(r"^([a-zA-Z]{2,3})(?:-([A-Za-z]{4}))?(?:-([A-Za-z]{2}|\d{3}))?$")


def check_code(code):
    """Return (severity, message) or None. Valid-but-suspicious codes are warnings."""
    c = code.strip()
    if c.lower() == "x-default":
        return None
    hint = COMMON_MISTAKES.get(c.lower())
    m = TAG_RE.match(c)
    if not m:
        return ("error", hint or "malformed tag (expected language[-Script][-REGION], e.g. en-GB, zh-Hant-TW)")
    lang, script, region = m.groups()
    if len(lang) == 2 and lang.lower() not in ISO639_1:
        return ("error", hint or f"unknown ISO 639-1 language '{lang}'")
    if region and region.isalpha() and region.upper() not in ISO3166:
        return ("error", hint or f"unknown ISO 3166-1 region '{region}'")
    if hint:
        return ("warning", "valid code but often a mistake: " + hint)
    return None


def load_sitemap(paths):
    ann = defaultdict(dict)  # page -> {hreflang: url}
    multi = []
    for p in paths:
        try:
            tree = ET.parse(p)
        except ET.ParseError as e:
            sys.exit(f"{p}: XML parse error: {e}")
        for url_el in tree.getroot():
            if not url_el.tag.endswith("url"):
                continue
            loc = next((c.text.strip() for c in url_el if c.tag.endswith("loc") and c.text), None)
            if not loc:
                continue
            for c in url_el:
                if c.tag.endswith("link") and c.get("rel") == "alternate" and c.get("hreflang"):
                    hl, href = c.get("hreflang"), c.get("href", "").strip()
                    if hl in ann[loc] and ann[loc][hl] != href:
                        multi.append((loc, hl, ann[loc][hl], href))
                    ann[loc][hl] = href
    return ann, multi


def load_csv(path):
    ann = defaultdict(dict)
    multi = []
    with open(path, newline="", encoding="utf-8-sig") as f:
        r = csv.DictReader(f)
        need = {"url", "hreflang", "alternate_url"}
        if not need.issubset({h.strip().lower() for h in r.fieldnames or []}):
            sys.exit(f"{path}: needs columns {sorted(need)}")
        for row in r:
            row = {k.strip().lower(): (v or "").strip() for k, v in row.items()}
            u, hl, alt = row["url"], row["hreflang"], row["alternate_url"]
            if hl in ann[u] and ann[u][hl] != alt:
                multi.append((u, hl, ann[u][hl], alt))
            ann[u][hl] = alt
    return ann, multi


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--sitemap", nargs="+")
    ap.add_argument("--csv")
    ap.add_argument("--canonicals")
    ap.add_argument("--out", help="write issues CSV")
    a = ap.parse_args()
    if a.sitemap:
        ann, multi = load_sitemap(a.sitemap)
    elif a.csv:
        ann, multi = load_csv(a.csv)
    else:
        ap.error("provide --sitemap or --csv")

    canon = {}
    if a.canonicals:
        with open(a.canonicals, newline="", encoding="utf-8-sig") as f:
            for row in csv.DictReader(f):
                row = {k.strip().lower(): (v or "").strip() for k, v in row.items()}
                canon[row["url"]] = row["canonical"]

    issues = []

    def add(sev, url, issue, detail=""):
        issues.append({"severity": sev, "url": url, "issue": issue, "detail": detail})

    for u, hl, x, y in multi:
        add("error", u, "same hreflang value points to different URLs", f"{hl}: {x} | {y}")
    for page, alts in ann.items():
        for hl, alt in alts.items():
            err = check_code(hl)
            if err:
                add(err[0], page, f"hreflang code problem '{hl}'", err[1])
            if not alt.startswith(("http://", "https://")):
                add("error", page, "relative or empty alternate URL", f"{hl}: {alt}")
            if alt != page:
                back = ann.get(alt)
                if back is None:
                    add("error", page, "alternate has no hreflang annotations (no return link)", f"{hl} -> {alt}")
                elif page not in back.values():
                    add("error", page, "missing return link (non-reciprocal)", f"{hl} -> {alt}")
            if canon and alt in canon and canon[alt] and canon[alt] != alt:
                add("error", page, "alternate is not self-canonical", f"{alt} canonical -> {canon[alt]}")
        if page not in alts.values():
            add("error", page, "missing self-referencing hreflang", "")
        if "x-default" not in {h.lower() for h in alts}:
            add("warning", page, "no x-default", "recommended for language/country selector or fallback")
        vals = defaultdict(list)
        for hl, alt in alts.items():
            vals[alt].append(hl)
        for alt, hls in vals.items():
            non_default = [h for h in hls if h.lower() != "x-default"]
            if len(non_default) > 1:
                add("warning", page, "one URL used for multiple hreflang values", f"{alt}: {', '.join(non_default)}")

    # Cluster completeness: every member should list the same set of alternates.
    seen = set()
    for start in ann:
        if start in seen:
            continue
        cluster, stack = set(), [start]
        while stack:
            u = stack.pop()
            if u in cluster:
                continue
            cluster.add(u)
            stack.extend(v for v in ann.get(u, {}).values() if v not in cluster)
        seen |= cluster
        members = {u for u in cluster if u in ann}
        for u in members:
            missing = sorted(cluster - set(ann[u].values()))
            if missing:
                add("warning", u, "incomplete cluster: page omits alternates listed elsewhere in its cluster",
                    ", ".join(missing[:5]))

    errs = sum(1 for i in issues if i["severity"] == "error")
    warns = len(issues) - errs
    print(f"Pages with annotations: {len(ann)} | errors: {errs} | warnings: {warns}")
    by = defaultdict(int)
    for i in issues:
        by[(i["severity"], i["issue"])] += 1
    for (sev, iss), n in sorted(by.items(), key=lambda t: (t[0][0] != "error", -t[1])):
        print(f"  [{sev}] {iss}: {n}")
    for i in issues[:25]:
        print(f"    - {i['severity']}: {i['url']} :: {i['issue']} {('(' + i['detail'] + ')') if i['detail'] else ''}")
    if a.out:
        with open(a.out, "w", newline="", encoding="utf-8") as f:
            w = csv.DictWriter(f, fieldnames=["severity", "url", "issue", "detail"])
            w.writeheader()
            w.writerows(issues)
        print(f"Wrote {len(issues)} issues to {a.out}")
    sys.exit(1 if errs else 0)


if __name__ == "__main__":
    main()
