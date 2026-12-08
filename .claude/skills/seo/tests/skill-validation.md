# Skill Validation Record

Run on 2026-11-05 with `python3 tests/validate_skill.py` (structure) and the fixture runs below (scripts).

## Structure checks (validate_skill.py)
- SKILL.md has YAML frontmatter with `name` (kebab-case, ≤64 chars, matches the folder) and `description` (≤1024 chars, no angle brackets).
- Every `references/`, `workflows/`, `templates/`, `scripts/` and `tests/` path mentioned in any .md file exists.
- Every source ID cited in brackets (e.g., `[G-SPAM]`) exists in `references/source-registry.md`.
- There are no empty files.

## Script tests (fixtures in `tests/fixtures/`)

| Script | Test | Expected | Result |
|---|---|---|---|
| robots_sitemap_check.py | Googlebot vs `/search` when a specific Googlebot group exists | ALLOWED (the `*` group doesn't apply when a specific group matches, per RFC 9309) | Pass |
| | `/private/public-page` (Allow longer than Disallow) | ALLOWED | Pass |
| | `/docs/a.pdf` vs `/*.pdf$`; `/docs/a.pdf?x=1` | BLOCKED; ALLOWED (`$` anchor) | Pass |
| | Googlebot-Image falls back to the Googlebot group | `/private/x` BLOCKED | Pass |
| | GPTBot `Disallow: /` | Critical-unless-intended warning, exit 1 | Pass |
| | Sitemap hygiene | Duplicate, mixed http/https, bad lastmod and robots-blocked URL detected | Pass |
| hreflang_validator.py | `en-UK` code | Error with hint "use en-GB" | Pass |
| | x-default target without annotations | Missing return link error | Pass |
| | Incomplete cluster (en-us omits ar-ae) | Warning | Pass (added after the first test run) |
| | Valid-but-suspicious codes (`uk`, `se`) | Warning, not error (Ukrainian and Northern Sami are real languages) | Pass (fixed during testing) |
| gsc_compare.py | Page CTR collapse at stable position | Labeled ctr-drop | Pass |
| | Position 4 → 12.5 | position-loss | Pass |
| | Brand regex segmentation with `--split-date` | Brand vs non-brand totals | Pass |
| keyword_clusterer.py | Lexical: price vs how-to vs best-of kept apart | 6 clusters; no cross-intent merges | Pass (fixed: the first version merged intents) |
| | SERP-overlap ≥3 | Only the two price keywords merge | Pass |
| prioritize_issues.py | Critical first; high severity never below P2 | T1 P1; T2 P2 | Pass (severity floor added) |

## Bugs found and fixed during testing
1. `gsc_compare.py`: the key-column alias for "Top queries" failed on plurals. Fixed with an explicit alias table.
2. `hreflang_validator.py`: valid ISO codes `uk`, `se` and `ae` were wrongly flagged as errors. Now they are warnings. Cluster-completeness check added.
3. `keyword_clusterer.py`: intent modifiers were treated as stopwords, which merged "price", "how-to" and "best-of" keywords. Modifiers are now kept, and merges require the same intent guess.
4. `prioritize_issues.py`: a high-severity, high-effort issue scored P3. Severity floor added.
5. `robots_sitemap_check.py`: the "CRITICAL" message for an intentional AI-bot block was misleading. It now reads "CRITICAL unless intended".

## v1.1 additions (2026-11-13)
| Script | Test | Expected | Result |
|---|---|---|---|
| wqa_tagger.py | 404 page with 4 referring domains | 301 redirect | Pass |
| | Position 11.2 page, no referring domains, adequate content | Target with links | Pass |
| | Position 8.4 page with links | Update on-page | Pass |
| | Tag page with zero clicks | Noindex (keep crawlable) | Pass |
| | Near-duplicate with no traffic | Canonicalize | Pass |
| | Page 1, CTR <0.5% | Update on-page (title/snippet) | Pass |
| | Noindexed thank-you page with conversions | Leave as is | Pass (fixed: it was flagged "Fix technical" because of the conversions) |
| | Approval flag on redirects, noindex, deletes, canonicals | approval_required = yes | Pass |

The structural validator passed after the update: 65 files, 71 registry IDs, no missing references.
