# Ecommerce SEO

Sources: G-CRAWL (faceted navigation, crawl budget), G-CANON, G-SD (Product and merchant listings), G-SPAM (thin affiliation, scaled content), G-GENAI (Merchant Center in AI responses), MS-AEO (feeds, live data), G-REDIR (pausing sites, out-of-stock FAQ), G-IMG.

## 1. Architecture
- Home → category → subcategory → product, plus filter landing pages *only* for facet combinations with real search demand (e.g., "men's running shoes size 11" may justify a page; "blue + size 11 + under $50 + sort=price" does not).
- Breadcrumbs (BreadcrumbList schema), clean category URLs, and products linked from categories with crawlable pagination.
- Category pages are often the main commercial ranking pages. Give them unique, helpful copy (buying guidance, not keyword filler), good filtering UX and internal links.

## 2. Faceted navigation and indexation control [G-CRAWL]
Decide each facet type's role:
- **Indexable SEO facets:** demand exists and the inventory is sufficient. They get self-canonical, linked, static-looking URLs, unique titles, H1s and content.
- **Crawlable, not indexable:** rarely worth the crawl. Prefer one of the next two options.
- **Not crawlable:** low-value combinations, sorts, view modes and session parameters. Block them in robots.txt (they can still be indexed URL-only if linked), keep them out of links (fragments `#`, or use `<button>`/forms), and return 404 for empty combinations.

Further rules:
- Keep parameter order consistent; don't let duplicate orderings exist.
- Never `noindex` + robots-block the same URL (the noindex can't be seen).
- Monitor with logs and GSC indexing segmented by template.

## 3. Product pages
- Unique descriptions. Manufacturer copy duplicated across retailers adds no value (thin-affiliation logic [G-SPAM] applies to affiliates; for retailers it's a competitive weakness).
- Add: original photos and video, specs tables, sizing and fit info, real reviews and Q&A, shipping and returns, availability, comparisons, use cases.
- **Variants:** one canonical product URL with selectable variants, or separate URLs per variant when users search for them (e.g., color-specific). Use `ProductGroup` + `hasVariant`/`variesBy` structured data (Google supports product variant markup; verify current docs).
- **Structured data:** `Product` with `offers` (price, priceCurrency, availability, priceValidUntil where relevant), `aggregateRating`/`review` (only genuine, on-page reviews), `shippingDetails`, `hasMerchantReturnPolicy`, `gtin`/`mpn`/`brand`. Merchant listing eligibility needs the price and shipping or return details. Keep the markup matching visible data.
- **Out of stock:**
  - Temporarily: keep the page 200, mark availability `OutOfStock`, offer alternatives.
  - Permanently discontinued: 301 to the closest replacement or parent category if a truly relevant one exists, else 404/410.
  - Don't use the Removals tool for out-of-stock [G-REDIR FAQ].

## 4. Merchant Center and feeds
- Free listings in Shopping tab and Search surfaces, plus product data in AI responses [G-GENAI].
- Keep feed ↔ page ↔ structured data consistent (price, availability, GTIN).
- Microsoft Merchant Center feeds Bing and Copilot shopping [MS-AEO].
- **Agentic commerce:** live site data must support AI-led flows (accurate stock, clear checkout) [MS-AEO]. Watch UCP and Business Agent developments [G-GENAI].

## 5. Image search
Descriptive filenames and alt text, multiple angles, high resolution with `max-image-preview:large`, image sitemaps for JS-loaded galleries, and fast CDNs.

## 6. Reviews
Genuine reviews only. Display them on-page. Mark them up only where policy allows (self-serving reviews on LocalBusiness/Organization aren't eligible for review snippets; verify current rules). Product reviews written as editorial content are subject to the reviews system [G-RANK].

## 7. Common large-catalog indexation problems (and fixes)
| Symptom | Likely cause | Fix |
|---|---|---|
| Millions of "Discovered – not indexed" | Facet/parameter explosion; weak internal links; low perceived value | Restrict facets; strengthen category linking; prune thin SKUs; accurate sitemaps |
| "Crawled – not indexed" products | Duplicate/thin descriptions; near-duplicate variants | Unique content; consolidate variants |
| Wrong canonical chosen | Variant URLs, tracking params, inconsistent signals | Consistent canonical + internal links + sitemaps |
| Soft 404 on empty categories | 200 with "no products" | 404 or noindex empty pages; avoid generating them |
| Old products 404 en masse | Discontinuation | Redirect where equivalent; keep evergreen pages |
| Pagination pages indexed with thin content | Normal | Self-canonical; fine to be indexed; ensure products are reachable |

## 8. Marketplaces
Daraz, Amazon, Noon, eBay, Etsy and similar are both **SERP competitors** and channels. Consider marketplace SEO (listing titles, attributes) as part of the strategy where these platforms own the SERP.
