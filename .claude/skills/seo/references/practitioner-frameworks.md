# Practitioner Frameworks: Deep Dive (books added in v1.1)

These are frameworks from four practitioner sources. Each one comes with three things: **what it says** (paraphrased, no reproduced text), **how to apply it in 2026**, and **what is outdated or conflicts with current official guidance**. These frameworks are tools for structuring work; none of them is a Google rule. All are `[Practitioner]` unless marked otherwise.

Sources: BK-SEOWB (McDonald 2021), BK-BLUEPRINT (Stewart & Krevitt 2020), BK-LI5 (Capala 2014), C-LOCAL17 (Improve My Search Ranking 2017).

---

## 1. Jason McDonald: *SEO Workbook*, the "Seven Steps to SEO Success" (2021 ed.) [BK-SEOWB]

### 1.1 The Seven Steps

| Step | Sub-steps | Modern application |
|---|---|---|
| 1. Goals | 1.1 Attitude (commit to learning and implementing). 1.2 Goals (what you sell, who buys, website goals such as sales or leads) | = SKILL.md §3 discovery. Write down the business value proposition and the conversion goal before doing any keyword work |
| 2. Keywords | 2.1 Find high-volume, high-value keywords. 2.2 Build the keyword worksheet and track ranks on Google and Bing | = keyword-intelligence. The worksheet becomes the keyword map (`templates/keyword-mapping-template.md`) |
| 3. On-Page SEO ("make the site speak Google") | 3.1 Page tags (TITLE, META DESCRIPTION, IMG ALT, headers). 3.2 Website structure (landing pages, homepage, layout) | = content-and-on-page §1 and technical-seo §7 |
| 4. Content Marketing | 4.1 Content strategy (who does what, when, how often; content inventory). 4.2 Blogging. 4.3 Press releases | = content-and-on-page §5–8. **Press-release links for SEO now violate link-spam policy** (see 1.5) |
| 5. Off-Page SEO | 5.1 Link-building audit and strategy. 5.2 Social media mentions and profiles. 5.3 Local SEO and review marketing | = authority-and-links, local-seo |
| 6. Metrics | 6.1 Rank, inbound keywords, landing behavior and paths | = analytics-measurement-cro (business KPIs first; ranks are diagnostics) |
| 7. Learn | 7.1 Keep learning; tool lists | = UPDATE_PROTOCOL.md |

### 1.2 The job-search analogy (a teaching model for clients and beginners)
| Job search | SEO equivalent |
|---|---|
| The job you want, matched to market demand | Keywords: the overlap between what you offer and what customers search for |
| A resume with the right keywords in the right places | On-page SEO: relevant terms in titles, headings and content |
| References that vouch for you | Off-page: links, reviews, mentions |
| The interview: a free taste that sells you | The landing experience: a clear next step or free offer that converts |

The book's equation: keyword research → on-page → off-page → landing → inquiry or sale.

**Use:** explaining SEO to non-technical clients. It shows that ranking without conversion is a failed interview.

### 1.3 Keyword patterns and the keyword worksheet
- **Core keywords**, also called seed, starter or anchor keywords: the minimum words for a relevant query ("knee doctor").
- **Synonyms:** different words for the same thing ("lawyer"/"attorney", "doctor"/"surgeon").
- **Helper words:** modifiers added to the core ("quote", "online", "free", "near me", "price").
- **Plain language beats jargon:** people search with everyday words ("knee doctor" usually gets more searches than "orthopedic surgeon"). Check this per market and language.
- **Volume vs value:**
  - **Educational / early-stage** queries: high volume, low conversion ("knee pain").
  - **Transactional / late-stage** queries: lower volume, high value ("best knee doctor in St. Louis").
  - Aim for the sweet spot between the two, with transactional terms first for lead generation.
- **Brainstorm method:**
  1. Write a messy, complete universe of terms: your own brainstorm, autocomplete and related searches, keyword tools.
  2. Reverse-engineer the competitors already on page one: read their titles and headings in the page source.
  3. Group the terms into **main keyword groups**.
  4. Record volume and CPC as indicators of value.
- **Worksheet columns** (adapted): keyword group · core term · synonyms · helpers · volume (tool) · CPC (value proxy) · educational/transactional · current rank (Google, Bing) · target page.

