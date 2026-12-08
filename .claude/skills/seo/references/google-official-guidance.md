# Google Official Guidance (synthesized)

Source: Google Search Central documentation [G-*]. The base layer is the user-supplied compilation (~Oct 2026), with web checks on 2026-11-05. Re-verify wording before you quote a policy to a client.

## 1. Search Essentials (three parts) [G-SE]

1. **Technical requirements** (the minimum):
   - Googlebot is not blocked.
   - The page works (HTTP 200, not an error).
   - The page has indexable content (supported file type, not spam).
2. **Spam policies.** Violations can cause lower rankings or removal.
3. **Key best practices:**
   - Write helpful, reliable, people-first content.
   - Use the words people search for, in prominent places (title, headings, alt text, link text).
   - Make links crawlable.
   - Tell people about the site.
   - Follow guidelines for images, video, structured data and JS.
   - Control search appearance.
   - Keep content out of Search where needed.

Meeting all of these does **not** guarantee crawling, indexing or ranking.

## 2. Spam policies, the full list (~2026) [G-SPAM]

- **Cloaking:** showing different content to users and search engines. Paywalls are fine if Google sees the full content and Flexible Sampling is followed.
- **Doorway abuse:** near-identical pages targeting similar queries, city/region pages that funnel to one destination, or pages closer to search results than to a browsable hierarchy.
- **Expired domain abuse:** buying an expired domain to host low-value content that rides its former signals.
- **Hacked content:** code, page and content injection; malicious redirects.
- **Hidden text and link abuse.** Accordions, tabs, sliders, tooltips and screen-reader text are fine.
- **Keyword stuffing:** including lists of cities, phone numbers or repeated phrases.
- **Link spam:**
  - Buying or selling links for ranking, which covers money, goods, services or free products in exchange for links.
  - Excessive link exchanges and partner pages.
  - Automated link building.
  - Links required by a ToS without the option to qualify them.
  - Text ads that pass credit.
  - Advertorials, guest posts or press releases with credit-passing or keyword-optimized anchors.
  - Low-quality directories and bookmark sites.
  - Widget links; sitewide footer/template links across sites.
  - Forum signature links.
  - Low-value content made to carry links.
  - Paid links are fine when qualified with `rel="sponsored"` or `nofollow`.
- **Machine-generated traffic:** automated queries to Google, including scraping SERPs for rank checking without permission. This matters for automation design. Use official APIs or licensed tools.
- **Malicious practices:** malware, unwanted software, **back-button hijacking**.
- **Misleading functionality:** fake generators or tools that lead to ads.
- **Scaled content abuse:** many pages made mainly to manipulate rankings, "no matter how it's created". Examples:
  - Gen-AI pages without added value.
  - Scraped or synonymized/translated feeds.
  - Stitched content.
  - Networks of sites built to hide the scale.
  - Keyword pages that make no sense.
  - Fix: exclude such pages from Search.
- **Scraping:** republishing others' content without adding value.
- **Site reputation policy** (formerly "site reputation abuse"). It applies when third-party content is hosted mainly to exploit the host's ranking signals.
  - Not violations: wire services, syndication, UGC/forums, editorial columns, native ads aimed at readers, properly qualified affiliate links.
  - Review factors:
    - Presentation consistent with the host.
    - Quality consistent with the host.
    - Clear authorship and responsibility.
    - Whether the content is duplicated across many sites.
  - Outcome differs by region. **Outside the EEA:** manual action. **Inside the EEA:** the section may be classified as separate from the main domain and ranked on its own merits, with a faster reconsideration process and alternative dispute resolution.
  - Google presumes individual pages match the domain's overall quality unless they are classified as separate.
- **Sneaky redirects:** different destinations by user agent, device or referrer.
- **Thin affiliation:** copied product descriptions or reviews with no added value.
- **User-generated spam:** spammy UGC that the owner fails to moderate.
- **Other demotion causes:**
  - Legal removals (copyright, defamation, counterfeit, court orders).
  - Personal-information removals for sites with exploitative removal practices.
  - **Policy circumvention.**
  - **Scam and fraud.**

## 3. Helpful content and E-E-A-T [G-HELP, G-SQEG]

- Self-assessment covers four areas:
  - Original value.
  - Expertise.
  - Page experience.
  - People-first vs search-engine-first.
- Avoid search-engine-first patterns:
  - Lots of topics with no expertise behind them.
  - Summarizing others without adding value.
  - Writing to a word count.
  - Entering a niche only for traffic.
  - Promising answers that do not exist (for example an unannounced release date).
  - Changing dates to look fresh.
