# SEO Scenario Tests

These are dry runs of the skill against the 10 scenarios in the brief (2026-11-05). Each one records: the workflow selected, what information is needed, what evidence is missing, which references apply, the shape of the deliverable, a policy check, limitations, and anything that had to be fixed in the skill. No live client data was used, so every output is a framework plus a method. No numbers were invented.

---

## Test 1: Small local business in Karachi wants more Google organic leads
- **Workflow:** `workflows/local-seo.md`, then `workflows/keyword-research.md` (new-site variant if the site is thin).
- **Info needed:**
  - Business type (storefront or service-area)
  - Services and margins
  - Areas genuinely served
  - GBP status
  - Lead channels (calls, WhatsApp, forms)
  - Website/CMS
  - Competitors in the local pack
- **Missing evidence:** GSC and GBP data, real review counts, local rankings (a geo-grid tool is needed). Without them: no rank or volume claims.
- **References:** local-seo, keyword-intelligence §8 (English / Urdu / Roman Urdu), content-and-on-page (TAYA price pages), analytics §7 (WhatsApp CTAs).
- **Deliverable outline:**
  1. Fix GBP: real name with no stuffing, primary category, services, photos, hours, UTM link.
  2. A compliant review program over WhatsApp/SMS.
  3. Service pages, plus area pages only where the business genuinely serves and has unique content.
  4. LocalBusiness schema.
  5. NAP consistency across Bing Places, Apple and relevant Pakistani directories.
  6. Price-transparency content ("cost of X in Karachi").
  7. Track calls and WhatsApp clicks as GA4 key events.
  8. Measure leads in the CRM.
- **Policy check:** no keyword-stuffed GBP name, no fake or incentivized reviews, no doorway area pages. Pass.
- **Limitations:** local-pack results vary by block. Directory quality in Pakistan must be checked per listing.
- **Fix to skill:** none needed. The Karachi example already exists in the local workflow.

## Test 2: US SaaS company needs an enterprise SEO strategy
- **Workflow:** discovery (SKILL §3), then `complete-seo-audit`, `keyword-research`, `competitor-analysis`, and enterprise-seo §2–7 for the roadmap.
- **Info needed:** ICP and personas, ACV and sales cycle, product categories, competitor set, docs and app subdomains, dev capacity, CRM attribution.
- **Missing evidence:** pipeline from organic (needs CRM linkage), SERP data from licensed tools.
- **Deliverable:**
  1. Bottom-funnel program: category pages, alternatives/vs pages, integrations, use-case and industry pages.
  2. Product-led assets (templates, tools).
  3. Docs SEO.
  4. Original research for links and AI citations.
  5. Governance: SEO acceptance criteria in tickets, CI regression checks.
  6. Template-level split tests.
  7. KPIs: pipeline and sign-ups from organic, non-brand clicks, Gen-AI impressions, Bing AI citations.
- **Policy check:** comparison pages must be accurate and fair, with no false claims about competitors. Pass.
- **Limitations:** the forecast must be scenario-based and labeled as a hypothesis.
- **Fix to skill:** none.

## Test 3: UK ecommerce site with thousands of product URLs and indexation problems
- **Workflow:** `workflows/ecommerce-seo.md` and `workflows/technical-audit.md`.
- **Info needed:**
  - Platform (Shopify, Magento, custom)
  - Facet implementation
  - GSC Page indexing by sitemap segment
  - Logs
  - Variant handling
  - Feed status
- **Missing evidence:** logs (often unavailable) and intended-vs-indexed counts per template.
- **Deliverable:**
  1. Template inventory.
  2. Facet rules table (index, crawl, canonical, link) for each facet. Requires approval.
  3. Variant consolidation.
  4. Unique content for top-revenue SKUs.
  5. OOS/discontinued rules.
  6. Segmented sitemaps.
  7. Internal linking to deep products.
  8. Merchant Center consistency.
  9. Monitoring of indexed vs intended per template.
