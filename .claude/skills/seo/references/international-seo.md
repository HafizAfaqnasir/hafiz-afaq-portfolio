# International SEO

Sources: C-GAINT (GA Agency white paper), G-CRAWL/G-CANON (hreflang and international docs), BCP47, SC-SHARE, search-engines-and-ai-platforms.md.

## 1. Strategy before structure
1. **Market selection:** demand (local-language research), competition, margins, logistics, legal entity, payment and fulfilment, local support capacity. Use existing GSC/GA4 country data as a demand signal.
2. **Targeting type:**
   - Language-only (e.g., Spanish for all markets).
   - Country-only (e.g., en-GB vs en-US for pricing and legal differences).
   - Language + country (e.g., ar-AE, en-AE).
3. **Dominant engine per market:** Google in most of them; Yandex in Russia; Baidu in China; Naver as a major factor in Korea. This changes everything from technical stack to content platforms.
4. **Localization budget:** native writers or translators plus local SEO review. Machine translation without review risks quality and scaled-content problems [G-SPAM].

## 2. URL structure

| Option | Example | Pros | Cons |
|---|---|---|---|
| ccTLD | example.pk, example.ae | Strongest local signal; local trust | Costly; authority split; each must be built up; some ccTLDs have registration rules |
| Subfolder (gTLD) | example.com/en-gb/ | Consolidated authority; easiest to manage | Weaker local trust signal; one server location |
| Subdomain | uk.example.com | Can host separately | Often treated more separately; more overhead |
| Parameters | ?lang=fr | — | **Not recommended** |

Common default: **subfolders on a gTLD** unless strong local-trust or legal reasons favor ccTLDs (`[Practitioner]`; GA Agency also frames ccTLD vs gTLD as the key choice). Google's Search Console international targeting report was retired (2022). Geotargeting comes from ccTLDs, hreflang, content and links.

## 3. hreflang (Google, Yandex; Bing treats it as a weak signal and prefers `content-language`) [verify per engine]
- Values:
  - Language in ISO 639-1 (`en`, `ur`, `ar`), optionally with region in ISO 3166-1 alpha-2 (`en-GB`, `ar-SA`).
  - `x-default` for the fallback/selector page.
  - **Common errors:** `en-UK` (wrong; use `en-GB`), `pk` as a language (wrong; `ur-PK` or `en-PK`), `ar-EG` vs `arz` confusion.
- **Requirements:**
  - Every page lists **itself and all alternates**.
  - Annotations are **reciprocal** (return links). Missing return tags cause annotations to be ignored.
  - URLs are absolute, canonical, 200, indexable.
  - Each page in a cluster is **self-canonical**. Never canonicalize across languages.
- **Implementation:** HTML `<link rel="alternate" hreflang>`, HTTP headers (for non-HTML), or XML sitemap `xhtml:link`. Pick one primary method and keep it consistent. Sitemaps scale best for large sites.
- hreflang is a signal for *which* version to show. It does not consolidate ranking or fix duplicate content on its own.
- Validate with `scripts/hreflang_validator.py`.

## 4. Redirects and locale detection
- Do not force-redirect by IP or Accept-Language. Googlebot crawls mostly from the US and may never see other versions. Show a banner or selector instead, and let users and bots reach every version.
- Avoid cookie-only locale switching with the same URL. Each locale needs its own crawlable URL.

## 5. Localization (beyond translation) [C-GAINT]
- Native keyword research per market (see keyword-intelligence.md §8).
- Currency, units, date formats, phone formats, local addresses, legal pages, local payment methods (COD, JazzCash/Easypaisa in Pakistan; Mada/STC Pay in KSA; iDEAL in NL), shipping and returns.
- Cultural adaptation: imagery, examples, holidays (Eid, Ramadan seasonality in Muslim-majority markets; Diwali in India; Singles' Day in China), tone, formality, colors.
- **RTL languages** (Arabic, Urdu, Hebrew, Persian): `dir="rtl"`, mirrored layouts, fonts that support the script (Nastaliq for Urdu), and testing on mobile.
- Local trust: local address or phone, local reviews, local press, local certifications.

## 6. International technical checklist
- Each locale is crawlable, linked from a language selector (real `<a>` links), and included in sitemaps.
- Hosting and CDN latency for each market; China needs special handling (ICP licence, mainland CDN).
- Content parity, or intentional differences, per locale. Avoid thin "translated template" locales.
- Separate GSC properties per subfolder/ccTLD for reporting.
- Local structured data (prices in local currency, `inLanguage`, `areaServed`).

## 7. Regional SERP and competitor analysis
- Check SERPs **from the market**. Use a VPN or a licensed SERP API with location parameters, never scraping Google [G-SPAM]. Results differ in features (EEA DMA units [G-REG]), marketplaces, and local competitors who never appear in your home market.

## 8. Governance at scale (10+ countries)
- A central team owns architecture, templates, hreflang and standards. Local teams own keyword research, content and links.
- A shared glossary and translation memory; QA checklists per release; a hreflang monitoring job; country-level KPI dashboards.
