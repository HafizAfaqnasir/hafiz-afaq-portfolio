# Content Engineering and On-Page SEO

Sources: G-HELP, G-GENAI, G-AICONT, G-SSG, G-SQEG, G-SD, G-IMG, BK-TAYA, BK-AOS3, BK-DUM.

## 1. On-page elements

| Element | Guidance | Evidence |
|---|---|---|
| `<title>` | Unique, descriptive, front-load the main topic, include the brand where useful, avoid boilerplate and stuffing. No fixed character rule: aim to fit about 50–60 characters on desktop, but Google truncates by pixels and may rewrite. | [Official] title link docs; length is [Practitioner] |
| Meta description | Not a ranking factor. Influences CTR when used. Unique summary of the page. | [Official] |
| H1 and headings | One clear main heading that matches the title intent. Use a logical H2/H3 outline for readers. There is no "one H1" rule from Google. | [Official]/[Practitioner] |
| URL | Short, readable, words separated by hyphens, stable, lowercase. Avoid changing URLs without reason. | [Official] G-SSG |
| Internal links | Descriptive anchors. Link from relevant, authoritative pages. Use breadcrumbs. | [Official] |
| Images | Use `<img>` with `alt` (describe the image for accessibility; keywords only where natural), descriptive filenames, responsive `srcset`, modern formats, placed near relevant text, image sitemap where useful. | [Official] G-IMG |
| Structured data | JSON-LD preferred. Must match visible content. Choose types that are eligible for rich results and also describe entities (Organization, Person, Product, LocalBusiness, Article, BreadcrumbList). | [Official] G-SD |
| Main content (MC) | Satisfies the intent fast. Answer first, then depth. Shows experience and evidence. | G-SQEG |
| Meta keywords | Ignored by Google. | [Official] |

## 2. People-first content: a working definition
Content earns its place if it does at least one of these:
- Gives **original information**: research, data, testing, reporting, analysis.
- Shows **first-hand experience**: used the product, visited the place, did the procedure.
- Adds **expert insight** beyond common knowledge. This is "non-commodity content" [G-GENAI].
- Is **substantially more complete or useful** than existing results for the user's task.
- Has a **clear purpose and a satisfied reader**. Ask: "would visitors be satisfied after reading?"

**Information gain** `[Practitioner/Research concept]`: new facts, perspectives or data that other ranking documents lack. Google has a patent on information-gain scoring, but a patent does **not** confirm the concept is deployed. Use information gain as an editorial goal, not a ranking claim.

## 3. E-E-A-T implementation (trust signals readers can verify)
- **Author:** bylines, author pages with credentials and experience, links to profiles, consistent identity (Person schema optional).
- **Organization:** About page; contact details; physical address where relevant; editorial policy; corrections policy; reviews and testing methodology; ownership and funding disclosure; customer service information [G-SQEG 2.5.3].
- **Evidence:** citations to primary sources; original photos and data; dates (published/updated, honest); expert review for YMYL ("medically reviewed by…" only if true).
- **Reputation:** what others say (reviews, press, awards, forums). Raters research this off-site [G-SQEG 3.3].

## 4. AI-assisted content (allowed, with conditions) [G-AICONT, G-SPAM]
- Google rewards quality regardless of how content was produced. Automation **primarily to manipulate rankings** is spam.
- Required process:
  - Human strategy and expertise.
  - Fact-checking every claim.
  - An original contribution added.
  - Editing for voice and accuracy.
  - Disclosure where readers would expect it.
  - Accurate metadata. AI-generated images in Merchant listings must follow labeling rules (verify current Merchant Center policy).
- Never publish AI output at scale without review. Never generate "location pages" or "keyword pages" with only swapped variables.

## 5. Content strategy frameworks
- **They Ask, You Answer** [BK-TAYA]:
  - Answer the questions buyers actually ask, honestly, especially the "Big 5": cost/price, problems, versus, reviews, best-of.
  - Includes topics companies avoid, such as pricing ranges and competitor comparisons.
  - Make it an in-house culture: sales and subject-matter experts feed topics, plus "assignment selling", where content is used in the sales process.
  - Works especially well for B2B and services.
- **Hub-and-spoke topical architecture** (see keyword-intelligence.md §6).
- **Product-led content** (`[Practitioner]`, Eli Schwartz public premise): content and pages that *are* the product experience, such as tools, calculators, templates, data pages and comparison engines.
- **Content for each funnel stage**, mapped to conversion paths and CTAs.

## 6. Content briefs
Use `templates/content-brief-template.md`. A brief must include:
- Target intent and reader.
- The SERP reality (formats that win).
- Primary and secondary topics (not a keyword-density list).
- Questions to answer.
- Unique angle and information gain (what *we* know that others don't).
- Required evidence and experts.
- Outline.
- Internal links in and out.
- Media.
- Schema.
- CTA.
- Success metric.
- Review requirements (YMYL).

## 7. Content lifecycle: audit, refresh, consolidate, prune
1. **Inventory:** URL, template, topic, traffic (GSC clicks/impressions, 16 months), conversions, links, last updated, word count (diagnostic only), indexability.
2. **Classify:**
   - **Keep.**
   - **Refresh:** decaying, still relevant.
   - **Consolidate:** overlapping or cannibalizing → merge + 301.
   - **Improve:** right topic, weak page.
   - **Noindex:** useful to users, not search-worthy, such as thin tag pages.
   - **Remove (404/410):** no value, no traffic, no links.
3. **Content decay analysis:** compare trailing periods (e.g., last 3 months vs the same 3 months last year, and vs the prior 3 months). Flag pages with sustained click loss. Separate the causes:
   - Ranking loss.
   - CTR loss (SERP feature or AI Overview added).
   - Demand loss (Trends).
   - `scripts/gsc_compare.py` automates this.
4. **Refresh honestly:** update facts, add new information, re-test. Change the date **only** with substantive changes [G-HELP].
5. Google's position: deleting is a last resort. Prefer improving. If whole sections were made for search engines, removing them can help the rest of the site [G-UPD].

## 8. Editorial governance
- Style guide; source standards; a fact-check checklist; expert reviewer roster (YMYL); update SLAs for time-sensitive pages; AI-use policy; plagiarism and duplication checks; an accessibility checklist.
- RACI for publishing: who writes, reviews, approves and publishes.

## 9. UX elements that affect SEO outcomes
- Fast, stable pages (CWV).
- No intrusive interstitials.
- Ads that don't overwhelm the MC [G-SQEG Distracting Ads].
- Clear navigation.
- Readable typography; accessible design (WCAG).
- Visible trust signals.
- Logical next steps.