- **Policy check:** reviews must be genuine (UK DMCC Act 2024 fake-review rules). Pass.
- **Fix to skill:** added the UK DMCC Act reference to local-seo reviews (it applies to reviews generally).

## Test 4: Multinational needs international SEO across 10 countries
- **Workflow:** `workflows/international-seo.md`.
- **Info needed:** countries, languages, product/pricing/legal differences per market, current URL structure, CMS, dominant engine per market.
- **Missing evidence:** native keyword research per market, country-level engine share (StatCounter by country, checked at project time).
- **Deliverable:**
  1. Market prioritization matrix.
  2. Targeting and URL structure decision with trade-offs.
  3. hreflang spec (sitemap method, x-default, self-canonicals).
  4. No forced geo-redirects.
  5. Localization plan (native research, transcreation, RTL for Arabic and Urdu).
  6. Wave rollout.
  7. `hreflang_validator.py` in release QA.
  8. Central/local governance.
- **Policy check:** no machine-translated thin locales. Pass.
- **Limitations:** Baidu and Naver specifics are marked "verify". Yandex JS rendering is unverified.
- **Fix to skill:** the hreflang validator gained a cluster-completeness check during testing.

## Test 5: New website needs keyword research and topical architecture
- **Workflow:** `workflows/keyword-research.md` (new-website variant).
- **Info needed:** offers, audience, market and language, competitors, available tools.
- **Missing evidence:** the site has no GSC history, so priorities use tool data or labeled hypotheses.
- **Deliverable:**
  1. Seed universe and clusters (`keyword_clusterer.py`).
  2. Intent validation on SERPs.
  3. Topical map: pillars, clusters, supporting pages.
  4. A 10–30-page launch set (money pages, Big 5 question pages, one linkable asset).
  5. Re-plan from GSC data after 6–12 weeks.
- **Policy check:** no mass pages per variant. Pass.
- **Fix to skill:** the clusterer merged different intents in its first version. Fixed.

## Test 6: Organic traffic declined after a Google core update
- **Workflow:** `workflows/traffic-drop-diagnosis.md`.
- **Info needed:** GSC 16 months, update dates (Search Status Dashboard), release log, segments.
- **Missing evidence:** competitor improvements must be observed manually or with tools.
- **Deliverable:**
  1. Validate the drop.
  2. Wait for rollout completion plus one week.
  3. Compare equivalent weeks.
  4. Segment with `gsc_compare.py --brand`.
  5. Classify the drop (technical / quality / SERP-CTR / demand).
  6. Run the helpful-content self-assessment for the whole site and the most affected pages.
  7. Improve meaningfully. Avoid quick fixes. Delete only as a last resort.
  8. Set expectations: months, maybe the next core update, no guarantee.
- **Policy check:** aligned with Google's core update guidance. Pass.
- **Limitations:** a core-update drop may have no "fix" if competitors simply became better results.
- **Fix to skill:** none.

## Test 7: Next.js website with JavaScript rendering and indexing problems
- **Workflow:** `workflows/technical-audit.md` §4 (Next.js checklist).
- **Info needed:** router type (App or Pages), rendering mode per route, hosting (Vercel), URL Inspection results, raw-vs-rendered crawl.
- **Deliverable:**
  1. Move indexable routes to SSR/SSG/ISR.
  2. `generateMetadata` for title, canonical, robots and hreflang.
  3. `notFound()` returns a real 404.
  4. `<Link>` anchors.
  5. Do not lazy-load the LCP image.
  6. Noindex preview deployments.
  7. No bot geo-redirects in middleware.
  8. Accurate sitemap lastmod.
  9. Verify with URL Inspection and a rendered crawl.
  10. Write the work up as developer tickets with acceptance criteria.
- **Policy check:** dynamic rendering only as a workaround. Pass.
- **Limitations:** framework APIs change, so verify against the current Next.js docs.
- **Fix to skill:** none.

