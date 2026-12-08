# Technical SEO

Sources: G-CRAWL, G-CANON, G-JS, G-META, G-REDIR, G-MFI, G-PX, RFC9309, RFC9110/9111, SITEMAPS, C-SF, BK-AOS3, BK-HTTP.

## 1. The pipeline mental model
**Discover → Crawl → Render → Index (canonicalize, dedupe) → Rank/Serve.**

Diagnose the earliest broken stage first. For any URL, ask:
- Is it discoverable (linked, in a sitemap)?
- Is it crawlable (robots.txt, auth, WAF, status code)?
- Does it render (JS, blocked resources)?
- Is it indexable (noindex, canonical, duplicate, quality)?
- Is it selected as canonical?
- Does it rank for anything?

GSC **Page indexing** report statuses map to these stages:
- "Discovered – currently not indexed": a crawl-demand, capacity or quality problem.
- "Crawled – currently not indexed": usually quality or duplication.
- "Duplicate, Google chose different canonical", "Alternate page with proper canonical", "Soft 404", "Blocked by robots.txt", "Excluded by noindex".

## 2. HTTP essentials [RFC9110, BK-HTTP]
- **200** OK.
- **301/308** permanent (308 keeps the method). **302/307** temporary.
- **304** Not Modified. Supports efficient recrawl; send `ETag`/`Last-Modified`.
- **404/410** gone. 410 is slightly more explicit, and both get dropped.
- **429/503** temporary overload. Google slows crawling. Prolonged 5xx or 429 leads to deindexing risk.
- Use 503 (with `Retry-After`) for planned downtime, **not** 200 maintenance pages.
- **Soft 404:** a 200 status on an empty or "not found" page. Return a real 404, or redirect to a truly equivalent page.
- Headers that matter: `Content-Type`/charset, `Cache-Control`, `Vary` (for dynamic serving by user agent), `X-Robots-Tag`, `Link: rel=canonical` (for PDFs), `Content-Language` (for Bing and Baidu signals).
- Googlebot fetches the first 15 MB of HTML or a supported text file (verify the current limit). It supports HTTP/1.1 and HTTP/2, and gzip, deflate and Brotli.

## 3. robots.txt [RFC9309, G-CRAWL]
- Location: `/robots.txt` at each host, covering that protocol + host + port. Subdomains need their own file.
- Directives: `user-agent`, `allow`, `disallow`, `sitemap`. Google ignores `crawl-delay`; Bing and Yandex use it. `*` and `$` wildcards are supported.
- **Most specific (longest) matching rule wins.** On a tie, `allow` wins. The most specific user-agent group applies, and groups do not combine except for identical names.
- **Common gotcha:** once a `User-agent: Googlebot` group exists, Googlebot ignores every rule in `User-agent: *`. Repeat any shared disallows inside the specific group. `scripts/robots_sitemap_check.py` shows the effective rules.
- Status handling:
  - 4xx (except 429): treated as no restrictions.
  - 5xx: crawling is paused at first; after about 30 days the last cached copy is used, or no restrictions apply.
  - Cached up to about 24 h.
- **Never block** CSS/JS that rendering needs. Never use robots.txt to hide sensitive data (use authentication). Never use it to deindex (use noindex and allow crawling).

## 4. Indexing controls [G-META]
- `<meta name="robots" content="noindex">` or the `X-Robots-Tag: noindex` header.
- Snippet controls: `nosnippet`, `max-snippet:N`, `max-image-preview:large|standard|none`, `max-video-preview`, `notranslate`, `noimageindex`, `unavailable_after`.
- `data-nosnippet` on HTML elements excludes those parts from snippets and AI features.
- Bot-specific variants are allowed: `<meta name="googlebot" …>`.
- Conflicting directives: the most restrictive one wins.

## 5. Canonicalization [G-CANON]
- Sources of duplication:
  - http/https, www/non-www, trailing slash, uppercase.
  - Parameters (tracking, sort, session).
  - Printer versions, faceting, pagination.
  - Syndication; localized near-duplicates.
- Signals (strongest first): 301 redirect → `rel=canonical` (HTML or header) → sitemap inclusion → internal links → hreflang cluster → HTTPS preference.
- Rules:
  - Use absolute canonical URLs.
  - Canonicals must be self-referencing on canonical pages.
  - A canonical must point to a 200, indexable, non-redirecting URL.
  - Never canonicalize page 2+ of a series to page 1.
  - Do not use robots.txt for canonicalization.
  - Do not mix in conflicting signals (for example a canonical to A while the sitemap lists B).
