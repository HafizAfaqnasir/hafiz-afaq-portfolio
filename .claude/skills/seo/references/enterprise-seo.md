# Enterprise SEO

Sources: BK-AOS3/4 (in-house teams, planning, auditing), G-CRAWL (crawl budget), G-REDIR (migrations, A/B testing), technical-seo.md, research-methodology.md (experimentation).

## 1. What changes at scale
Millions of URLs, many templates, multiple CMSs, many teams shipping changes, international estates, legal and brand approvals. The work shifts from page fixes to **systems, templates, governance and prevention**.

## 2. Operating model
- **Center of excellence:** standards, tooling, training, architecture decisions, and QA gates. Embedded SEO partners sit in product and engineering squads.
- **RACI** per change type: templates, redirects, robots, navigation, content, international.
- **SEO requirements in the SDLC:**
  - SEO acceptance criteria in tickets.
  - Pre-release checks in staging.
  - Automated regression tests in CI: status codes, robots meta, canonicals, titles, hreflang and structured data on sample URLs per template.
  - Post-release monitoring.
- **Change log:** every release annotated in reporting. Most enterprise traffic drops are self-inflicted (`[Practitioner]`).

## 3. Business cases
- Translate opportunities into revenue scenarios: demand × CTR × CR × AOV/LTV. Use conservative, base and optimistic cases, and label them `[Hypothesis]`.
- Show the cost of inaction for risks (e.g., migration without redirects).
- Prioritize by impact × confidence ÷ effort, and plan around engineering release cycles.

## 4. Roadmaps
Use `templates/seo-roadmap-template.md`:
- 30/60/90-day and quarterly horizons.
- Each initiative has an owner, dependencies, a KPI and a decision date.
- Split the work into foundational/tech debt, growth bets and experiments.

## 5. Monitoring at scale
- Daily crawls of sample URLs per template (Screaming Frog CLI or cloud crawlers).
- Change detection: robots.txt, sitemaps, titles, canonicals, noindex.
- Log pipelines (bot crawl share by template).
- GSC API data in BigQuery (bulk export).
- Anomaly alerts on clicks and impressions by segment.
- Uptime and 5xx alerts.

## 6. Experimentation
Template-level split testing (see research-methodology.md). It's the most credible way to prove impact at scale.

## 7. Enterprise SaaS specifics (common)
- Page types: product/feature pages, solutions by industry and role, integrations, comparison/alternative pages, templates/tools (product-led), docs and help centers (often huge organic assets; ensure crawlable, versioned canonicals), community, and a blog.
- Bottom-funnel first: "[category] software", "[competitor] alternatives", "[product] vs [product]", "[use case] tool", integrations.
- Docs subdomains and app subdomains: make sure the app login pages, staging and customer-specific URLs aren't indexable.
- Attribution: SaaS cycles are long. Use assisted conversions, CRM-linked pipeline from organic, and self-reported attribution ("how did you hear about us").

## 8. Stakeholder communication
- Executive reports: business outcomes, risk, a small set of KPIs, decisions needed.
- Engineering: tickets with reproduction steps, examples, acceptance criteria and verification.
- Content and brand: briefs and standards.
