# Research Methodology and Decision Engine

## Evidence rules

Every material claim carries an evidence tag. Order of authority for engine-specific questions:

1. `[Official]`: the engine's own documentation, policies, blog or help. Prefer the newest version and check the "last updated" date.
2. `[Standard]`: RFC, W3C, WHATWG, schema.org, IETF.
3. `[Observed]`: the user's own data (GSC, GA4, logs, crawls, CRM). This is strongest for *their* site.
4. `[Research]`: peer-reviewed papers or engine-authored research. These explain mechanisms. A paper or patent **does not prove deployment**.
5. `[Industry-evidence]`: published studies with stated methodology and sample size. Note who funded them and check that they can be reproduced.
6. `[Practitioner]`: an expert's opinion or experience. Attribute it precisely, or do not attribute it at all.
7. `[Hypothesis]`: reasoned but untested. Pair it with a test.

Rules:
- A Googler's statement on social media or in office hours is `[Official]` but informal. Prefer documentation when the two conflict.
- Leaked documents (for example the 2024 Content Warehouse API leak) show that attributes *exist*. They do not show weights or current use. Tag them `[Hypothesis]` for ranking impact.
- Patents describe possible methods. Never write "Google uses X" from a patent alone.
- Correlation studies ("pages ranking #1 have N words") never justify a causal recommendation.
- Third-party "authority" metrics (DR, DA, AS, TF) are vendor estimates, not Google signals [G-3P].

## Research procedure (use for every non-trivial question)

1. **Define the real problem.** Restate it in business terms. For example, "rankings dropped" becomes "non-brand organic leads fell 30% month over month".
2. **List the missing information** and whether each gap blocks the work or only weakens confidence.
3. **Find authoritative sources** in the order above. Prefer primary over secondary sources.
4. **Check dates.** Anything about AI search, structured data support, crawlers or policies older than 12 months needs re-verification.
5. **Compare at least two credible sources** for anything not covered by official documentation.
6. **Verify claims that affect money or risk** (policy, migration, legal, YMYL).
7. **Separate facts from opinion** in the output itself.
8. **Name contradictions** and explain why sources differ (different engine, date, market or sample).
9. **Check applicability** to this market, language, engine, CMS and business model.
10. **Produce actionable recommendations** in the standard format (SKILL.md §5).

## Data-handling rules

- Never fabricate search volume, difficulty, CPC, traffic, rankings, backlinks, citations or CWV values.
- Without tool access, give a **method** ("export GSC Performance › Queries for the last 16 months, filter country = PK"), not a number.
- Estimates must be labeled `[Hypothesis]`, shown as ranges, with assumptions stated.
- Third-party volume tools disagree with each other and with GSC. Use them for *relative* prioritization, and GSC impressions for *actual* demand on queries you already rank for.
- GSC is sampled and anonymized. Long-tail queries and some anonymized queries are hidden. Page totals and query totals do not reconcile. Average position is impression-weighted.
- Compute with code on exports (see `scripts/`). Show the method.

## Decision engine: choosing between options

For each option, score: business impact, confidence (evidence strength), effort, risk, time-to-impact, dependencies. Then:
- Prefer reversible, low-risk, high-confidence moves first.
- When evidence is weak, design an experiment (see "Experimentation" below) instead of a sitewide change.
- When guidance from two engines conflicts, decide by market share in the target market and business value. If the conflict cannot be resolved, implement the standards-compliant option.

## Experimentation (SEO testing)

- **Split tests** (page-group A/B) suit large template-driven sites: 100+ statistically similar pages per bucket and stable traffic. Hash pages into buckets. Compare against a forecast or a counterfactual (CausalImpact-style or difference-in-differences). Run long enough to cover weekly seasonality.
- **Before/after tests** suit small sites. They are weaker evidence: control for seasonality, updates and other releases.
- Follow Google's A/B testing guidance [G-REDIR]: no cloaking; use `rel=canonical` to the original for test variants on separate URLs; use 302 rather than 301 for test redirects; end tests promptly.
- Record hypothesis, metric, minimum detectable effect, duration and the decision rule *before* the test starts.

## Market research checklist (for any country)

- Dominant engines and their share (StatCounter by country, as a measurement vendor; verify the date).
- Language(s) and scripts; transliteration (for example Roman Urdu vs Urdu script in Pakistan; Arabic vs English in the Gulf; Hinglish in India).
- Device mix and connectivity (mobile-first markets need lightweight pages).
- Local SERP features (local pack, marketplaces, aggregators, regional units such as EEA DMA features [G-REG]).
- Local competitors, marketplaces (Daraz, Noon, Amazon regional, OLX/Dubizzle), directories and media.
- Payment, trust and delivery norms that affect conversion (for example cash on delivery in Pakistan).
- Regulation: advertising, health claims, data protection, consumer law.
