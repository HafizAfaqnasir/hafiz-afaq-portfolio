# Source Registry

Every framework and recommendation in this skill traces to one of these IDs. Tags: A official/primary, B expert book or research, C practitioner/agency, D derivative, X unusable. "Verified" is the date someone last checked the source.

## Official search-engine and platform sources

| ID | Source | Scope | Rel. | Date / verified |
|---|---|---|---|---|
| G-SE | Google Search Essentials (technical requirements, spam policies, key best practices). developers.google.com/search/docs/essentials | Eligibility and policy | A | User PDF ~Oct 2026 |
| G-SPAM | Google spam policies for web search (incl. **site reputation policy** with EEA-specific handling, back-button hijacking, scaled content abuse, expired domain abuse, link spam, thin affiliation, scam and fraud) | Policy | A | User PDF ~Oct 2026 |
| G-SSG | Google SEO Starter Guide (incl. "things we believe you shouldn't focus on") | Basics | A | User PDF |
| G-HSW | In-depth guide to How Google Search Works (crawling, indexing, serving) | Fundamentals | A | User PDF |
| G-HELP | Creating helpful, reliable, people-first content (self-assessment; Who/How/Why; E-E-A-T) | Content quality | A | User PDF |
| G-GENAI | Optimizing your website for generative AI features on Google Search (RAG/grounding, query fan-out, non-commodity content, mythbusting: llms.txt, chunking, AI rewrites, inauthentic mentions, structured data; Generative AI performance report; agentic experiences, UCP) | AI search | A | User PDF ~2026 |
| G-AIF | AI features and your website (AI Overviews, AI Mode; no extra requirements; preview controls; Google-Extended) | AI search | A | User PDF |
| G-AICONT | Guidance on using generative AI content on your website | Content | A | User PDF |
| G-3P | Guidance on third-party SEO tools, services and advice | Advice evaluation | A | User PDF |
| G-CRAWL | Crawling and indexing docs: URL structure, links, sitemaps (XML, image, news, video), crawl errors, crawl budget, faceted navigation, crawlers and fetchers (incl. Google-Agent, GoogleOther, Google-Extended), Web Bot Auth (experimental), robots.txt spec | Technical | A | User PDF |
| G-CANON | Canonicalization docs | Technical | A | User PDF |
| G-MFI | Mobile-first indexing best practices | Technical | A | User PDF |
| G-JS | JavaScript SEO basics; lazy loading; dynamic rendering described as a **workaround**, not a recommended long-term solution | Technical | A | User PDF |
| G-META | Supported meta tags; robots meta / X-Robots-Tag / data-nosnippet spec | Technical | A | User PDF |
| G-REDIR | Redirects; site moves with URL changes; hosting changes; A/B testing; pausing a site | Technical | A | User PDF |
| G-SD | Structured data intro, gallery and guidelines; carousels (beta, EEA and other regions) | Search appearance | A | User PDF |
| G-SD-DEP | Structured data deprecations: 7 types (Book Actions, Course Info, ClaimReview, Estimated Salary, Learning Video, Special Announcement, Vehicle Listing), announced 12 Jun 2025; practice problems (Jan 2026); **FAQ rich results stopped 7 May 2026**; HowTo removed 2023 | Search appearance | A | developers.google.com/search/blog/2025/06/simplifying-search-results; FAQ doc notice, verified 2026-11-05 |
| G-PX | Page experience; Core Web Vitals (LCP, INP, CLS); intrusive interstitials | Performance | A | User PDF + web.dev, verified 2026-11-05 |
| G-RANK | A guide to Google Search ranking systems (BERT, crisis, dedup, EMD, freshness, links/PageRank, local news, MUM, neural matching, original content, removal-based demotion, passage ranking, RankBrain, reliable information, reviews, site diversity, SpamBrain; retired: helpful content (into core, Mar 2024), Hummingbird, Panda (2015), Penguin (2016)) | Ranking | A | User PDF |
| G-UPD | Core updates and spam updates guidance; Search Status Dashboard history (incl. Mar 2026 and May 2026 core updates; Mar, Jun, Aug, Sep 2026 spam updates) | Updates | A | User PDF ~Oct 2026 |
| G-REG | Regional differences in Search experience (EEA aggregator/supplier units, ecosystem carousel, job sites; Türkiye places sites; South Africa badge) | Regional | A | User PDF |
| G-PREF | Preferred sources in Google Search | Publishers | A | User PDF |
| G-LOCAL | Establish your business details with Google; Top Places List | Local | A | User PDF |
| G-IMG | Image SEO best practices | Images | A | User PDF |
| G-SQEG | Search Quality Rater Guidelines (General Guidelines) | Quality | A | **11 Sep 2025** |
| G-SQRG-OV | Search Quality Rater Guidelines: An Overview | Quality | A | Nov 2023 |
| G-GSC-AI | "Introducing Search Generative AI performance reports in Search Console" (3 Jun 2026) and the Search generative AI control (Include/Exclude/Inherit at property level; worldwide by 31 Aug 2026; covers AI Overviews, AI Mode, gen-AI in Discover; Google says it is not used as a ranking signal outside those features) | AI measurement and controls | A | developers.google.com/search/blog/2026/06/gen-ai-performance-reports; blog.google "New opportunities, control and insights for website owners", verified 2026-11-05 |
| G-AIPREF | "Supporting a shared AI training control for websites" (30 Oct 2026): planned 2027 support for IETF AIPREF `__usage_ai-training` robots.txt token, mapped to Google-Extended | AI controls | A | Search Central blog, Oct 2026, verified via secondary reports 2026-11-05. **Re-verify syntax before implementing** |
| B-WMG | Bing Webmaster Guidelines; IndexNow; Bing Webmaster Tools | Bing | A | **Verify per project** (bing.com/webmasters) |
| B-AIPERF | Bing Webmaster Tools AI Performance report (public preview Feb 2026): citations, cited pages, grounding queries across Copilot, Bing AI summaries and some partners; no click data at launch | AI measurement | A (via reports) | Verified 2026-11-05 |
| MS-AEO | Microsoft Advertising, "From discovery to influence: A guide to AEO and GEO" (Jan 2026). Retail focus; three data surfaces: crawled data, product feeds/APIs, live site data | AI commerce | A/C (vendor guidance) | Verified 2026-11-05 |
| OAI-BOTS | OpenAI crawlers: OAI-SearchBot (ChatGPT search; respects robots.txt), GPTBot (training), ChatGPT-User (user-initiated; robots.txt may not apply), OAI-AdsBot; published IP JSON files | AI crawlers | A | developers.openai.com/docs/bots, verified 2026-11-05 |
| ANT-BOTS | Anthropic crawlers: ClaudeBot (training), Claude-User (user-directed retrieval), Claude-SearchBot (search indexing); honors robots.txt and Crawl-delay | AI crawlers | A | support.claude.com/en/articles/8896518, verified 2026-11-05 |
| SC-SHARE | StatCounter Global Stats, search engine market share (Google ≈ 89–91% worldwide in 2026; Bing ≈ 4.5–5%; Yandex ≈ 70%+ in Russia; Baidu leads China) | Market | A (measurement vendor) | gs.statcounter.com, Aug 2026 data, verified 2026-11-05 |