**Modernization:**
- The book says "Google is a machine, not a mind reader" and urges you to capture every synonym. Google now uses neural matching, BERT and RankBrain to connect concepts [G-RANK]. Synonyms still matter as **intent and SERP differences** (check whether "knee doctor" and "knee surgeon" return different results). They do not justify a separate page per synonym, which creates doorway risk.
- The book reads `meta keywords` on competitor pages as a clue to their thinking. Fine as a research trick, but Google ignores that tag [G-SSG].

### 1.4 Landing-page goals
Each landing page needs one clear next step, such as registration, a free offer (consultation, quote, sample, download) or a purchase. Measure it. This idea carries straight into CRO (analytics-measurement-cro §7).

### 1.5 Outdated or conflicting points in the book
- **Press-release syndication for links:** the book says it helps from client experiments. Google's link-spam policy names keyword-optimized links in press releases. Use press releases for PR and discovery; links in them should be nofollow/sponsored [G-SPAM].
- **"Social authority" as a ranking signal:** Google has not confirmed social signals as a direct ranking factor. Treat social as distribution and brand only `[Hypothesis]`.
- **Google+:** shut down in 2019.
- **"Keyword-heavy link sculpting"** in site structure: use descriptive internal anchors for users. Don't stuff anchors or try to sculpt PageRank with nofollow.

---

## 2. Ryan Stewart & David Krevitt: *The SEO Blueprint* (WEBRIS, 2020) [BK-BLUEPRINT]

### 2.1 Three core concepts
1. **Technical:** a well-organized, fast site that follows the search engine's guidelines.
2. **Core content:** only publish pages your audience wants and needs. Quality first.
3. **Links:** get other sites to talk about you. Start manually by being genuinely useful in communities.

Matches the skill's technical, content and authority pillars.

### 2.2 The five-phase campaign process (agency model)
| Phase | Purpose | Key outputs | Skill equivalent |
|---|---|---|---|
| 1. Discovery | Understand the site, its history, the industry and client expectations; add a client "service layer" | 7 categories of questions; data analysis; competitor review; project plan | SKILL.md §3, competitor-analysis |
| 2. Improving | Fastest wins come from small changes to **existing** pages | Website Quality Audit (WQA); keyword research for existing pages; on-page fixes; schema; **target pages list** | complete-seo-audit + WQA (`templates/website-quality-audit-template.md`) |
| 3. Building | Fill keyword gaps against competitors | Content audit; gap analysis; intent mapping; pillar/cluster plan; content calendar | keyword-research, content-brief |
| 4. Promotion | Earn links and mentions from relevant sites | Link opportunities sheet; outreach | authority-and-links |
| 5. Evaluation | Measure and report; SEO is ongoing | Measurement plan; KPIs; report | monthly-reporting, `templates/measurement-plan-template.md` |

### 2.3 Seven categories of discovery questions
1. Access to platforms (GSC, GA, CMS, ads, tools).
2. Business: offers, margins, customers, goals, seasonality, KPIs such as calls, leads or sales.
3. Content: existing assets, who creates content, approvals.
4. Link building: past link work (risk check), PR assets, permission to do outreach under the brand.
5. SEO history: past agencies, migrations, penalties, known issues.
6. Email marketing: lists and newsletters used for content promotion.
7. Social media: channels and audience for distribution.

The book also stresses three early data questions: How is overall marketing trending? What are the top pages? Are there organic traffic trends?

### 2.4 Website Quality Audit (WQA): page-level action tags
Every URL gets one primary action, based on crawl, analytics, GSC and link data:

| Tag | When (adapted) | Caution in 2026 |
|---|---|---|
| Leave as is | Performing, healthy | — |
| Update on-page | Important page, ranking but underperforming (titles, content, internal links, schema) | Feeds keyword research and target pages |
| Target with links | Strong page that needs authority to move up | Earn links. Don't buy them |
| 301 redirect | Duplicate or obsolete page with a clear equivalent | Single hop; update internal links |
| Canonicalize | Near-duplicates that must stay live (variants, parameters) | Canonical is a hint; keep signals consistent |
| Block crawl | **Whole sections** with no search value (by URL pattern) | Blocked URLs can still be indexed URL-only. Never block what needs noindex |
| Noindex | Individual low-value pages that users still need | Leave them crawlable so the noindex is seen |
| Delete (404/410) | No purpose, no links, no traffic, no relevant keywords | Redirect if links or traffic exist |
| Update content | Underperforming blog or guide; goes to the content audit | Information gain, not just a date change |

