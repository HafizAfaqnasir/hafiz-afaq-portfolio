# Programmatic SEO (without scaled content abuse)

Sources: G-SPAM (scaled content abuse, doorways, scraping), G-GENAI (don't make pages per fan-out query), G-HELP, G-CRAWL (crawl budget, sitemaps), G-UPD.

## 1. The line
Google targets "many pages generated for the primary purpose of manipulating search rankings and not helping users ... no matter how it's created" [G-SPAM]. A programmatic page is legitimate when **each page is the best answer to a real query because of its unique data**:
- Legitimate: real-estate listings by area with live inventory and stats; flight routes with real schedules and prices; exchange-rate pairs; job listings; product comparisons from real specs; local service directories with verified providers; template galleries; integration pages (App A + App B) with real documentation.
- Abuse: city × service pages with swapped names; AI-written variants without new information; scraped or "spun" data; empty combinations; pages for every keyword variant.

## 2. Validation before building
1. **Demand:** does each page pattern map to a query class with real demand (GSC, keyword tools, Trends)? Validate a *sample* of instances, not only the head terms.
2. **Data:** do you own or license unique, accurate, frequently updated data for each instance? What is the **minimum data threshold** for a page to exist (e.g., at least 5 listings, at least 3 data fields beyond the name)?
3. **Uniqueness test:** if you removed the entity name, would two pages be distinguishable? If not, don't publish both.
4. **Value test:** would a user who landed here from search be satisfied (Needs Met ≥ Moderately)? Would you build this page if search engines didn't exist [G-HELP]?
5. **SERP test:** what currently ranks? If aggregators with richer data win, can you beat them?

## 3. Template design
- Unique data modules (tables, charts, maps, prices, availability, reviews, FAQs from real questions); contextual copy generated from data with human-reviewed templates; editorial overlays for top pages.
- Conditional sections that render only when data exists (no "No data available" filler).
- Internal linking: hub pages by dimension (by city, by category), related-entity links, breadcrumbs; avoid orphan pages.
- Structured data that matches the data.
- Titles and H1s built from the entity *and* the value proposition, deduplicated.

## 4. Indexation control
- **Publishing gates:** `index` only if the quality threshold is met; otherwise `noindex` (and consider not generating the page at all).
- Roll out in **cohorts** (e.g., 500 pages), monitor indexing rate, impressions and engagement for 4–8 weeks, then expand. Low indexing rates are a quality signal. Fix before scaling.
- Segment sitemaps per template and cohort and monitor them in GSC.
- Prune: pages with no impressions after an agreed period and no user value → improve, merge, or remove.

## 5. QA automation
- Duplicate/near-duplicate detection (minhash/embeddings; Screaming Frog near-duplicates [C-SF]).
- Empty or thin field checks; data freshness checks; broken-entity checks; title/H1 uniqueness; schema validation; CWV for templates.
- Human review sample per cohort (e.g., 2–5% random + all top-traffic pages).

## 6. AI in programmatic pipelines
Allowed for drafting from structured data **with** fact constraints, human-reviewed templates and sampling QA [G-AICONT]. Never let a model invent facts about entities (prices, addresses, specs).
