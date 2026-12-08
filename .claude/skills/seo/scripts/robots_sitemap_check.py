#!/usr/bin/env python3
"""robots.txt tester (RFC 9309 longest-match semantics) + XML sitemap hygiene checker.

Why not urllib.robotparser? It applies first-match order, not RFC 9309 / Google's
longest-match with allow-wins-ties, and it lacks '*' / '$' wildcard support.

Usage:
  python3 robots_sitemap_check.py --robots robots.txt --agent Googlebot --test /path /other?x=1
  python3 robots_sitemap_check.py --robots robots.txt --sitemap sitemap.xml --agent Googlebot
  python3 robots_sitemap_check.py --sitemap sitemap.xml            # hygiene only
  python3 robots_sitemap_check.py --robots robots.txt --diff old_robots.txt   # change monitor
Files are local (download them first) so the tool works offline and in CI.
Checks for sitemaps: >50,000 URLs, duplicates, non-absolute/mixed host or protocol, URLs
blocked by robots.txt for the agent, lastmod format, sitemap index handling (lists children).
"""
import argparse
import difflib
import re
import sys
import xml.etree.ElementTree as ET
from urllib.parse import urlsplit


def parse_robots(text):
    groups, cur_agents, cur_rules, last_was_agent = [], [], [], False
    sitemaps = []
    for raw in text.splitlines():
        line = raw.split("#", 1)[0].strip()
        if not line or ":" not in line:
            continue
        field, value = [x.strip() for x in line.split(":", 1)]
        field = field.lower()
        if field == "user-agent":
            if not last_was_agent and cur_agents:
                groups.append((cur_agents, cur_rules))
                cur_agents, cur_rules = [], []
            cur_agents.append(value.lower())
            last_was_agent = True
        elif field in ("allow", "disallow"):
            if cur_agents:
                cur_rules.append((field, value))
            last_was_agent = False
        elif field == "sitemap":
            sitemaps.append(value)
        else:
            last_was_agent = False
    if cur_agents:
        groups.append((cur_agents, cur_rules))
    return groups, sitemaps


def rules_for(groups, agent):
    """Most specific matching user-agent group(s); identical names are merged (RFC 9309)."""
    a = agent.lower()
    best_len, rules = -1, []
    for agents, rs in groups:
        for ga in agents:
            if ga != "*" and a.startswith(ga) or ga == a:
                if len(ga) > best_len:
                    best_len, rules = len(ga), list(rs)
                elif len(ga) == best_len:
                    rules += rs
    if best_len < 0:
        for agents, rs in groups:
            if "*" in agents:
                rules += rs
    return rules


def pattern_to_regex(p):
    anchored = p.endswith("$")
    if anchored:
        p = p[:-1]
    rx = "".join(".*" if ch == "*" else re.escape(ch) for ch in p)
    return re.compile("^" + rx + ("$" if anchored else ""))


def is_allowed(rules, path):
    best = None  # (length, is_allow)
    for kind, pat in rules:
        if pat == "":
            continue  # empty disallow = allow all; empty allow = no-op
        if pattern_to_regex(pat).match(path):
            ln = len(pat)
            allow = kind == "allow"
            if best is None or ln > best[0] or (ln == best[0] and allow and not best[1]):
                best = (ln, allow)
    if path == "/robots.txt":
        return True, "robots.txt is always allowed"
    if best is None:
        return True, "no matching rule"
    return best[1], f"matched {'allow' if best[1] else 'disallow'} rule (length {best[0]})"


def path_of(url):
    s = urlsplit(url)
    return (s.path or "/") + (("?" + s.query) if s.query else "")


