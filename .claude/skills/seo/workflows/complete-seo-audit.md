# Workflow: Complete SEO Audit

**Output:** `templates/seo-audit-template.md` filled in, plus a prioritized issue list (CSV, scored by `scripts/prioritize_issues.py`), plus a 90-day roadmap.

## 0. Scope and access (ask first; these block the audit)
- Domain(s), target markets and languages, business model, and the goal of the audit.
- Access: GSC (owner or full user), GA4, Bing WMT, CMS (read access), crawl permission, log files (optional but valuable), backlink tool (optional).
- Without access, run an **external audit** and label every finding with its evidence level. GSC-dependent items become "to verify".

## 1. Business and market discovery (SKILL.md §3)
Record assumptions. Identify the money pages and conversion paths.

## 2. Baselines (before changing anything)
- 16-month GSC export (queries, pages, countries, devices). Save it.
- GA4 organic sessions, key events and revenue by landing page.
- Indexed page count (GSC Page indexing) vs the intended indexable page count.
- CWV status. Current Gen-AI report impressions and Bing AI citations, if available.

## 3. Crawl
- Screaming Frog (or similar), crawling as a smartphone user agent, with JS rendering on for JS sites. Connect the GSC, GA4 and PSI APIs. Run crawl analysis.
- Large sites: crawl a sample per template (≥ 1,000 URLs/template), plus the full list from sitemaps.

## 4. Audit categories
Each issue gets: severity, business impact, confidence, difficulty, priority, owner and verification method.

| Category | Key checks | Reference |
|---|---|---|
| Technical: crawl | robots.txt, blocked resources, crawl traps, status codes, redirect chains, server errors, crawl stats | technical-seo §2–3, §13 |
| Technical: index | noindex, canonicals, duplicates, soft 404s, GSC index statuses by template, sitemap hygiene | technical-seo §4–6 |
| Rendering / JS | Raw vs rendered parity; links in HTML; status codes in SPA routes | technical-seo §8 |
| Architecture & internal links | Depth, orphans, hub pages, Link Score distribution, anchors, breadcrumbs, pagination | technical-seo §7 |
| On-page | Titles, H1s, meta descriptions, duplicate/missing elements, URL hygiene, images/alt text | content-and-on-page §1 |
| Content quality | Helpfulness self-assessment on top templates/pages; thin/duplicate; E-E-A-T and trust pages; YMYL; AI-content risks | content-and-on-page §2–4, google-official-guidance §3–4 |
| Intent alignment | Top queries → does the ranking page match the SERP intent? Cannibalization | keyword-intelligence §3, §5 |
| Structured data | Validity, eligibility (post-2026 deprecations), matches visible content, entity markup | google-official-guidance §9 |
| Performance & UX | CWV field data by template; interstitials; mobile parity | technical-seo §9–10 |
| Authority | Referring-domain profile, anchor risk, competitor gap, brand mentions | authority-and-links |
| Local (if relevant) | GBP, NAP, location pages, reviews | local-seo |
| International (if relevant) | hreflang validity, URL structure, locale redirects | international-seo |
| Ecommerce (if relevant) | Facets, variants, product schema, OOS handling, feeds | ecommerce-seo |
| Analytics | Tracking integrity, key events, consent, AI referral channel | analytics-measurement-cro |
| AI search visibility | Bot access (robots + WAF), Gen-AI report, Bing AI Performance, prompt panel sample | ai-search-aeo-geo |
| Security & policy | HTTPS, manual actions, security issues, spam-policy risks | google-official-guidance §2 |

## 4b. Page-level Website Quality Audit (WQA)
Assign one action per URL (`templates/website-quality-audit-template.md`; suggestions via `python3 scripts/wqa_tagger.py pages.csv`).
- Join crawl + GSC (12–16 months) + GA4 conversions + backlinks by URL.
- Review every suggested tag by hand. Redirects, noindex, crawl blocks and deletions need approval.
- Outputs: clean-up list (Action Tracker), **target pages** (positions about 6–20), and the content-audit list [BK-BLUEPRINT].

## 5. Prioritize
Export the issues to CSV and run `python3 scripts/prioritize_issues.py issues.csv`. Read the result critically: the score is an **internal prioritization model, not a Google score**.

## 6. Deliverables
- **Executive summary:** the 3–5 things that matter most, in business terms.
- **Issue register:** evidence (screenshots, URL samples, data), fix, owner, verification.
- **Developer tickets:** a reproduction example, the expected behavior, acceptance criteria and a test method.
- **Roadmap** (`templates/seo-roadmap-template.md`).
- **Measurement plan:** KPIs, baselines, review cadence.

## Agency mode (repeatable for many clients)
- Keep one folder per client: `clients/<client>/client-config` (markdown or YAML) (domains, markets, brand regex, template regexes, KPIs, access list, approval contacts) and `clients/<client>/exports/<YYYY-MM>/` (GSC, GA4, crawl, issues.csv).
- Use the same crawl configuration file (Screaming Frog `.seospiderconfig`) for every client, with client-specific exclusions added on top.
- Use the same issue taxonomy and ICE-R scoring, so findings can be compared across clients.
- Keep a findings library of reusable issue descriptions and fixes, and edit each one with client-specific evidence. Never paste findings without checking them.
- Before sending, check the report for cross-client data leakage.

## 7. QA
Run `tests/quality-checklist.md`. Confirm the following:
- Every critical finding was verified on at least two sample URLs.
- No invented metrics.
- Policy-safe recommendations.
- Consequential changes are flagged "requires approval".
