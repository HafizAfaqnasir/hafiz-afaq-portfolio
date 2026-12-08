# Workflow: Traffic Drop Diagnosis (core updates, spam updates, technical issues)

Official base: G-UPD core update guidance. Method from analytics-measurement-cro §4.

1. **Validate the drop.**
   - Rule out tracking changes, consent changes, GA4 misconfiguration, GSC reporting incidents (Search Status Dashboard), seasonality (YoY) and demand changes (Trends).
   - Use GSC clicks as the primary metric, not GA4 alone.
2. **Date it.**
   - Find the start date.
   - Overlay Google updates (Search Status Dashboard: start/end dates), site releases, migrations, outages and competitor events.
   - For core updates: **wait until the rollout completes, then at least one more week**. Compare the week after with the week before the start [G-UPD].
3. **Segment it** (`scripts/gsc_compare.py --dims page,query`):
   - Search type (Web, Image, Video, News, Discover).
   - Country, device, brand vs non-brand.
   - Template/section, query class (informational vs commercial).
   - Winners and losers.
4. **Classify the drop.**
   - **Sitewide, sudden, all queries, around a release or outage:** probably technical. Check robots, noindex, canonicals, status codes, rendering, server errors, DNS/CDN/WAF blocks, and Manual actions or Security issues in GSC.
   - **Across many pages of one type, coinciding with a core update:** quality or relevance reassessment. Run the helpful-content self-assessment for the site as a whole and on the most affected pages, and compare with the pages now ranking [G-HELP, G-UPD].
   - **Coinciding with a spam update:** review the spam policies (link spam, scaled content, site reputation, expired domain). For link spam, lost value doesn't come back [G-UPD].
   - **Position stable, CTR down:** SERP change. Look for AI Overviews (Gen-AI report impressions), new features, title rewrites.
   - **Specific queries:** competitor improvement, intent shift (the SERP now prefers forums, video or local results), freshness needs.
   - **Discover drop:** Discover-specific volatility; there was a Feb 2026 Discover update.
5. **Root-cause hypotheses.** List them with the evidence for each, and assign a confidence (high/medium/low).
6. **Plan.**
   - Fix technical causes immediately (with approval).
   - For quality issues: meaningful improvements to content, UX, trust and E-E-A-T, consolidation, and removing search-first sections only as a last resort.
   - **Avoid quick fixes** and changes made to pages that are still performing well [G-UPD].
7. **Set expectations.**
   - Technical fixes can recover within days to weeks.
   - Quality reassessment can take months, possibly until the next core update.
   - **No guarantee** [G-UPD].
8. **Monitor.** Weekly segmented tracking, plus annotations for every change made.

**Deliver:** a diagnosis report covering the timeline chart, segments, hypotheses with evidence and confidence, the action plan, the expected timeline and the measurement method.
