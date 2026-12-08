# SEO Analytics, Business Intelligence and CRO

Sources: G-UPD (diagnosis method), G-GSC-AI, BK-AOS4 ch. 8 (analytics & measurement), C-HUB11 (as contrast), research-methodology.md.

## 1. KPI hierarchy
1. **Business:** organic revenue, leads/pipeline, sign-ups, LTV from organic (CRM-linked).
2. **Conversion:** organic conversion rate by landing page/template; micro-conversions (WhatsApp clicks, calls, form starts).
3. **Visibility:** non-brand clicks & impressions (GSC), share of voice on target clusters, AI feature impressions (Gen-AI report), Bing AI citations.
4. **Diagnostics:** average position (impression-weighted; segment by query), CTR by position bucket, indexation coverage, crawl stats, CWV pass rate.
Rankings are diagnostics, not goals.

## 2. Google Search Console essentials
- Performance: clicks, impressions, CTR, position; dimensions query/page/country/device/search appearance/date; search types (Web, Image, Video, News, Discover, Google News). Data up to 16 months — **export monthly to keep history** (or use BigQuery bulk export).
- Known limits: anonymized queries omitted; row limits in UI (1,000) — use API/Looker Studio/BigQuery; page vs property aggregation differ; data lag ~2 days.
- Segment always: brand vs non-brand (regex), page template (URL regex), country, device.
- Reports: Page indexing, Sitemaps, URL Inspection, Core Web Vitals, HTTPS, Manual actions, Security issues, Links, Crawl stats (Settings), Removals, Gen-AI performance (new).

## 3. GA4
- Organic Search channel; landing page report (enable landing page + query string dimension); key events (conversions) defined; consent mode configured (EEA/UK); cross-domain tracking where needed; referral exclusion for payment gateways.
- Custom channel group for **AI assistants** (regex in ai-search-aeo-geo.md §5).
- Join GSC + GA4 in Looker Studio or BigQuery by landing page (not by query — GA4 doesn't have queries).

## 4. Diagnosing traffic changes (decision tree)
1. **Is it real?** Tracking change, consent banner, GA4 config, GSC data anomaly (check Search Status Dashboard incidents), seasonality (YoY + Trends), demand shift.
2. **Where?** Segment by search type, country, device, template, brand/non-brand, query class.
3. **What changed — position, CTR or demand?**
   - Position down → ranking issue (update, competitor, technical, content).
   - Position stable, CTR down → SERP change (AI Overview, new features, competitors' snippets, title rewrites).
   - Impressions down, position stable → demand down or lost long-tail coverage.
4. **When?** Align with Google updates (dashboard dates), site releases (change log), migrations, outages.
5. **Technical check** of affected templates (indexing, canonicals, robots, rendering, status codes).
6. **Quality assessment** for update-correlated drops (G-UPD method).
Use `scripts/gsc_compare.py` for period comparisons and winners/losers.

## 5. Forecasting (always label as scenarios)
- Baseline: seasonal naive / YoY trend / Prophet-like models on GSC clicks; include confidence ranges.
- Opportunity: keyword-cluster demand × your CTR curve at target positions × CR × value; apply haircut for AI features & SERP features.
- Never present a forecast as a promise.

## 6. Reporting
Monthly (see `workflows/monthly-reporting.md`): what happened, why, what we did, what's next, decisions needed. Annotate updates and releases.

## 7. Conversion Rate Optimization for SEO pages
- Match page to intent stage (don't push "buy now" on informational pages; offer next step).
- Above the fold: clear value proposition, primary CTA, trust (reviews, logos, guarantees, certifications).
- Friction: form length, mobile usability, page speed (CWV correlates with conversion in many case studies `[Industry-evidence]`).
- Local/emerging markets: click-to-call, WhatsApp, COD messaging, local phone numbers, Urdu/Arabic support where relevant.
- Ecommerce: shipping/returns clarity, stock, delivery times, payment options, reviews.
- Test with A/B tools (respect Google testing guidance), heatmaps/session recordings (privacy-compliant), and qualitative user feedback.
- Measure SEO landing page CR, not just site CR.
