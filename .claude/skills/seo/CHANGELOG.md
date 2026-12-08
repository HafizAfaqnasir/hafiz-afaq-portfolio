# Changelog

## 1.0.0 (2026-11-05)
**Initial release.**

- Built from 14 unique source documents (from 17 uploaded PDFs; 3 were duplicates) plus web verification on 2026-11-05. See `knowledge_inventory.md`.
- Root SKILL.md contains: router, evidence tagging, discovery, 10-step framework, recommendation standard, safety and QA.
- 18 reference files, 13 workflows, 6 templates.
- 5 scripts tested on fixtures, and a structural validator.
- Current to:
  - Google spam policies, including the site reputation policy with EEA handling.
  - Gen-AI optimization guide and mythbusting.
  - Search Console Generative AI performance report and Search generative AI control (rolled out worldwide 31 Aug 2026).
  - Announced 2027 support for the shared AI-training token.
  - FAQ rich results removal (May 2026).
  - Core updates through May 2026 and spam updates through September 2026.
  - Bing AI Performance report.
  - OpenAI and Anthropic crawler documentation.
  - CWV thresholds.
- Scenario tests for all 10 brief scenarios. Fixes from testing: five script bugs, plus the agency-mode workflow gap.

**Known limitations:** see LIMITATIONS.md.

## 1.1.0 (2026-11-13)
**Added from 8 new source documents** (out of 12 uploaded; 4 were duplicates).
- New `references/practitioner-frameworks.md`. Covers:
  - McDonald's Seven Steps, job-search model, keyword patterns and worksheet.
  - Stewart & Krevitt's 3 core concepts, 5-phase campaign, 7 discovery question categories, Website Quality Audit, target pages, pillar/cluster and measurement plan.
  - Capala's 5 Cs, keyword funnel, site pyramid and Stop/Start/Continue.
  - The 2017 local SEO guide's checklist and its 8 factors, modernized.
  - Every framework carries a modernization note and a policy-conflict note.
- `semantic-entity-and-ir.md` §9a–9c: IR foundations (Tamine-Lechani), Google search infrastructure lessons (Jeff Dean, 2010) and entity-enhanced semantic search research (Lin, 2025).
- `technical-seo.md` §9: Lighthouse score variability (Al-Majidi, 2025). Run lab tests repeatedly and report the median.
- New templates: `website-quality-audit-template.md`, `measurement-plan-template.md`.
- New script: `scripts/wqa_tagger.py`, tested on `tests/fixtures/wqa_pages.csv`. Fixed during testing: noindexed thank-you pages were flagged because they record conversions.
- Updated: source registry (8 new IDs, 7 new known-outdated items), keyword-intelligence, complete-seo-audit (WQA step), keyword-research, local-seo, expert-perspectives, SKILL.md router, knowledge inventory (contradictions 9–13), LIMITATIONS, README.