- **Who / How / Why.**
  - **Who:** a clear author with background. Bylines are expected where readers would expect them.
  - **How:** disclose automation and AI use where readers would reasonably want to know. Show testing methodology for reviews.
  - **Why:** created primarily to help people. If the main aim is search traffic, that is misaligned. Automation used *primarily to manipulate rankings* is spam.
- **E-E-A-T** (Experience, Expertise, Authoritativeness, Trust). Trust is the most important part. E-E-A-T is a rater concept used to evaluate systems. It is **not a single ranking factor or score**.
- **YMYL** (health, finance, safety, government/civics/society) gets the highest standard.

## 4. Quality Rater Guidelines, key concepts (11 Sep 2025) [G-SQEG]

- Raters' scores **do not directly affect** any page's ranking. They evaluate proposed system changes [G-SQRG-OV].
- **Page Quality (PQ):** purpose of the page; MC/SC/Ads; who is responsible; reputation (researched off-site); E-E-A-T; YMYL level.
- **Lowest quality** includes:
  - Harmful or deceptive pages.
  - No or little MC; low-effort MC.
  - Copied MC.
  - **MC that is AI-generated or paraphrased with little effort, originality or added value.**
  - Expired-domain abuse; site-reputation abuse; scaled content abuse.
  - Obstructed MC.
- **Filler** (low-value content padding the page) is a poor experience.
- **Needs Met (NM):** FullyM / HM / MM / SM / FailsM, rated for the user's intent in the user's locale.
  - Intent types: Know (incl. Know Simple), Do, Website, Visit-in-person, multiple intents.
  - Freshness matters for time-sensitive queries.
- Use these concepts as an **audit lens**, never as a "Google score".

## 5. Ranking systems [G-RANK]

- **Live systems:**
  - BERT.
  - Crisis information.
  - Deduplication.
  - Exact match domain.
  - Freshness ("query deserves freshness").
  - Link analysis incl. PageRank (still a core system).
  - Local news.
  - MUM (limited uses only).
  - Neural matching.
  - Original content.
  - Removal-based demotions.
  - Passage ranking.
  - RankBrain.
  - Reliable information.
  - Reviews system (English, Spanish, German, French, Italian, Vietnamese, Indonesian, Russian, Dutch, Portuguese, Polish).
  - Site diversity (generally ≤2 results per site; subdomains are usually treated as the same site).
  - Spam detection (SpamBrain).
- **Retired** (folded into core): Helpful content system (Mar 2024), Hummingbird, Panda (2015), Penguin (2016).
- Systems work **page-level**, and site-wide signals and classifiers also contribute.

## 6. Updates [G-UPD]

- **Recent timeline** (Search Status Dashboard):
  - Core updates: Mar 2025, Jun 2025, Dec 2025, **Mar 2026 (27 Mar)**, **May 2026 (21 May)**.
  - Spam updates: Aug 2025, Mar 2026, Jun 2026, Aug 2026, **Sep 2026 (24 Sep, ~13.7 days)**.
  - Discover update: Feb 2026.
  - Check status.search.google.com for anything newer.
- **Core update diagnosis (official method):**
  1. Wait until the rollout completes.
  2. Wait at least one full week afterwards.
  3. Compare the week after with a week before the start.
  4. Review top pages and queries.
     - Small drops (for example 2 → 4): do nothing drastic.
     - Large drops (for example 4 → 29): run a deep assessment against the self-assessment questions, for the site as a whole.
  5. Analyze each search type separately (Web, Images, Video, News).
- Avoid "quick fixes". Delete content only as a last resort.
- Recovery can take months. It may come at the next core update or through unannounced smaller updates. Nothing is guaranteed.
- **Spam updates:** fix the violations; systems may take months to learn. For **link spam**, value lost from discounted links **cannot be regained**.

## 7. Generative AI features: AI Overviews and AI Mode [G-AIF, G-GENAI, G-GSC-AI]

- **Built on core Search:** RAG/grounding from the Search index, plus **query fan-out** (concurrent related sub-queries).
- AI Overviews show only when they add value, and are often absent. AI Mode and AI Overviews use different models, so their links differ.
- **Eligibility:** indexed and eligible to show with a snippet. **No extra technical requirements and no special schema.** The site must also be *included* via the Search Console **Search generative AI** setting (default Include).
- **What Google says to do:**
  - Create non-commodity content with first-hand experience and a unique point of view.
  - Organize content clearly.
  - Use high-quality images and video.
  - Meet the technical basics: crawlable (also at the CDN level), internal links, textual content, page experience.
  - Keep structured data matching visible text.
  - Keep Merchant Center and Business Profile data accurate.
- **What Google says you don't need** (for Google):
  - llms.txt or "AI files".
  - Chunking content.
  - Rewriting for AI.
  - Chasing inauthentic mentions.
  - Special structured data.
  - Creating pages for every fan-out query, which can violate scaled content abuse.
