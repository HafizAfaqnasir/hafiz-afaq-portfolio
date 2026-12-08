# Workflow: International SEO (multi-country rollout)

1. **Market prioritization matrix** per country:
   - Demand (local research).
   - Revenue potential, competition, operational readiness (shipping, support, legal entity, payments).
   - Dominant engine, language(s).
   - Score it and choose the waves.
2. **Targeting decision** per market: language-only, country-only, or language + country.
3. **URL structure decision** (international-seo §2). Document the trade-offs and get approval. This is hard to reverse.
4. **Technical spec for developers:**
   - URL pattern; hreflang method (sitemaps recommended at scale); x-default.
   - Self-canonicals; no forced geo-redirects (banner instead); language selector with crawlable links.
   - Localized structured data, currency and units.
   - CDN/hosting per region; separate GSC properties.
5. **Localization plan:**
   - Native keyword research per market.
   - Transcreation for key pages; translator + local SEO review.
   - Glossary and translation memory; cultural review; RTL support where needed.
6. **Content parity plan.** Which pages launch in each locale? Don't launch empty or thin locales.
7. **Local authority:** local PR, local directories and associations, local partners, local reviews.
8. **QA before launch:**
   - `scripts/hreflang_validator.py` on the sitemap/hreflang export.
   - Crawl each locale; check status codes, canonicals, hreflang, language attributes, currency.
   - Verify content is in the correct language (no fallback English).
9. **Launch in waves; monitor per country:**
   - GSC country filters; correct locale ranking in each market (wrong-locale ranking means hreflang or content problems).
   - Indexing per locale; conversions by locale.
10. **Governance:** central standards plus local owners, a release QA checklist, and a monthly hreflang validation job.

**Example: 10 countries** (US, UK, CA, AU, AE, SA, QA, PK, IN, MY).
- English variants: en-US, en-GB, en-CA, en-AU, en-AE, en-PK, en-IN, en-MY, plus ar-AE, ar-SA, ar-QA, and possibly ur-PK and ms-MY.
- Only create separate English variants where pricing, legal terms, products, spelling or content truly differ. Otherwise use one `en` version with x-default and keep the cluster smaller.
