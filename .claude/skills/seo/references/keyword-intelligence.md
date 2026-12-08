# Keyword Intelligence

Sources: BK-AOS3 (keyword research process), BK-DUM (keyword strategy, PPC lessons, competitive positioning), G-SQEG (intent), G-GENAI (fan-out, no need to chase every variant), BK-TAYA, R-IIR.

## 1. Principles
- Keywords are proxies for **problems and tasks**. Map them to business value, not volume alone.
- Volume numbers are estimates. Tools disagree, and GSC impressions are ground truth only for queries where you already appear. **Never invent volumes.**
- Modern engines match meaning: RankBrain, neural matching, BERT, fan-out [G-RANK, G-GENAI]. One strong page can satisfy a cluster of variants. Do not create a page per variant; doing so risks doorway or scaled-content problems.
- Business-first prioritization (product-led SEO premise, [BK-PLSEO public premise; `[Practitioner]`]): target what the product or service can actually satisfy and monetize, and size the opportunity by total addressable demand, not individual keywords.

## 2. Discovery process (adapted from BK-AOS3)
1. **Seeds:** products, services, categories, problems, use cases, brand terms, competitor names, industry jargon *and* customer language (sales calls, support tickets, reviews, forums, Reddit/Quora, WhatsApp/FB groups in markets like Pakistan).
2. **Expand:** synonyms, modifiers (best, cheap, near me, price, vs, for [audience], in [city], 2026), questions (who/what/how/why/can/does), local language and transliteration (e.g., "solar panel price in Pakistan" + "solar panel ki qeemat"), misspellings.
3. **Sources:**
   - GSC queries (16 months).
   - Bing WMT keyword research.
   - Google Ads Keyword Planner (ranges unless the account spends).
   - Google Trends (relative interest; excellent for seasonality and region comparisons).
   - Autocomplete, People Also Ask, related searches.
   - Third-party tools (Semrush, Ahrefs, Moz, etc.).
   - Competitor rankings.
   - Internal site search; paid search query reports (the best intent data you will have) [BK-DUM].
   - AI-assistant prompt research (ask the assistants; observe fan-out style sub-questions).
4. **Clean:** dedupe, normalize, remove irrelevant terms, tag by language and market.

### 2a. Pattern and funnel lenses (from practitioner books; see practitioner-frameworks.md)
- **Keyword patterns** [BK-SEOWB]:
  - Core term + synonyms + helper words (price, near me, best, quote, free, online, in [city]).
  - Plain language often outranks jargon in volume ("knee doctor" vs "orthopedic surgeon"). Check per language and market.
- **Volume vs value** [BK-SEOWB]: educational (early-stage, high volume) vs transactional (late-stage, high value). Lead-gen sites start with transactional terms.
- **Keyword funnel** [BK-LI5]: awareness, research, consideration, decision, each mapped to page types (home and category, guides, comparisons and reviews, product and service pages).
- **Striking-distance targets** [BK-BLUEPRINT]: existing pages at positions about 6–20 are the fastest wins.

## 3. Intent classification
Use a two-axis label.

**Task:**
- Know (incl. Know Simple).
- Do / transactional.
- Website / navigational.
- Visit-in-person / local.
- Commercial investigation: "best", "vs", "review".

These follow the G-SQEG categories plus a commercial-investigation label.

**Funnel stage:** problem-aware → solution-aware → product-aware → purchase → post-purchase.

**Validate intent on the live SERP**, in the target country, language and device. The SERP shows which result types Google thinks satisfy the query:
- Guides, category pages, product pages, local pack, video, forums, tools, news.
- AI Overview present? Marketplaces or aggregators dominating (and EEA units [G-REG])?

**Mixed-intent SERPs:** decide which intent your page serves, or build a page that serves the dominant and secondary intents in a sensible order.

## 4. Clustering
- **SERP-overlap clustering** (most reliable for "can one page rank for both?"): two keywords belong together if their top-10 results share ≥ N URLs. N is usually 3–4 of 10. Needs SERP data from a licensed tool or API. Don't scrape Google [G-SPAM machine-generated traffic].
- **Semantic clustering** (cheap first pass): embeddings or lexical similarity. `scripts/keyword_clusterer.py` does lexical + optional SERP-overlap clustering.
- Output: cluster → primary keyword → secondary terms → intent → recommended page type → existing URL (if any) → priority.

## 5. Keyword mapping and cannibalization
- **One primary cluster per URL; one URL per cluster.** Record it in `templates/keyword-mapping-template.md`.
- **Cannibalization:** multiple URLs ranking alternately or splitting impressions for the same intent.
  - Detect it in GSC: query → multiple pages with meaningful impressions, with positions flipping over time.
  - Fix by consolidating (merge plus a 301), differentiating intent, re-targeting internal links and anchors, or canonicalizing when appropriate.
  - Not every multi-URL ranking is a problem. Two results from one site can both be useful (site diversity allows up to ~2) [G-RANK].

## 6. Topical maps and architecture
- **Pillar/hub** (broad topic) → **clusters** (subtopics) → **supporting pages** (questions, comparisons, use cases), with deliberate internal links both ways.
- Build from entity relationships: the core entity, its attributes, related entities, tasks and problems (see semantic-entity-and-ir.md).
- Cover a topic **because users need it** and you can add value, not to "complete" coverage for its own sake.

## 7. Prioritization
For each cluster:

score = business value (1–5) × intent fit (1–5) × ability to win (1–5; SERP competition, your authority, content gap) ÷ effort (1–5)

Factor in time-to-impact and seasonality. This is an internal model; label it as one.

**Opportunity sizing** `[Hypothesis]`: demand (range) × expected CTR at the target position (use your own GSC CTR curve where possible, not industry averages) × conversion rate × value. Present it as scenarios (conservative, base, optimistic) and state that AI features and SERP features reduce CTR.

## 8. International keyword research
- Research **natively** in each market. Never translate a keyword list.
- The same product can have different names (e.g., "mobile" vs "cell phone"; "flat" vs "apartment"; Arabic dialect differences; Urdu vs English vs Roman Urdu).
- Check local engine share and local SERP composition per country.
- Currency, units, local brands, local regulation terms (e.g., "DRAP registered" in Pakistan, "SFDA" in Saudi Arabia).

## 9. Competitor keyword gaps
Gap types:
- **Missing:** competitors rank, you don't.
- **Weak:** you rank on page 2+.
- **Untapped:** no strong result exists. Often found in questions, problems and comparisons (BK-TAYA "Big 5").
- **Strong:** defend these.

Use real competitors **in the SERP**, which may be marketplaces, publishers or forums rather than business rivals.

## 10. Conversion-oriented research
- Prioritize bottom-funnel terms first for new sites with low authority but clear commercial intent: services + city, product + price, "X vs Y", "X alternatives", "best X for Y", problem → solution queries.
- **They Ask, You Answer "Big 5"** [BK-TAYA]: cost and price, problems, versus/comparisons, reviews, best-of lists. These are question classes buyers actually ask, and they often convert disproportionately (`[Practitioner]`).
