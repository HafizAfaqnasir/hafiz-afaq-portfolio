# Workflow: Keyword Research and Topical Architecture

**Output:** keyword universe → clusters → keyword map (`templates/keyword-mapping-template.md`) → topical map → prioritized content plan.

1. **Brief.** Business, offers, margins, audience, market(s), language(s), engine(s), site maturity and authority, resources. A new site has low authority, so it should start with specific, lower-competition, high-intent clusters.
2. **Seed list** from the business, customer language, competitors and the SERP (keyword-intelligence §2).
3. **Expand** with available sources. State which tools were used. **Do not invent volumes.** Without tools, deliver the seed universe plus a method, and label priority estimates `[Hypothesis]`.
4. **Clean and tag:** language, market, intent (task + funnel stage), entity/topic, modifiers.
   - Use the keyword-worksheet pattern: core term · synonyms · helpers · educational/transactional · volume (tool) · CPC as a value proxy [BK-SEOWB].
   - Assign a funnel bucket: awareness, research, consideration, decision [BK-LI5].
5. **Check intent on the SERP** for the top ~50 terms in the target market: dominant result types, SERP features, AI Overview presence, who ranks (true SERP competitors).
6. **Cluster.** Run `python3 scripts/keyword_clusterer.py keywords.csv` (lexical), or pass `--serp serp.csv` for SERP overlap (with licensed SERP data). Review the clusters manually.
7. **Map** clusters to existing URLs (GSC page–query data) or new pages. Flag cannibalization.
8. **Topical architecture.** Pillars → clusters → supporting pages, with planned internal links and URL directories. Reference the entities to cover (semantic-entity-and-ir §5).
9. **Prioritize** (keyword-intelligence §7). Quick wins first: page-2 rankings, high-impression low-CTR pages, and bottom-funnel gaps.
10. **Deliver** the content plan: page, cluster, intent, page type, brief needed, priority, owner, target date, and the KPI.

## New-website variant
- Start with 10–30 pages: core service/product pages, location pages only where genuinely served, the "Big 5" question pages [BK-TAYA] and one linkable asset.
- Expand based on GSC impressions after 6–12 weeks. Real data beats tool estimates.
