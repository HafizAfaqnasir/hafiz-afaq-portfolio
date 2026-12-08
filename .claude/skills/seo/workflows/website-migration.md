# Workflow: Website Migration (domain, CMS, URL, HTTPS, redesign, framework)

**Every step that touches production requires approval.** Based on G-REDIR (site moves) and BK-AOS3 (migration planning).

## Phase 1: Plan (4–12 weeks before)
1. Define the migration type(s) and risk level. Avoid combining a domain change, a URL change and a redesign at once if you can.
2. **Benchmark:** 16-month GSC export, GA4 landing-page performance, top pages by clicks, revenue and links, a full crawl of the old site, rankings for priority queries, CWV, indexed counts.
3. **URL inventory:** crawl + sitemaps + GSC pages + GA4 landing pages + backlink targets + logs. Many valuable URLs aren't in the crawl.
4. **URL map:** old → new, 1:1 to the closest equivalent. Flag removed pages: decide between redirecting to the closest relevant page or returning 404/410. Never mass-redirect to the homepage.
5. **Spec:**
   - 301/308 rules (pattern + exceptions); single hop; HTTP→HTTPS and www rules combined.
   - Canonicals, hreflang, sitemaps, robots and structured data updated.
   - Internal links point to the final URLs.
   - Analytics and tag continuity.

## Phase 2: Staging QA
- Staging is protected by authentication.
- Crawl staging: status codes, titles, canonicals, meta robots, hreflang, schema, internal links, rendering parity, CWV.
- Test the redirect map with a script: every old URL → expected new URL with a single 301/308 and a final 200.
- Check that the production robots.txt and meta robots are prepared (no staging `noindex`/`Disallow: /` carried over).

## Phase 3: Launch day
- Deploy at low-traffic time with the team available.
- Redirects live; robots.txt correct; new sitemaps submitted; old sitemaps kept temporarily so redirects get crawled.
- Domain move: use the GSC **Change of Address** tool; verify both properties.
- URL Inspection on key URLs. Spot-check redirects. Analytics working.

## Phase 4: Monitor (8–12 weeks)
- Daily for the first two weeks:
  - Crawl errors, 404s from logs and GSC.
  - Redirect hits; indexing of the new URLs.
  - Clicks and impressions vs the benchmark; rankings for priority queries; conversions.
- Fix missed redirects fast (the 404 report plus logs).
- Keep redirects for at least 1 year (ideally permanently). Update the most important external backlinks where possible.
- A temporary fluctuation is normal. A sustained loss beyond 4–8 weeks needs diagnosis: mapping gaps, content changes, internal links, rendering.

## Deliverables
Migration plan; URL map (CSV); redirect test results; launch checklist; monitoring dashboard; post-migration report.
