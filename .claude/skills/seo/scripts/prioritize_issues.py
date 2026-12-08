#!/usr/bin/env python3
"""Score and rank SEO issues with the ICE-R internal prioritization model.

ICE-R = (Impact x Confidence) / (Effort x Risk_of_change), normalised to 0-100.
THIS IS AN INTERNAL PRIORITIZATION FRAMEWORK, NOT A GOOGLE RANKING SCORE.
Severity 'critical' always sorts first (e.g. site blocked/deindexed).

Input CSV columns (case-insensitive):
  id, title, category, severity (critical/high/medium/low), impact (1-5), confidence (1-5),
  effort (1-5), risk (1-5, risk of the change itself), owner [optional]
Output: ranked CSV + console summary with P1/P2/P3 buckets.
"""
import argparse
import csv
import sys

SEV_ORDER = {"critical": 0, "high": 1, "medium": 2, "low": 3}


def as_int(v, name, rid):
    try:
        x = int(float(v))
    except (TypeError, ValueError):
        sys.exit(f"issue {rid}: '{name}' must be 1-5, got {v!r}")
    if not 1 <= x <= 5:
        sys.exit(f"issue {rid}: '{name}' must be 1-5, got {x}")
    return x


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("issues")
    ap.add_argument("--out", default="issues_prioritized.csv")
    a = ap.parse_args()
    with open(a.issues, newline="", encoding="utf-8-sig") as f:
        rows = [{k.strip().lower(): (v or "").strip() for k, v in r.items()} for r in csv.DictReader(f)]
    if not rows:
        sys.exit("no issues found")
    max_raw = (5 * 5) / (1 * 1)
    for r in rows:
        rid = r.get("id", "?")
        i, c = as_int(r.get("impact"), "impact", rid), as_int(r.get("confidence"), "confidence", rid)
        e, k = as_int(r.get("effort"), "effort", rid), as_int(r.get("risk"), "risk", rid)
        sev = r.get("severity", "medium").lower()
        if sev not in SEV_ORDER:
            sys.exit(f"issue {rid}: severity must be one of {list(SEV_ORDER)}")
        r["severity"] = sev
        r["icer_score"] = round((i * c) / (e * k) / max_raw * 100, 1)
    rows.sort(key=lambda r: (0 if r["severity"] == "critical" else 1, -r["icer_score"], SEV_ORDER[r["severity"]]))
    for r in rows:
        s = r["icer_score"]
        p = "P1" if r["severity"] == "critical" or s >= 20 else ("P2" if s >= 8 else "P3")
        if r["severity"] == "high" and p == "P3":
            p = "P2"  # severity floor: high-severity issues never drop below P2
        r["priority"] = p
    with open(a.out, "w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=list(rows[0].keys()))
        w.writeheader()
        w.writerows(rows)
    print("ICE-R ranking (internal prioritization model, not a Google score)")
    for r in rows:
        print(f"  {r['priority']}  {r['icer_score']:>5}  [{r['severity']:8s}] {r.get('id', '')}: {r.get('title', '')}  ({r.get('owner', '')})")
    print(f"Wrote {a.out}")


if __name__ == "__main__":
    main()
