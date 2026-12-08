#!/usr/bin/env python3
"""Structural validator for the seo skill. Run from anywhere:
   python3 tests/validate_skill.py
Exit code 1 on any error."""
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
errors, warnings = [], []

# 1. Frontmatter
skill = open(os.path.join(ROOT, "SKILL.md"), encoding="utf-8").read()
m = re.match(r"^---\n(.*?)\n---\n", skill, re.S)
if not m:
    errors.append("SKILL.md: missing YAML frontmatter")
else:
    fm = dict(re.findall(r"^(\w+):\s*(.+)$", m.group(1), re.M))
    name, desc = fm.get("name", ""), fm.get("description", "")
    if not re.fullmatch(r"[a-z0-9-]{1,64}", name):
        errors.append(f"frontmatter name invalid: {name!r}")
    if name != os.path.basename(ROOT):
        warnings.append(f"name '{name}' differs from folder '{os.path.basename(ROOT)}'")
    if not desc or len(desc) > 1024 or "<" in desc or ">" in desc:
        errors.append(f"description invalid (len={len(desc)})")

# 2. Collect files
md_files, all_files = [], set()
for d, _, fs in os.walk(ROOT):
    for f in fs:
        p = os.path.relpath(os.path.join(d, f), ROOT)
        all_files.add(p)
        if os.path.getsize(os.path.join(ROOT, p)) == 0:
            errors.append(f"empty file: {p}")
        if f.endswith(".md"):
            md_files.append(p)

# 3. Path references
path_re = re.compile(r"`?((?:references|workflows|templates|scripts|tests)/[\w./-]+\.(?:md|py|csv|xml|txt))`?")
for p in md_files:
    txt = open(os.path.join(ROOT, p), encoding="utf-8").read()
    for ref in set(path_re.findall(txt)):
        if ref not in all_files:
            errors.append(f"{p}: references missing file {ref}")
    # bare reference names like "technical-seo §2" or "see technical-seo.md"
    for ref in set(re.findall(r"\b([a-z][a-z0-9-]+\.md)\b", txt)):
        if not any(f.endswith("/" + ref) or f == ref for f in all_files):
            errors.append(f"{p}: mentions unknown file {ref}")

# 4. Source IDs
reg = open(os.path.join(ROOT, "references", "source-registry.md"), encoding="utf-8").read()
ids = set(re.findall(r"^\| ([A-Z][A-Z0-9]*(?:-[A-Z0-9]+)*) \|", reg, re.M))
id_re = re.compile(r"\b((?:G|B|MS|OAI|ANT|SC|R|BK|C|IETF|W3C|RFC)[A-Z0-9]*(?:-[A-Z0-9]+)+|RFC\d{4}|SITEMAPS|SCHEMA|BCP47)\b")
for p in md_files:
    if p.endswith("source-registry.md"):
        continue
    txt = open(os.path.join(ROOT, p), encoding="utf-8").read()
    for cid in set(id_re.findall(txt)):
        if cid not in ids and not cid.startswith(("RFC9110", "RFC9111")):
            errors.append(f"{p}: unknown source ID {cid}")

print(f"Files: {len(all_files)} | markdown: {len(md_files)} | registry IDs: {len(ids)}")
for w in warnings:
    print("WARNING:", w)
for e in errors:
    print("ERROR:", e)
print("OK" if not errors else f"{len(errors)} error(s)")
sys.exit(1 if errors else 0)