- **Split of work:** WQA for bottom-funnel pages (products, landing pages); content audit for top-funnel pages (blogs, guides).
- **"Action Tracker":** a developer ticket log with URL, date, comments and status.
- `scripts/wqa_tagger.py` produces *suggested* tags from a crawl+GSC CSV. A human must review them.

### 2.5 Target pages model
Focus effort on high-opportunity existing pages, usually those ranking **positions ~6–20** for their main keyword ("striking distance").

Columns: priority · section · type · URL · main keyword · volume · current rank · journey stage · referring domains to our page · site authority metric · average referring domains and authority of the top 3 results. The comparison estimates the link effort needed.

**Modernization:**
- Use GSC impression-weighted position by page–query pair. Third-party DA/DR figures are vendor estimates, not Google metrics [G-3P].
- Links are one input. Intent fit and content quality often close the gap first.

### 2.6 Content audit and pillar/cluster
- **Content audit:** find overlap and cannibalization. Merge into a stronger page with a 301; rewrite weak posts.
- **Pruning:** the book cites case studies where pruning low-value pages lifted traffic `[Industry-evidence]`. Google's position is that improving comes first and deleting is the last resort; removing search-first sections can help [G-UPD].
- **Pillars (hubs) and clusters:** the supermarket analogy. Pillars are aisles, clusters are brands.
  - Each pillar must map to a revenue-relevant product or service.
  - An idea that fits no pillar is probably the wrong idea.
  - Every content idea gets a working title, pillar/cluster, content type and page type, prioritized by volume and difficulty, plus business value (our addition).
- **Semantic consolidation** (case study in the book): when Google returns the same results for two queries, one page should target both. This matches SERP-overlap clustering (keyword-intelligence §4).

### 2.7 Measurement plan (5 steps, analytics-maturity model)
1. **Business objective:** why the website exists (sell products, generate leads, ad revenue, support users).
2. **Goals/strategies:** complete "To achieve X we must …" with verb-led goals that are actionable, measurable and understandable.
3. **KPIs** per goal.
4. **Targets** per KPI.
5. **Segments:** organic vs other channels, device, location, page type, new vs returning.

See `templates/measurement-plan-template.md`.

### 2.8 Outdated or conflicting points
- **Guest posting as the main link engine:** the authors say they built the agency on guest posts, and they warn about product-page guest links looking unnatural. Current policy treats large-scale guest posting with optimized anchors as link spam [G-SPAM]. Use guest contributions for expertise and audience only, at modest scale, with natural or qualified links.
- **DA as a decision metric:** a vendor proxy only.
- Some tool references are dated (Google Sheets limits, specific tools).

---

## 3. Matthew Capala: *SEO Like I'm 5* (2014) [BK-LI5]

### 3.1 The 5 Cs of SEO success (team model)
| C | Meaning | Football analogy in the book | Modern equivalent |
|---|---|---|---|
| Content | Content made for the right audience and context | Offense | content-and-on-page |
| Code | Technical and meta optimization, search-friendly development | Defense | technical-seo |
| Credibility | Being worth talking about; earning trusted links | Special teams | authority-and-links, E-E-A-T |
| Connections | Social and influencer relationships; native publishing on other platforms | Coaching staff | Digital PR, communities, distribution |
| Cash | Monetization strategy from the start; collect leads | General manager | Business goals, CRO |

Lesson: holistic SEO. Neglecting any C caps growth.

### 3.2 Keyword funnel and mapping
Intent buckets (the book describes five buckets but defines four):

| Bucket | Example | Typical page type (book) | 2026 adjustment |
|---|---|---|---|
| Awareness | "laptop" | Homepage, top-nav category pages | Often dominated by big brands, marketplaces and knowledge panels. Low conversion |
| Research | "best laptop for work" | Guides, blog posts, ebooks | Comparison and best-of content with real testing (reviews system [G-RANK]) |
| Consideration | "laptop deals", reviews, comparisons | Reviews, comparison pages, sales landing pages | Honest comparisons (TAYA "Big 5") |
| Decision | "Dell XPS 15 16GB" | Product pages with detail, photos, UGC, video | Product structured data; feeds; reviews |

