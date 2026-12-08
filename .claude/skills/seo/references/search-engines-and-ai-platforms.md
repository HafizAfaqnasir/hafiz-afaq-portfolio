# Search Engines and AI Platforms Beyond Google

Market shares change. Check StatCounter (by country and date) per project [SC-SHARE].

## Worldwide share (StatCounter, 2026 data, all devices)
- Google ~89–91%. Bing ~4.5–5% (about 10% on desktop). Yahoo! ~1.2–1.5%. Yandex ~1%. DuckDuckGo ~0.7%. Baidu ~0.5%.
- **Russia:** Yandex ~70%+. **China:** Baidu leads (~45–60% depending on month), Bing is second, Google is negligible. **South Korea:** Naver is a major player (verify the current split). **Japan:** Yahoo! JAPAN is significant (it runs on Google's results, but it has its own SERP features). **Czechia:** Seznam (verify).
- **Pakistan, India, Gulf states, UK, US, Canada, Australia, Malaysia, Singapore:** Google dominates. Bing matters more on desktop and in enterprise/Windows audiences, and it powers Copilot and other AI products. Verify per country before you allocate effort.

## Bing / Microsoft [B-WMG, B-AIPERF, MS-AEO]
- **Bing Webmaster Guidelines** are similar in spirit to Google's: quality content, crawlability, no cloaking, link schemes or scaled spam. Verify the current text.
- **Bing Webmaster Tools:**
  - Import sites from GSC.
  - URL Inspection, Site Scan, backlinks and keyword research data.
  - **AI Performance report** (public preview, Feb 2026): citations, cited pages and grounding queries across Copilot, Bing AI summaries and some partner integrations. It had **no click data** at launch.
- **IndexNow:** a push protocol for instant URL change notification. Bing, Yandex, Seznam, Naver and others support it. **Google does not use IndexNow.** It is cheap to implement, and many CMSs and CDNs support it.
- **Bing differences** (`[Practitioner]`; verify on your own data): Bing has historically leaned more on exact on-page signals and is less tolerant of heavy client-side rendering. Social and brand signals are discussed more openly by Bing.
- **Microsoft's AEO/GEO guide (retail):**
  - Manage three data surfaces: crawled content; product feeds/APIs (Merchant Center for Microsoft); live site data and the ability to complete AI-led purchase flows.
  - It also recommends content structured into answerable sections. Google says chunking is unnecessary for Google; clear sectioning serves both.

## Yandex
- Yandex Webmaster. Regional targeting and Russian morphology matter.
- Supports IndexNow and the Clean-param directive in robots.txt.
- JavaScript rendering ability is disputed. The GA Agency white paper says it cannot render JS (unverified), so prefer SSR for Yandex markets and test with Yandex tools.

## Baidu
- Simplified Chinese content, mainland hosting (or fast access from China), ICP licence for .cn and mainland hosting.
- Baidu Webmaster (Ziyuan) for verification and link submission.
- Weak JS rendering is commonly reported (`[Practitioner]`), so use server-rendered HTML.
- Use `<meta http-equiv="content-language">` rather than relying on hreflang (`[Practitioner]` / white paper; verify).

## Naver (Korea) and others
- Naver Search Advisor for webmaster functions. Naver blogs, Cafés and Knowledge iN dominate many SERPs, so plan a Naver-ecosystem presence as well as your own site.
- Verify current hreflang support. The white paper says Naver uses the meta language tag.

## DuckDuckGo, Ecosia, Brave, Yahoo!
- DuckDuckGo and Ecosia draw heavily on Bing's index (and other sources). Bing visibility therefore carries over.
- Brave Search runs its own index, which feeds some AI tools. Check whether the Brave crawler can access your site.

## AI assistants and answer engines

| Platform | Crawler / fetcher (robots.txt token) | What it controls | Notes |
|---|---|---|---|
| Google AI Overviews / AI Mode | Googlebot (Search) + Search Console "Search generative AI" control | Inclusion in AI features | Google-Extended does **not** control AI Overviews [G-AIF] |
| Gemini apps / Vertex grounding | Google-Extended | Training + grounding outside Search | Shared AIPREF token planned for 2027 |
| ChatGPT search | **OAI-SearchBot** | Appearing in ChatGPT search answers | Blocked sites may still appear as navigational links [OAI-BOTS] |
| OpenAI training | GPTBot | Model training | Independent of OAI-SearchBot |
| ChatGPT user fetches | ChatGPT-User | User-initiated visits | robots.txt may not apply |
| Claude search | **Claude-SearchBot** | Indexing for Claude's search | [ANT-BOTS] |
| Claude user fetches | Claude-User | User-directed retrieval | |
| Anthropic training | ClaudeBot | Training | Honors Crawl-delay |
| Microsoft Copilot | Bingbot (Bing index) | Grounding from Bing | Bing AI Performance report |
| Perplexity | PerplexityBot (index); Perplexity-User (user fetch) | Search index / user fetch | Verify current docs and behavior; disputes over compliance have been reported |
| Apple | Applebot (search: Siri/Spotlight); Applebot-Extended (training opt-out) | | Verify current docs |
| Common Crawl | CCBot | Open dataset used by many LLMs | |

### Robots.txt policy patterns (always confirm with the client)
- **Visible in AI search, not used for training:** allow Googlebot, Bingbot, OAI-SearchBot, Claude-SearchBot and PerplexityBot. Disallow GPTBot, ClaudeBot, Google-Extended (note: this also removes Gemini grounding), CCBot and Applebot-Extended.
- **Maximum visibility:** allow all reputable bots.
- Check CDN and WAF bot rules (Cloudflare and similar often block AI crawlers by default). robots.txt alone is not the whole picture.
- Verify bots by published IP ranges or reverse DNS before trusting the user agent in logs.
