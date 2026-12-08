# Workflow: Programmatic SEO System

Read `references/programmatic-seo.md` first.

1. **Pattern discovery:** query classes with a repeatable structure, e.g. "[service] in [city]", "[A] vs [B]", "[tool] integration with [app]", "[currency] to [currency]", "[job] jobs in [city]".
2. **Demand validation:** sample 30–100 instances per pattern and check their real demand (GSC/tools/Trends). Drop patterns where demand concentrates in only a few instances; build those pages manually instead.
3. **Data audit:** source, rights/licence, accuracy, freshness and coverage per instance. Define the **minimum data threshold** for a page to exist.
4. **Value design:** what unique data, tools or insight does each page give? Run the uniqueness and value tests (programmatic-seo §2).
5. **Template build:**
   - Modules render only when data exists.
   - Data-driven copy with human-reviewed templates; titles and H1s deduplicated.
   - Schema; internal hubs; breadcrumbs.
6. **Publishing gates:** quality checks; index only above the threshold; segment sitemaps per cohort.
7. **Pilot cohort:** launch roughly 200–500 pages. Monitor for 4–8 weeks: indexing rate, impressions/clicks per page, engagement, conversions, duplicate signals in GSC.
8. **Decide:** scale, iterate or stop. Low indexing or no impressions means improve the value; don't push more pages.
9. **Ongoing QA:** automated checks (duplicates, empty fields, freshness), plus a human sample review per cohort, plus pruning rules.

**Red flags (stop and redesign):**
- Pages differ only by a swapped entity name.
- AI-generated filler.
- Scraped data.
- Pages with no data.
- One page per keyword variant or fan-out query [G-SPAM, G-GENAI].