- Cross-domain canonicals work for syndication. They are a hint, not a directive.

## 6. XML sitemaps [SITEMAPS, G-CRAWL]
- Limits: 50,000 URLs and 50 MB uncompressed per file. Use a sitemap index for more.
- Include only canonical, indexable, 200 URLs.
- `lastmod` must be accurate (Google uses it when it is reliably correct). Google ignores `priority` and `changefreq`.
- Extensions: image, video, news (articles from the last 2 days), hreflang (`xhtml:link`).
- Submit in GSC or Bing WMT, and reference in robots.txt.
- Segment sitemaps by template or section so GSC indexing data can be read per segment. This is a strong diagnostic practice.

## 7. Site architecture and internal linking
- Keep a shallow, logical hierarchy. Important pages should be reachable within a few clicks.
- Use descriptive, stable URLs. Group topically related pages in directories [G-SSG].
- Use crawlable `<a href>` links; avoid JS `onclick` navigation. Anchor text should be descriptive [G-CRAWL link best practices].
- Internal link equity: hub/category pages, breadcrumbs, contextual links, related modules.
- Find orphan pages by comparing crawl vs sitemap vs analytics vs logs.
- Use Screaming Frog **Link Score** (an internal PageRank-like metric after crawl analysis) as a *relative* internal-authority signal [C-SF].
- Pagination: use crawlable `<a href>` links to the pages of a series and self-canonical each page. `rel=prev/next` is not used by Google.
- Infinite scroll: provide paginated URLs as well [G-JS].

## 8. JavaScript SEO and rendering [G-JS]

| Approach | SEO risk | Notes |
|---|---|---|
| SSR (server-side rendering) | Low | HTML is complete on the first response. Watch TTFB |
| SSG (static generation) | Lowest | Best for stable content |
| ISR (incremental static regeneration, e.g. Next.js) | Low | Watch stale content and cache invalidation; keep `lastmod` accurate |
| CSR (client-side only) | High | Indexing is delayed or incomplete. Other engines and AI crawlers often do not execute JS |
| Dynamic rendering | Medium | Workaround only; maintenance burden |
| Hydration/streaming (React Server Components) | Low–Med | Verify that the final HTML contains content and links |

**Checks:**
- Compare raw HTML and rendered HTML (GSC URL Inspection "View crawled page", or Screaming Frog JS rendering mode) for content, links, titles, canonicals, robots and structured data.
- Blocked resources; JS errors; content gated behind interaction (clicks, scroll); `#!` or hash routing; soft 404s from SPA routes returning 200.
- `next/link` produces real anchors. Check that `metadata`/`generateMetadata` produce the correct title, canonical and robots. Return `notFound()` so the route sends a real 404. Avoid `noindex` in preview environments leaking to production.
- **Most AI crawlers do not render JS** (`[Industry-evidence]`/`[Practitioner]`; verify per bot). Server-rendered content matters more for AI visibility outside Google.

## 9. Core Web Vitals and performance [G-PX]
- Thresholds, "good" at the **75th percentile of field data**, mobile and desktop separately: **LCP ≤ 2.5 s · INP ≤ 200 ms · CLS ≤ 0.1**. Poor: LCP > 4 s, INP > 500 ms, CLS > 0.25. INP replaced FID on 12 Mar 2024.
- **Field data** (CrUX, GSC CWV report, RUM via `web-vitals`) decides the assessment. **Lab data** (Lighthouse) is for diagnosis only.
- **Lighthouse variability** [R-LH2025]: a 2025 study found Performance scores fluctuating across repeated runs (CLI roughly 86–95 on one site; DevTools 21–100 across devices and sites). Accessibility, SEO and Best Practices scores stayed stable.
  - Run lab tests **3–5 times** and report the median.
  - Record the Lighthouse version, device mode, throttling settings and location.
  - Never compare single runs before and after a change.
  - The Lighthouse "SEO" category is a basic checklist, not a ranking score.
- **LCP fixes:**
  - Lower server TTFB with a CDN and caching.
  - Preload the hero image and set `fetchpriority="high"`.
  - Do not lazy-load the LCP element.
  - Use modern formats (AVIF/WebP), correct sizing and critical CSS.