## Standards

| ID | Source | Use |
|---|---|---|
| RFC9309 | Robots Exclusion Protocol (RFC 9309, 2022) | robots.txt semantics |
| RFC9110 / RFC9111 | HTTP Semantics / HTTP Caching (2022) | Status codes, headers, caching |
| SITEMAPS | sitemaps.org protocol | Sitemap format and limits (50,000 URLs / 50 MB uncompressed per file) |
| SCHEMA | schema.org vocabulary | Structured data types (valid ≠ rich-result eligible) |
| BCP47 | IETF BCP 47 language tags; ISO 639-1 language and ISO 3166-1 alpha-2 region codes | hreflang values |
| W3C-WCAG | WCAG 2.2 | Accessibility (overlaps with UX, alt text, semantic HTML) |
| IETF-AIPREF | IETF AI Preferences working group drafts | AI usage vocabulary (draft status, so check current version) |

## Research

| ID | Source | Use |
|---|---|---|
| R-PAGERANK | Brin & Page (1998), "The Anatomy of a Large-Scale Hypertextual Web Search Engine" | Link analysis foundations |
| R-BM25 | Robertson & Zaragoza (2009), "The Probabilistic Relevance Framework: BM25 and Beyond" | Lexical retrieval |
| R-IIR | Manning, Raghavan, Schütze (2008), *Introduction to Information Retrieval* (Stanford/CUP) | Inverted index, TF-IDF, evaluation |
| R-BERT | Devlin et al. (2019), BERT (arXiv:1810.04805) | Contextual language models |
| R-MONOBERT | Nogueira & Cho (2019), "Passage Re-ranking with BERT" (arXiv:1901.04085) | Neural re-ranking |
| R-LIN2020 | Jimmy Lin, "NLP and IR: Together at Last!", SIGIR 2020 Summer School (uploaded) | Multi-stage ranking, BM25 + BERT |
| R-DPR | Karpukhin et al. (2020), Dense Passage Retrieval (arXiv:2004.04906) | Dense/vector retrieval |
| R-RAG | Lewis et al. (2020), Retrieval-Augmented Generation (arXiv:2005.11401) | RAG/grounding |
| R-GEO | Aggarwal et al. (2024), "GEO: Generative Engine Optimization" (KDD 2024; arXiv:2311.09735) | GEO experiments on a research engine. **Not evidence about Google/ChatGPT production systems** |
| R-LTR | Burges (2010), "From RankNet to LambdaRank to LambdaMART" (Microsoft Research) | Learning to rank |
| R-KG | Singhal (2012), Google blog "Introducing the Knowledge Graph: things, not strings" | Entity search |
| R-DOC2Q | Nogueira et al. (2019), doc2query (arXiv:1904.08375) | Document expansion |