## Test 8: Publisher wants to understand AI Overviews and AI search visibility
- **Workflow:** `workflows/ai-search-audit.md` (publisher example).
- **Deliverable:**
  1. How the features work: grounding in core ranking, query fan-out, AI Overviews triggered only when additive.
  2. Eligibility: indexed and snippet-eligible, plus the Search generative AI control set to Include.
  3. Measurement: Generative AI performance report, Bing AI Performance, AI referral channel, prompt panel.
  4. Controls and trade-offs: the opt-out removes AI traffic and may affect Top Stories inside AI Overviews (verify). Google-Extended is for Gemini, not AI Overviews. The shared training token is planned for 2027.
  5. Strategy: non-commodity reporting, preferred sources, diversification.
  6. Myths to ignore for Google: llms.txt, chunking.
- **Policy check:** no promises of citations. Pass.
- **Limitations:** the generative AI report is impressions-focused. Click data in that report is reportedly expected later (unverified).
- **Fix to skill:** none.

## Test 9: Company wants a programmatic SEO system without low-value pages
- **Workflow:** `workflows/programmatic-seo.md`.
- **Deliverable:**
  1. Pattern discovery.
  2. Demand validation on samples.
  3. Data audit and minimum data threshold.
  4. Uniqueness and value tests.
  5. Conditional templates.
  6. Publishing gates.
  7. 200–500 page pilot cohort with 4–8 weeks of monitoring.
  8. Scale/iterate/stop rule.
  9. Automated QA plus human sampling.
  10. Red flags list.
- **Policy check:** explicitly guards against scaled content abuse and doorways. Pass.
- **Fix to skill:** none.

## Test 10: Agency wants a repeatable SEO audit and reporting workflow for multiple clients
- **Workflow:** `complete-seo-audit` (agency mode), `monthly-reporting` (agency standardization), automation-and-agents §4.
- **Deliverable:**
  1. Per-client config and export folders.
  2. A shared crawl config.
  3. A shared issue taxonomy with ICE-R scoring (`prioritize_issues.py`).
  4. A findings library.
  5. Monthly data pulls (GSC, GA4, Gen-AI report, Bing AI).
  6. A standard report template.
  7. A QA step for data leakage.
  8. A quarterly deep-dive.
- **Policy check:** read-only API access, human approval gates. Pass.
- **Fix to skill:** **added "Agency mode" to `complete-seo-audit.md`**. The gap was found in this test.

---

## Cross-test findings
- Every test produced a framework, not invented figures. That is correct behavior when no data is available.
- Bugs in five scripts and one workflow gap (agency mode) were found and fixed. See `skill-validation.md`.
- Recurring limitation: many current facts (platform features, laws, engine shares) must be re-verified at the time of the project. UPDATE_PROTOCOL.md covers this.

---

## v1.1 regression scenarios (2026-11-13)

### Test 11: Explain SEO to a Karachi shop owner with no technical background
- **Route:** practitioner-frameworks §1.2 (job-search analogy) and §3.1 (5 Cs), then workflows/local-seo.
- **Expected:** a simple analogy, then 5–7 prioritized actions. No dated tactics: no press-release links, no Google+, no town-name stuffing.
- **Result:** pass. The modernization notes block the dated tactics.

### Test 12: Agency wants quick wins on a 3,000-page site
- **Route:** complete-seo-audit §4b WQA, then `wqa_tagger.py`, then target pages (positions 6–20), then the content audit, then the measurement plan template.
- **Expected:** suggested tags reviewed by a human, approval flags on destructive actions, links earned rather than bought, and no reliance on DA.
- **Result:** pass.

### Test 13: Client claims "Lighthouse went from 62 to 91, so SEO improved"
- **Route:** technical-seo §9 (Lighthouse variability, field data first).
- **Expected:** explain run-to-run variance; ask for a median of 3–5 runs and CrUX/GSC field data; explain that the Lighthouse score is not a ranking score.
- **Result:** pass.
