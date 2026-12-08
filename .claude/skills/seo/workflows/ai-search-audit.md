# Workflow: AI Search Visibility Audit (AI Overviews, AI Mode, ChatGPT, Copilot, Perplexity, Gemini, Claude)

Read `references/ai-search-aeo-geo.md`. Never promise citations.

1. **Goals and policy.**
   - Does the business want AI visibility, protection from AI training, or both?
   - Publisher economics: AI features can reduce clicks. Decide on the Search generative AI control deliberately, with the business owner.
2. **Access audit:**
   - **robots.txt:** Googlebot, Bingbot, OAI-SearchBot, GPTBot, ChatGPT-User, Claude-SearchBot, Claude-User, ClaudeBot, PerplexityBot, Google-Extended, CCBot, Applebot(-Extended).
   - **CDN/WAF bot settings:** AI-bot blocking defaults.
   - **Rendering:** do the key pages expose their content in the raw HTML?
   - **Snippet controls:** nosnippet or max-snippet blocking previews unintentionally.
   - **Search Console:** the Search generative AI setting (Include/Exclude/Inherit).
3. **Foundation check:** indexing and ranking of the priority pages in Google *and* Bing. AI features ground on these indexes.
4. **Measurement baseline:**
   - GSC Generative AI performance report (impressions by page, country, device).
   - Bing WMT AI Performance (citations, grounding queries).
   - GA4 AI-referral channel (sessions, engaged sessions, conversions).
   - Logs for AI bots.
5. **Prompt panel:**
   - 30–200 prompts per market across intents: brand, category "best X", comparisons, problems, local.
   - Run on each assistant, 2–3 samples each. Record mentions, citations, sentiment, competitors cited and accuracy errors about the brand.
   - Report ranges; responses are non-deterministic.
6. **Content assessment** for the priority topics:
   - Non-commodity value? Clear answers? Evidence and data?
   - Entity clarity (Organization, Product and Person info consistent across the web)?
   - Freshness; corroboration on third-party sites (reviews, press, forums, marketplaces, G2 for SaaS).
7. **Commerce/local data:** Merchant Center (Google + Microsoft) and GBP completeness and accuracy.
8. **Recommendations:**
   - **Proven/official first:** access, indexing, content value, data accuracy.
   - **Then tested hypotheses:** answer clarity, statistics and citations, comparison tables. Each comes with a test plan and a metric.
   - **Explicitly reject myths for Google:** llms.txt, chunking, AI rewrites, fake mentions.
9. **Re-measure monthly.** Track the trend, not single snapshots.

**Publisher example:** explain how AI Overviews work (grounding, fan-out); how inclusion and opt-out work and their trade-offs (opting out may also remove the publisher from Top Stories inside AI Overviews; verify current behavior); the Gen-AI report; preferred sources; and diversification.
