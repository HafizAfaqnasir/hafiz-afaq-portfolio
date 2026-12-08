# Workflow: Technical Audit (incl. JavaScript frameworks)

## Inputs
Crawl (raw and rendered), GSC (Page indexing, Crawl stats, URL Inspection, CWV), server logs if available, a list of templates, and the framework/hosting stack.

## Steps
1. **Template inventory.** List the URL patterns and their purpose, and whether each should be indexable. This becomes the control table for everything else.
2. **Crawlability.**
   - robots.txt review (test the key URLs against it with `scripts/robots_sitemap_check.py`).
   - Blocked JS/CSS.
   - WAF/CDN bot rules: does Googlebot, Bingbot or OAI-SearchBot get 403/429 responses or challenges?
   - Status codes by template; redirect chains (>1 hop) and loops; 5xx rate in Crawl stats.
3. **Indexability.**
   - noindex where it isn't intended.
   - Canonicals: self-referencing, absolute, pointing to 200 URLs, consistent with sitemaps and internal links.
   - GSC index status per template.
   - Soft 404s.
   - Parameters and facets.
4. **Rendering** (mandatory for React, Vue, Angular, Next.js, Nuxt, SvelteKit, Gatsby).
   - Compare the raw HTML response with the rendered DOM for: main content, internal `<a href>` links, `<title>`, meta robots, canonical, hreflang, structured data.
   - URL Inspection › Test live URL › View tested page (HTML + screenshot + JS console messages).
   - **Next.js checklist:**
     - App Router `metadata`/`generateMetadata` produce the right title, canonical (`alternates.canonical`), robots and hreflang (`alternates.languages`).
     - SSR/SSG/ISR is used for indexable routes; avoid `use client`-only data fetching for primary content.
     - `notFound()` returns a real 404; `redirect()`/`permanentRedirect()` produce correct codes.
     - Real `<Link>` anchors are used.
     - `next/image` does not lazy-load the LCP image (`priority`).
     - Vercel preview deployments are not indexable (`x-robots-tag: noindex` on previews; check custom domains).
     - Middleware does no geo-redirects for bots.
     - The sitemap is generated with accurate `lastmod`.
   - Soft 404s from client-side "not found" states returning 200.
   - Hash routing (`#/`) must be replaced with the History API.
5. **Architecture.** Click depth, orphan URLs (crawl vs sitemap vs GSC vs logs), internal Link Score, pagination, faceted navigation.
6. **Performance.** CWV field data by template (GSC CWV report / CrUX). Diagnose LCP, INP and CLS with Lighthouse/DevTools on a representative URL per template.
7. **Mobile parity.** Content, links and structured data are equal on the mobile and desktop renders.
8. **Logs** (if available). Bot crawl share by template, waste, freshness of crawling on key pages, AI bots.
9. **International / structured data / security** quick checks.

## Output
Issue register with developer-ready tickets:

```
Title: [Template] <problem>
Evidence: <URL examples, screenshots, GSC report>
Impact: <what breaks for users/search; affected URL count>
Fix: <specific change>
Acceptance criteria: <testable conditions>
Verification: <how SEO will confirm; e.g., URL Inspection live test, recrawl, GSC validation>
Approval required: yes/no
```
