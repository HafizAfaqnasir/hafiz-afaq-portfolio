#!/usr/bin/env python3
"""Website Quality Audit (WQA) tagger: suggests one action tag per URL.

Adapted from the WQA in The SEO Blueprint (Stewart & Krevitt) and modernized for current
Google guidance. OUTPUT TAGS ARE SUGGESTIONS FOR HUMAN REVIEW. Never auto-apply redirects,
noindex, crawl blocks or deletions.

Input CSV columns (case-insensitive; missing optional columns are treated as unknown):
  url (required), status (HTTP code), indexable (true/false), canonical, page_type
  (e.g. product/category/blog/landing/tag/search), clicks, impressions, position,
  referring_domains, conversions, word_count, duplicate_of (URL of a near-duplicate, if known)

Usage: python3 wqa_tagger.py pages.csv [--out wqa.csv] [--thin 250] [--strike-min 6 --strike-max 20]
"""
import argparse
import csv
import sys
from collections import Counter

LOW_VALUE_TYPES = {"tag", "search", "filter", "archive", "author", "attachment"}
CONTENT_TYPES = {"blog", "post", "guide", "article", "resource", "news"}


def num(v, default=None):
    try:
        return float(str(v).replace(",", "").strip())
    except (TypeError, ValueError):
        return default


def truthy(v):
    return str(v).strip().lower() in {"true", "yes", "1", "indexable", "y"}


def tag(r, a):
    url = r.get("url", "")
    status = int(num(r.get("status"), 200))
    ptype = (r.get("page_type") or "").strip().lower()
    clicks = num(r.get("clicks"), 0)
    impr = num(r.get("impressions"), 0)
    pos = num(r.get("position"))
    rd = num(r.get("referring_domains"), 0)
    conv = num(r.get("conversions"), 0)
    wc = num(r.get("word_count"))
    canon = (r.get("canonical") or "").strip()
    dup = (r.get("duplicate_of") or "").strip()
    indexable = truthy(r.get("indexable", "true")) if r.get("indexable", "") != "" else True

    if status >= 500:
        return "Fix technical", f"server error {status}"
    if 300 <= status < 400:
        return "Fix technical", f"redirect {status}: update internal links to the final URL"
    if status in (404, 410):
        if rd > 0:
            return "301 redirect", f"{status} page still has {int(rd)} referring domains; redirect to the closest equivalent"
        return "Leave as is", f"{status} with no links: confirm intentional; remove internal links and sitemap entries"
    if canon and canon.rstrip("/") != url.rstrip("/"):
        return "Leave as is", "canonicalized elsewhere; verify the canonical is intentional and consistent"
    if dup:
        if clicks > 0 or rd > 0:
            return "301 redirect", f"near-duplicate of {dup}; consolidate into the stronger URL (merge content first)"
        return "Canonicalize", f"near-duplicate of {dup}; canonicalize, or redirect if it does not need to exist"
    if not indexable:
        if clicks > 0:
            return "Fix technical", "non-indexable but still receiving organic clicks; check whether the noindex was intended (recent change?)"
        return "Leave as is", "non-indexable by design (e.g. thank-you or account pages); verify"
    if ptype in LOW_VALUE_TYPES and clicks == 0:
        return "Noindex", f"{ptype} page with no search traffic; noindex (keep crawlable) or block the whole section if appropriate"
    if pos is not None and a.strike_min <= pos <= a.strike_max and impr > 0:
        if rd == 0 and (wc or 0) >= a.thin:
            return "Target with links", f"position {pos:.1f} with impressions; no referring domains (also check on-page fit)"
        return "Update on-page", f"striking distance (position {pos:.1f}, {int(impr)} impressions); improve intent fit, content, titles, internal links"
    if clicks == 0 and impr == 0 and rd == 0 and conv == 0:
        if ptype in CONTENT_TYPES:
            return "Update content", "no visibility, links or conversions; send to the content audit (improve, merge, or remove)"
        if wc is not None and wc < a.thin:
            return "Delete 404/410", "thin page with no traffic, links or conversions; confirm no business purpose first (or noindex if users need it)"
        return "Update on-page", "no search visibility; check intent, indexation and internal links before deciding"
    if ptype in CONTENT_TYPES and impr > 0 and (clicks / impr if impr else 0) < 0.005 and (pos or 99) <= 10:
        return "Update on-page", "ranks on page 1 but very low CTR; check title, snippet and SERP features"
    return "Leave as is", "performing or no clear issue"


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("pages")
    ap.add_argument("--out", default="wqa_tagged.csv")
    ap.add_argument("--thin", type=int, default=250, help="word count below which a page counts as thin")
    ap.add_argument("--strike-min", type=float, default=6)
    ap.add_argument("--strike-max", type=float, default=20)
    a = ap.parse_args()
    with open(a.pages, newline="", encoding="utf-8-sig") as f:
        rows = [{k.strip().lower(): (v or "").strip() for k, v in r.items()} for r in csv.DictReader(f)]
    if not rows or "url" not in rows[0]:
        sys.exit("input needs a 'url' column")
    for r in rows:
        r["suggested_action"], r["reason"] = tag(r, a)
        r["final_action"] = ""
        r["approval_required"] = "yes" if r["suggested_action"] in {"301 redirect", "Noindex", "Delete 404/410", "Canonicalize", "Block crawl"} else "no"
    with open(a.out, "w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=list(rows[0].keys()))
        w.writeheader()
        w.writerows(rows)
    c = Counter(r["suggested_action"] for r in rows)
    print(f"WQA suggestions for {len(rows)} URLs (human review required):")
    for k, v in c.most_common():
        print(f"  {k}: {v}")
    for r in rows[:15]:
        print(f"  - {r['suggested_action']:18s} {r['url']}  ({r['reason']})")
    print(f"Wrote {a.out}")


if __name__ == "__main__":
    main()
