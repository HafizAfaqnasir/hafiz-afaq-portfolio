# Website Quality Audit (WQA): {Site} · {Date}

Adapted from the Stewart & Krevitt WQA [BK-BLUEPRINT] and modernized for current Google guidance (see `references/practitioner-frameworks.md` §2.4).

**Data sources:** crawl (tool/date) · GSC (16 months) · GA4 (organic) · backlinks (tool) · sitemaps

Generate suggested tags with: `python3 scripts/wqa_tagger.py pages.csv`. **A human must review every tag.** Deletions, redirects, noindex and crawl blocks require approval.

| URL | Page type | Status | Indexable | Canonical | In sitemap | Clicks (12 mo) | Impr. | Main query | Pos. | Ref. domains | Conversions | Word count | Suggested action | Reason | Final action | Owner | Ticket |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|

**Action tags:**
- Leave as is
- Update on-page
- Target with links
- 301 redirect
- Canonicalize
- Block crawl (sections only)
- Noindex (keep crawlable)
- Delete 404/410
- Update content (goes to the content audit)
- Fix technical

## Outputs
1. **Clean-up list:** redirects, canonicals, noindex, crawl blocks. Goes to the Action Tracker (developer tickets).
2. **Target pages:** "update on-page" plus "target with links" pages ranking about 6–20. Feeds keyword research and on-page work.
3. **Content audit list:** blog and guide pages tagged "update content". Find overlap, merge, rewrite.
4. **Summary:** counts by tag and page type; expected effect (directional); risks.

## Action Tracker (developer log)
| Date | URL / pattern | Change requested | Reason | Approval | Status | Verified (how/when) |
|---|---|---|---|---|---|---|