def check_sitemap(path, rules):
    try:
        root = ET.parse(path).getroot()
    except ET.ParseError as e:
        print(f"[error] {path}: XML parse error: {e}")
        return 1
    tag = root.tag.split("}")[-1]
    locs, lastmods = [], []
    for child in root:
        loc = next((c.text.strip() for c in child if c.tag.endswith("loc") and c.text), None)
        lm = next((c.text.strip() for c in child if c.tag.endswith("lastmod") and c.text), None)
        if loc:
            locs.append(loc)
            lastmods.append(lm)
    errors = 0
    print(f"{path}: <{tag}> with {len(locs)} entries")
    if tag == "sitemapindex":
        for l in locs:
            print(f"  child sitemap: {l}")
        print("  (download children and run again on each)")
        return 0
    if len(locs) > 50000:
        print(f"[error] {len(locs)} URLs exceeds 50,000 per sitemap (split + use an index)")
        errors += 1
    dupes = {u for u in locs if locs.count(u) > 1} if len(locs) < 20000 else set()
    if dupes:
        print(f"[warning] {len(dupes)} duplicate URLs, e.g. {sorted(dupes)[:3]}")
    hosts, schemes = set(), set()
    rel = 0
    for u in locs:
        s = urlsplit(u)
        if not s.scheme or not s.netloc:
            rel += 1
        hosts.add(s.netloc)
        schemes.add(s.scheme)
    if rel:
        print(f"[error] {rel} non-absolute URLs (sitemaps require absolute URLs)")
        errors += 1
    if len(hosts) > 1:
        print(f"[warning] multiple hosts in one sitemap: {sorted(hosts)[:5]} (needs cross-submission/verification)")
    if "http" in schemes and "https" in schemes:
        print("[warning] mixed http and https URLs; list canonical (usually https) URLs only")
    bad_lm = [lm for lm in lastmods if lm and not re.match(r"^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2}(:\d{2}(\.\d+)?)?(Z|[+-]\d{2}:\d{2}))?$", lm)]
    if bad_lm:
        print(f"[warning] {len(bad_lm)} lastmod values not W3C Datetime, e.g. {bad_lm[:2]}")
    missing_lm = sum(1 for lm in lastmods if not lm)
    if missing_lm:
        print(f"[info] {missing_lm} URLs without lastmod (fine, but accurate lastmod helps recrawl)")
    if rules is not None:
        blocked = [u for u in locs if not is_allowed(rules, path_of(u))[0]]
        if blocked:
            print(f"[error] {len(blocked)} sitemap URLs are blocked by robots.txt for this agent, e.g. {blocked[:3]}")
            errors += 1
        else:
            print("[ok] no sitemap URLs blocked by robots.txt for this agent")
    print("[reminder] sitemaps should list only canonical, indexable, 200-status URLs; verify status with a crawler")
    return errors


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--robots")
    ap.add_argument("--agent", default="Googlebot")
    ap.add_argument("--test", nargs="*", default=[], help="paths or URLs to test")
    ap.add_argument("--sitemap", nargs="*", default=[])
    ap.add_argument("--diff", help="previous robots.txt to diff against (change monitoring)")
    a = ap.parse_args()
    rules, errors = None, 0
    if a.robots:
        text = open(a.robots, encoding="utf-8", errors="replace").read()
        groups, sms = parse_robots(text)
        rules = rules_for(groups, a.agent)
        print(f"robots.txt: {len(groups)} groups; {len(rules)} rules apply to '{a.agent}'; sitemaps declared: {sms or 'none'}")
        if any(k == "disallow" and v == "/" for k, v in rules):
            print(f"[CRITICAL unless intended] 'Disallow: /' applies to {a.agent}: the whole site is blocked for this agent")
            errors += 1
        for t in a.test:
            p = path_of(t) if "://" in t else t
            ok, why = is_allowed(rules, p)
            print(f"  {'ALLOWED' if ok else 'BLOCKED'}  {p}  ({why})")
        if a.diff:
            old = open(a.diff, encoding="utf-8", errors="replace").read().splitlines()
            d = list(difflib.unified_diff(old, text.splitlines(), "previous", "current", lineterm=""))
            print("robots.txt changes:" if d else "robots.txt unchanged")
            for line in d:
                print("  " + line)
    for sm in a.sitemap:
        errors += check_sitemap(sm, rules)
    sys.exit(1 if errors else 0)


if __name__ == "__main__":
    main()