- "AEO/GEO" for Google Search is still SEO. Evaluate third-party AEO/GEO advice critically [G-3P].
- **Measurement:**
  - AI Overviews and AI Mode traffic is counted in the Performance report (Web).
  - Since 3 Jun 2026 there is also a dedicated **Generative AI performance report** for Search and Discover. It was impressions-focused at launch and rolled out worldwide by 31 Aug 2026.
  - Track engagement and conversions in analytics. Google says AI-feature clicks tend to be higher quality: `[Official]` claim, verify on your own data.
- **Controls:**
  - Search Console **Search generative AI** control (property-level Include/Exclude/Inherit). Opting out removes the site from AI Overviews, AI Mode and gen-AI in Discover. Google says it is not a ranking signal elsewhere. Note: this may also remove publisher content inside AI Overview modules such as Top Stories (`[Industry-evidence]`, verify).
  - `nosnippet`, `data-nosnippet`, `max-snippet` and `noindex` limit what is shown.
  - **Google-Extended** (robots.txt token) controls use for Gemini training and grounding outside Search. It does not affect Search inclusion or ranking.
  - Planned for 2027: the shared `__usage_ai-training` token (IETF AIPREF) [G-AIPREF].
- **Agentic:**
  - Browser agents read the DOM, the accessibility tree and screenshots.
  - The **Google-Agent** user-triggered fetcher exists.
  - **Web Bot Auth** is an experimental way to verify agents.
  - **UCP** (Universal Commerce Protocol) is emerging.
  - Business Agent is a conversational brand experience.

## 8. Crawling, indexing and technical [G-CRAWL, G-CANON, G-JS, G-META, G-REDIR]

The details are in `technical-seo.md`. Key official positions:
- robots.txt controls **crawling**, not indexing. A blocked URL can still be indexed without content. Use `noindex`, and do not block the URL in robots.txt, or Google will never see the noindex.
- Canonical signals, from strongest to weaker: redirects > `rel=canonical` > sitemaps. Google may still choose a different canonical. HTTPS and hreflang-cluster URLs are preferred.
- Crawl budget matters mainly for very large sites (roughly 1M+ pages) or fast-changing ones (roughly 10k+ pages changing daily). It is crawl capacity × crawl demand.
- **Faceted navigation:** prevent crawling of useless combinations (robots.txt disallow, fragments, or no links to them), or make the facet URLs optimal (consistent parameter order, 404 for empty results).
- **JavaScript:** Google renders, but rendering is deferred and complex. Rules:
  - Server-side or static rendering is preferred.
  - Dynamic rendering is a workaround.
  - Use the History API, not `#` fragments.
  - Use meaningful status codes (avoid soft 404s in SPAs).
  - Inject canonical and robots tags carefully; do not change them with JS in conflicting ways.
  - Lazy-load content only when it enters the viewport; support paginated loading for infinite scroll.
- **Redirects:**
  - Permanent: 301/308. Temporary: 302/307.
  - Meta refresh and JS redirects are weaker fallbacks.
  - Site moves need a URL map, redirects kept for at least 1 year (preferably indefinitely), updated internal links, and the Change of Address tool for domain moves.
- **Mobile-first indexing:** the same content, structured data, metadata and media on mobile as on desktop.
- **Page experience:** there is no single signal. Core Web Vitals are used by ranking systems, but relevance dominates. Avoid intrusive interstitials.

## 9. Search appearance

- **Title links:** Google may rewrite them. Use a unique, descriptive `<title>` and a clear main heading, and keep them consistent.
- **Snippets:** taken from page content or the meta description. Use the robots snippet controls to limit them.
- **Structured data:** helps eligibility for rich results. It is not a general ranking boost.
  - Must match visible content and follow the guidelines.
  - Removed or limited: HowTo (2023); seven types (June 2025); practice problems (Jan 2026); **FAQ rich results (gone 7 May 2026)**.
  - Still useful: Product/merchant listings, Review snippets (limited contexts), Organization, LocalBusiness, Article, Breadcrumb, Video, Recipe, Event, JobPosting, Dataset (Dataset Search only), structured data carousels (beta, regional).
- **Byline dates, favicons, preferred sources** (publishers can promote "add as preferred source"), Discover, images, video.

## 10. Regional differences [G-REG]

The EEA (DMA-driven) has aggregator units, supplier units, ecosystem carousels, job-site features and structured-data carousels. Türkiye has places-site features. South Africa has a "South African" badge and chip. Always check which SERP features apply in the target country before making recommendations.

## 11. Hiring an SEO and evaluating advice [G-3P]

- No one can guarantee #1 rankings.
- Be wary of "priority submission" offers and secret methods.
- No third-party tool has access to Google's internal ranking or AI data.
