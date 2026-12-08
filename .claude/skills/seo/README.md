# seo: Installation and Usage

A modular, evidence-driven SEO skill for Claude. It covers technical, content, keyword, entity, link, local, international, ecommerce, programmatic and enterprise SEO, AI search (AEO/GEO), analytics, CRO, migrations and automation.

## Install

**Claude Code (personal, all projects)**
```bash
mkdir -p ~/.claude/skills
unzip seo.zip -d ~/.claude/skills/
# result: ~/.claude/skills/seo/SKILL.md
```

**Claude Code (one project, shared with your team via git)**
```bash
mkdir -p .claude/skills && unzip seo.zip -d .claude/skills/
```

**Claude apps (claude.ai / desktop):** go to Settings › Capabilities › Skills, then upload the zip (the folder must contain SKILL.md at its root).

Check that it loaded: start Claude Code in a folder and run `/skills`, or ask "what skills do you have?"

## Invoke
Claude loads the skill automatically when a task involves SEO. To force it, name it directly:
- "Use the seo skill to audit example.com for the UK market."
- "Using seo, diagnose this GSC export after the May 2026 core update." (attach the CSVs)
- "seo: build a keyword map for a solar installer in Karachi, English + Roman Urdu."

## Scripts (Python 3.9+, standard library only)
```bash
python3 scripts/gsc_compare.py --before before.csv --after after.csv --key page
python3 scripts/gsc_compare.py --data daily.csv --split-date 2026-05-21 --key query --brand "brandname"
python3 scripts/hreflang_validator.py --sitemap sitemap.xml [--canonicals canon.csv]
python3 scripts/keyword_clusterer.py --keywords kws.csv [--serp serp.csv]
python3 scripts/prioritize_issues.py issues.csv
python3 scripts/wqa_tagger.py pages.csv          # Website Quality Audit suggestions
python3 scripts/robots_sitemap_check.py --robots robots.txt --agent Googlebot --test /path --sitemap sitemap.xml
python3 tests/validate_skill.py   # structural self-check
```
Fixtures to try them on are in `tests/fixtures/`.

## Folder map
- `SKILL.md`: router, principles, standards.
- `references/`: 19 domain references, including `source-registry.md`.
- `workflows/`: 13 procedures.
- `templates/`: 8 deliverable skeletons.
- `scripts/`: 6 tested helpers.
- `tests/`: validation, scenario tests, quality checklist, fixtures.
- `knowledge_inventory.md`, `CHANGELOG.md`, `UPDATE_PROTOCOL.md`, `LIMITATIONS.md`.