- **INP fixes:**
  - Break up long tasks and yield to the main thread.
  - Reduce third-party scripts.
  - Avoid heavy hydration; debounce input handlers.
- **CLS fixes:**
  - Set dimensions on media.
  - Reserve space for ads and embeds.
  - Use `font-display` and size-adjust; avoid inserting content above existing content.
- Page experience is one of many signals; relevance dominates. Do not sell CWV as a ranking silver bullet. Sell it as UX plus conversion plus a tie-breaker (`[Official]` framing).

## 10. Mobile [G-MFI]
- Google indexes the mobile version. Content, links, structured data, metadata and alt text must be equivalent across mobile and desktop.
- Responsive design is recommended. Dynamic serving needs `Vary: User-Agent`. Separate m-dot sites need bidirectional annotations; avoid them for new builds.
- Avoid intrusive interstitials. Tap targets and legible fonts are accessibility and UX issues.

## 11. Security
- HTTPS everywhere, with HSTS, valid certificates and no mixed content.
- Monitor GSC Security Issues and Manual Actions. Hacked-content signs: unknown pages, spam keywords in `site:` results, cloaked redirects by referrer.
- Keep CMS and plugins patched; WordPress plugin vulnerabilities are a common vector.

## 12. Log-file analysis
- Logs are the **only** ground truth for what bots actually crawl.
- Fields: timestamp, IP, user agent, URL, status, bytes, response time, referrer.
- Verify Googlebot by reverse DNS (googlebot.com/google.com) or Google's published IP JSON. Verify OpenAI bots via their IP JSON files.
- Questions logs answer:
  - Crawl share by section and template.
  - Crawl waste (parameters, facets, 404s, redirects).
  - Crawl frequency of key pages.
  - Time-to-crawl after publish.
  - Status code distribution for bots.
  - AI-bot activity.
- Tools: Screaming Frog Log File Analyser, BigQuery, Python/pandas (`scripts/` pattern), ELK.

## 13. Crawl budget (large sites) [G-CRAWL]
- Relevant at roughly 1M+ URLs, or 10k+ URLs changing daily, or when GSC shows many "Discovered – not indexed" URLs.
- Levers:
  - Remove or deny low-value URL spaces: facets, internal search, infinite calendars, session IDs.
  - Fix redirect chains and soft 404s.
  - Return 304s; keep the server fast.
  - Prune or consolidate thin pages.
  - Accurate `lastmod`; strong internal linking to important URLs.
- There is no way to "buy" crawl budget. Speed plus demand (popularity and freshness) raise it.

## 14. International technical (see international-seo.md)
hreflang, URL structures, geotargeting, and avoiding IP/locale-based forced redirects for bots.

## 15. Migrations [G-REDIR, BK-AOS3]
Types: domain change, HTTPS, CMS/platform, URL restructure, merge, international restructure, JS framework rebuild. See `workflows/website-migration.md`.

**Critical rules:**
- Build a 1:1 URL map (old → closest equivalent). Never redirect everything to the homepage.
- Use single-hop 301s. Keep them for at least 1 year, ideally indefinitely.
- Update internal links, canonicals, hreflang and sitemaps to the new URLs. Submit both old and new sitemaps temporarily.
- Use the GSC Change of Address tool for domain moves.
- Benchmark before the move; monitor daily for 4–8 weeks. A temporary fluctuation is normal. A sustained loss points to mapping, content or signal problems.
- Staging: block it with authentication (not just robots.txt). Make sure the noindex and robots rules do not ship to production.

## 16. Screaming Frog quick configuration [C-SF]
- **Memory vs database storage:** use database mode on an SSD for large crawls. Allocate RAM: about 8 GB for <200k URLs; 16 GB+ for 1M+.
- **JavaScript rendering mode** with a rendered-vs-raw comparison.
- **Crawl Analysis** for Link Score, near-duplicates (minhash similarity threshold, default 90%), orphan detection (with GA/GSC/sitemap integration).
- APIs: PSI/CrUX (CWV incl. INP), GSC, GA4, link metrics.
- Custom extraction (XPath/CSS/regex) and custom JavaScript snippets, including AI integrations for embeddings and classification.
- Command line and scheduling for automated audits.