## Books and practitioner material (uploaded)

| ID | Source | Rel. | Notes |
|---|---|---|---|
| BK-AOS3 | Enge, Spencer, Stricchiola, *The Art of SEO*, 3rd ed. (O'Reilly, 2015) | B | Durable: keyword research process, architecture, migration planning, team building. Dated: algorithm-specific sections |
| BK-AOS4 | *The Art of SEO*, 4th ed. (O'Reilly, 2023), preview only (TOC + Ch. 1) | B | Chapter structure informs this skill's domain list |
| BK-ULB | Ward & French, *Ultimate Guide to Link Building* (Entrepreneur Press, 2013) | B | Prospecting, qualification, link trust, relationship building. Check against G-SPAM |
| BK-DUM | Bruce Clay, *SEO All-in-One For Dummies*, 3rd ed. (Wiley, 2015), preview | B/C | Competitive positioning, PPC lessons, siloing (treat as IA guidance, not rigid rules) |
| BK-TAYA | Marcus Sheridan, *They Ask, You Answer*, via Bookey summary | D | "Big 5" content subjects |
| BK-HTTP | K. Scott Allen, *What Every Web Developer Should Know About HTTP*, via Bookey summary | D | Cross-check against RFC9110/9111 |
| C-HUB11 | HubSpot, *Introduction to SEO* (2011) | C (dated) | Historical contrast only |
| C-GAINT | GA Agency, *Ultimate Guide to International SEO* (~2023) | C | Market entry, URL structures, local engines. Verify engine claims |
| C-SF | Screaming Frog SEO Spider user guide (~2024–25) | A for tool | Crawl configuration, near-duplicates, link score, CWV via PSI API, custom extraction/JS, CLI |
| BK-PLSEO | Eli Schwartz, *Product-Led SEO* (2021). **Not available** (teaser only) | X | Public premise only |
| BK-SEOWB | Jason McDonald, *SEO Workbook: Search Engine Optimization Success in Seven Steps* (2021 ed., published Dec 2020), EPUB | B/C | Seven Steps; job-search analogy; keyword patterns (core, synonyms, helpers); volume vs value; educational vs transactional; keyword worksheet; landing-page goals. Dated: press-release links, Google+, "social authority", exact-synonym literalism |
| BK-BLUEPRINT | Ryan Stewart & David Krevitt, *The SEO Blueprint* (WEBRIS, Mar 2020), EPUB | B/C | 3 core concepts; 5-phase campaign; 7 discovery question categories; Website Quality Audit action tags; target pages (positions 6–20); pillar/cluster; 5-step measurement plan. Conflicts: guest posting at scale; DA as decision metric |
| BK-LI5 | Matthew Capala, *SEO Like I'm 5* (Zeit Media, 2014), EPUB | C | 5 Cs (Content, Code, Credibility, Connections, Cash); keyword funnel (awareness, research, consideration, decision); site pyramid mapping; Stop/Start/Continue. Dated: Google+ Authorship, Hummingbird targeting, link-juice sculpting |
| C-LOCAL17 | Improve My Search Ranking (Josh Hamit), *The Ultimate Guide to Local SEO*, 2017 ed., PDF 77 pp | C (dated) | Local checklist; 8-factor list (categories, citations, authority, proximity, distance, reviews, town-name placement). Modernized in practitioner-frameworks §4 |
| R-DEAN2010 | Jeff Dean, "Building Software Systems at Google and Lessons Learned", Stanford, Nov 2010 (slides) | B (research/engineering) | Index sharding, root/leaf serving, query-dependent snippets, caching, update latency from months to seconds, Universal Search, MapReduce/BigTable/Spanner. Historical architecture |
| R-IRCOURSE | Lynda Tamine-Lechani (IRIT), "Foundations of Information Retrieval", course introduction (2025) | B (academic) | IR definitions (Mooers 1951, Salton 1980); model families from Boolean to neural + RAG; system-centered evaluation |
| R-NER2025 | Jingzhi Lin, "Research on the Semantic Search Engine for Academic Papers Based on Named Entity Recognition", *Journal of Big Data and Computing* 3(4), 2025 | B/C (single-author journal paper) | NER + Sentence-BERT hybrid retrieval improves precision and explainability (~6% relative on its benchmark). Domain research, not Google |
| R-LH2025 | Ahmed S. Al-Majidi, "Optimizing Website Performance: A Comprehensive Google Lighthouse Study on Desktop and Mobile Modes", TechRxiv preprint, Sep 2025 (not peer-reviewed) | C (preprint) | Lighthouse Performance scores vary across runs; repeat runs and report the version and settings |

## Known-outdated or risky guidance (do not recommend as current)

- Keyword density targets; meta keywords tag (Google does not use it [G-SSG]).
- PageRank sculpting with nofollow; reciprocal link pages; directory submissions for ranking; article-directory and press-release links for ranking [G-SPAM].
- Panda, Penguin or "helpful content update" treated as separate live systems [G-RANK].
- FAQ/HowTo rich results as a CTR tactic [G-SD-DEP].
- Dynamic rendering as the default JS fix [G-JS].
- AMP as a ranking requirement. It is not required for Top Stories; page experience applies to all pages [G-PX].
- `rel=prev/next` as a Google indexing signal. Google stopped using it in 2019, though other engines and accessibility may still use it.
- Separate m-dot sites as a recommended build (supported but not preferred; responsive is recommended) [G-MFI].
- FID as a Core Web Vital (replaced by INP on 12 Mar 2024) [G-PX].
- "AEO/GEO hacks" for Google: llms.txt, chunking, AI-only rewrites, manufactured mentions [G-GENAI].
- Desktop-first audits (Google uses mobile-first indexing) [G-MFI].
- Press-release syndication for links [BK-SEOWB]. Guest posting as the primary link engine [BK-BLUEPRINT] [G-SPAM].
- "Social authority" as a direct Google ranking signal (unconfirmed); Google+ and Google+ Authorship (discontinued) [BK-SEOWB, BK-LI5].
- One page per synonym or keyword variant ("Google is not a mind reader") [BK-SEOWB]. Use intent clusters instead [G-RANK].
- City or town names repeated across title, URL, H1, filenames and meta as a local "factor" [C-LOCAL17]. Natural use only; stuffing is spam.
- "Google My Business" naming and features. It is now Google Business Profile.
- Single-run Lighthouse scores as evidence of improvement [R-LH2025].
