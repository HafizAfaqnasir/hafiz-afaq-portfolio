# Workflow: Ecommerce SEO (incl. large-catalog indexation problems)

1. **Template and URL inventory:** home, category, subcategory, facet, product, variant, search, pagination, brand, blog, CMS pages. Record counts per template (crawl + sitemaps + GSC).
2. **Indexation diagnosis by template:**
   - GSC Page indexing filtered by sitemap segment; crawl status codes and canonicals.
   - Logs: is crawl budget wasted on facets, sorts or parameters?
   - Compare intended-indexable vs actually-indexed counts per template.
3. **Facet policy:** classify every facet/parameter (ecommerce-seo §2). Produce a rules table for the developers, covering URL, crawl, index, canonical and linking. *Requires approval*: mistakes here can deindex categories.
4. **Category optimization:**
   - Unique titles, H1s and helpful copy (buying guidance); filters UX.
   - Internal links to subcategories and top products; breadcrumbs.
5. **Product optimization:**
   - Unique content plan (prioritize the top-revenue SKUs first); variant strategy.
   - Product structured data with offers/shipping/returns; reviews; images.
   - OOS and discontinued rules.
6. **Feeds:** Google Merchant Center and Microsoft Merchant Center hygiene. Keep the feed, the page and the schema consistent.
7. **Pruning and consolidation:** zero-impression, zero-sales, thin SKUs. Improve them, merge, noindex, or remove with redirects where an equivalent exists.
8. **Internal linking:** popular-category modules, related products, guides that link to categories.
9. **Performance:** CWV for category and product templates (images, third-party scripts).
10. **Measure:** indexed products and categories vs intended; non-brand category clicks; organic revenue by template; Merchant listing clicks (GSC search appearance).

**Example: UK store, thousands of product URLs, indexation problems.** The most common root causes are:
- Facet and parameter explosion.
- Duplicate variant URLs.
- Manufacturer descriptions.
- Weak internal links to deep products.
- Inaccurate sitemaps.

Fix in that order, and verify per template via sitemap segments.