- **Site pyramid:** home → categories → products. Awareness terms map to the home and category level; research terms to categories and guides; consideration and decision terms to product and service pages.
- **One service = one page.** Don't lump five services on one page. Use a hub page linking to dedicated service pages.

**Modernization:**
- "One keyword per page" becomes **one intent cluster per page**.
- Internal linking from strong pages to striking-distance pages (e.g., position 8) is still a valid tactic.
- The book's claim that Google "reads left to right, top to bottom" and values nav links over footer links is a reasonable heuristic `[Practitioner]`. Google has not confirmed link-position weighting in detail.
- "Link juice" is shorthand for PageRank-like equity (semantic-entity-and-ir §2).

### 3.3 Stop / Start / Continue (contributed advice in the book)
- **Stop:** gaming the algorithm; spraying links; get-rich-quick thinking.
- **Continue:** earning reviews by delighting customers; building something genuinely good.
- **Start:** entity relationships (an early description of entity SEO); following engine guidance (nofollow, schema); real business metrics rather than rankings; questioning and testing advice rather than accepting fixed rules such as "titles must be 56 characters".

All of this still holds and matches research-methodology.md.

### 3.4 Outdated (2014)
- Google+ Authorship (discontinued 2014).
- SlideShare and Medium as SEO levers (distribution only).
- WordPress plugin recommendations (e.g., SumoMe).
- "SEO in 2015" predictions.
- "Hummingbird" as a separate optimization target (retired into core systems [G-RANK]).

---

## 4. *The Ultimate Guide to Local SEO*, 2017 edition (Improve My Search Ranking, Josh Hamit) [C-LOCAL17]

### 4.1 Structure (useful as an audit checklist)
1. Google My Business, now **Google Business Profile**, setup and optimization.
2. Bing Places setup.
3. Local keyword research.
4. Local on-page SEO.
5. Schema.
6. Ranking factors.
7. Citations.
8. Map pack optimization.
9. Credibility and reviews.
10. Local backlinks.
11. GA/GSC setup.
12. Local SEO audit.
13. Competitor audit.
14. Progress tracking.

### 4.2 "Definitive" local factors (2017 list) vs current understanding
| 2017 factor | Current status |
|---|---|
| 1. Proper category associations | **Still critical.** Primary category drives relevance `[Practitioner, widely observed]` |
| 2. Consistent citations (NAP) | Valid for trust and data accuracy. Weight is debated today; prioritize the major platforms |
| 3. Citations from authoritative sites | Quality over quantity; industry and local authority |
| 4. Domain authority | Vendor metric. Read it as "the website's overall link prominence" |
| 5. Proximity of address / 6. Searcher-to-business distance | **Distance is an official factor** (relevance, distance, prominence). You cannot optimize your location; don't fake addresses |
| 7. Reviews | Prominence factor. Quantity, quality, recency and responses. Never fake or incentivize reviews |
| 8. Town name in titles, URLs, headings, image filenames, meta descriptions | Use the town naturally where relevant. **Repeating city names everywhere is keyword stuffing** [G-SPAM] |

The guide's summary of the main levers still holds: keyword research, on-page, GBP, citations, backlinks, reviews and schema. Add (2026): GBP data in AI Overviews and AI Mode [G-GENAI], Apple Business Connect, and conversion tracking for calls and WhatsApp.

### 4.3 Outdated
- "Google My Business" naming and features (renamed 2021; some features retired).
- Keyword-in-business-name tactics. These violate GBP guidelines.
- City-page templates without unique value: doorway risk.

---

## 5. How to choose between these frameworks

| Situation | Best-fit framework |
|---|---|
| Teaching a beginner or small-business owner | McDonald's Seven Steps plus the job-search analogy; Capala's 5 Cs |
| Running an agency campaign end to end | Stewart & Krevitt five phases, WQA, target pages and the measurement plan, inside this skill's workflows |
| Keyword research for lead generation | McDonald's patterns (core/synonym/helper, volume vs value), then Capala's funnel mapping, then SERP-overlap validation |
| Large existing site needing quick wins | WQA plus target pages (positions 6–20), then internal links |
| Local business | Local guide checklist, modernized (local-seo.md) |

**Rule:** apply each framework through the policy filter (google-official-guidance §2) and the evidence rules (research-methodology.md).
