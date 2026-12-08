# AI Search: AI Overviews, AI Mode, ChatGPT, Copilot, Perplexity, Gemini, Claude (AEO/GEO)

Sources: G-GENAI, G-AIF, G-GSC-AI, G-AIPREF, B-AIPERF, MS-AEO, OAI-BOTS, ANT-BOTS, R-RAG, R-GEO, semantic-entity-and-ir.md §7.

**Rule:** separate what is proven, what is official, and what is hypothesis. Never promise citations or AI visibility.

## 1. What is known (by platform)

| Platform | How it retrieves | Official optimization guidance | Measurement |
|---|---|---|---|
| Google AI Overviews / AI Mode | Core Search index + ranking; query fan-out; RAG [Official] | Same SEO fundamentals; no special files/markup; non-commodity content; don't chunk; don't create pages per fan-out query [Official] | GSC Performance (Web) + **Generative AI performance report** (since Jun 2026; impressions; worldwide Aug 2026) |
| Google controls | — | Search Console "Search generative AI" Include/Exclude/Inherit; nosnippet/data-nosnippet/max-snippet; Google-Extended for Gemini (not AI Overviews) | — |
| Bing Copilot / Bing AI summaries | Bing index (grounding) | Bing guidelines; Microsoft AEO/GEO guide (feeds, structured data, answerable sections) [vendor guidance] | **Bing WMT AI Performance** (citations, cited pages, grounding queries; no clicks at launch) |
| ChatGPT search | OpenAI index (OAI-SearchBot) + partners | Allow OAI-SearchBot; robots changes take ~24 h [Official] | Referral traffic in analytics (chatgpt.com referrer; utm_source=chatgpt.com often appended); no official publisher console known — verify |
| Perplexity | Own index (PerplexityBot) + live fetch | Allow PerplexityBot; check publisher program (verify) | Referrals |
| Claude | Claude-SearchBot index; Claude-User fetch [Official] | Allow Claude-SearchBot / Claude-User | Referrals (claude.ai) |
| Gemini app | Google systems; Google-Extended governs grounding/training use | — | Referrals (gemini.google.com) |

## 2. Proven or official practices (do these first)
1. **Be eligible:** indexable, snippet-eligible, crawlable by each platform's search bot (check robots.txt **and** CDN/WAF rules); server-rendered content for non-Google bots.
2. **Rank in the underlying index.** Google AI features ground on core ranking; Copilot on Bing. Classic SEO is the foundation [Official].
3. **Non-commodity, people-first content:** first-hand experience, original data, unique perspective, clear structure [Official, G-GENAI].
4. **Accurate entity and business data:** Organization info, Google Business Profile, Merchant Center and Microsoft Merchant Center feeds, consistent NAP, structured data matching visible content [Official].
5. **Multimodal:** quality images and video where helpful [Official].
6. **Measure:** GSC Gen-AI report, Bing AI Performance, analytics referrals from AI platforms, conversions.

## 3. Reasonable hypotheses (test, don't promise)
- Clear, self-contained answer statements near relevant headings help passage retrieval and quotation `[Hypothesis]`, supported by IR mechanics and R-GEO research-engine results.
- Including verifiable statistics, citations to primary sources, and expert quotes may raise citation likelihood `[Hypothesis; R-GEO, research engine only]`.
- Brand corroboration across reputable third-party sources (reviews, press, forums) influences how assistants describe brands `[Hypothesis]`; Google notes AI features reflect what's said across the web but inauthentic mentions don't help [Official].
- Freshness for time-sensitive topics (accurate dates, updated facts) `[Hypothesis]` consistent with freshness systems [Official].
- Comparison tables and specs aid product-oriented answers `[Hypothesis]`; feeds are the more reliable route [MS-AEO].

## 4. Myths and low-value tactics (for Google, per Google)
llms.txt (ignored by Google Search; optional for others), "AI chunking", rewriting for AI, special schema for AI, manufacturing mentions, mass pages for fan-out queries (scaled content abuse risk). Third-party "AI visibility scores" don't access Google internals [G-3P].

## 5. AI search visibility measurement method
1. **Platform data:** GSC Generative AI report (impressions by page/country/device); Bing AI Performance (citations, grounding queries).
2. **Analytics:** GA4 channel group or exploration with referrer regex, e.g. `chatgpt\.com|chat\.openai\.com|perplexity\.ai|copilot\.microsoft\.com|gemini\.google\.com|claude\.ai|you\.com` (maintain the list). Track engaged sessions and conversions, not just sessions.
3. **Prompt panel (manual or licensed tool):** fixed set of 30–200 prompts per topic/market, run monthly on each assistant, logged with date, model/mode, location, whether brand mentioned, cited URL, sentiment, competitors cited. Results are non-deterministic — run multiple samples and report ranges. Don't automate Google SERP scraping [G-SPAM machine-generated traffic]; use APIs/tools that are licensed.
4. **Log analysis:** OAI-SearchBot, Claude-SearchBot, PerplexityBot, Bingbot, Googlebot hits by section (verify IPs).
5. **Business impact:** AI referral conversions; branded search trend (GSC) as a proxy for awareness; CTR changes on queries with AI Overviews (click decoupling: impressions up, clicks down is a commonly observed pattern `[Industry-evidence]`).

## 6. Strategy by business type
- **Publishers:** unique reporting/analysis; preferred sources promotion [G-PREF]; decide AI control policy deliberately (opting out removes AI-feature traffic and may affect AI-embedded Top Stories); diversify (newsletters, Discover, direct).
- **Ecommerce:** feeds (Google + Microsoft), complete product data, reviews, live stock accuracy, agent-friendly checkout [MS-AEO, G-GENAI].
- **Local:** GBP completeness, reviews, consistent citations.
- **B2B/SaaS:** comparison/alternatives content, docs, original research, third-party review platforms (G2/Capterra) and community presence.
- **YMYL:** expert authorship, citations, reputation — AI systems and Google's reliable-information systems weigh trust.

## 7. Content controls decision (AI training vs AI search)
Training controls (GPTBot, ClaudeBot, Google-Extended, CCBot, Applebot-Extended; future shared `__usage_ai-training`) ≠ AI search visibility controls (OAI-SearchBot, Claude-SearchBot, PerplexityBot, Google's Search generative AI setting). Decide each with the business owner; document in robots.txt comments and a policy page.
