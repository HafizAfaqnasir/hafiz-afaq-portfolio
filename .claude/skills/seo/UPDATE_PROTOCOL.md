# Update Protocol

SEO guidance goes stale quickly, especially for AI search. Keep the skill current on this schedule.

## Monthly (30 minutes)
1. **Google Search Status Dashboard** (status.search.google.com). Add new core and spam updates to `references/google-official-guidance.md` §6.
2. **Google Search Central blog** (developers.google.com/search/blog). Look for new or deprecated features, structured-data changes, Search Console features and policy changes.
3. **Bing Webmaster blog.** Look for AI Performance changes, IndexNow, and guideline updates.
4. AI platform crawler documentation: OpenAI (developers.openai.com/docs/bots), Anthropic (support.claude.com article 8896518), Perplexity, Apple. Update `search-engines-and-ai-platforms.md`.

## Quarterly (2 hours)
1. Re-read the spam policies and the gen-AI guide in full, and update any wording that changed.
2. Check for a new version of the Search Quality Rater Guidelines and update the date and changes in `google-official-guidance.md` §4.
3. Check the structured data gallery against the list of deprecated features.
4. Pull StatCounter engine-share data for the markets you serve.
5. Check the CWV thresholds on web.dev.
6. Re-run `python3 tests/validate_skill.py` and the script fixtures.
7. Spot-run 3 scenarios from `tests/seo-scenario-tests.md` and confirm the advice is still correct.

## When a change is found
1. Update the reference text and the `source-registry.md` row (date verified).
2. If guidance is now outdated, move it to "Known-outdated or risky guidance" in the source registry.
3. Search the skill for any dependent statements (`grep -rn "<term>"`) and update them.
4. Add an entry to `CHANGELOG.md` (bump the minor version for content changes, the patch version for fixes).
5. Re-run the validator.

## Deprecation rules
- Never delete history silently. Mark it as deprecated with the date and the source.
- Anything about AI search older than 6 months needs re-verification before it is used for a client.
- Anything about policy older than 12 months needs re-verification.

## Adding new sources
Add a row to `source-registry.md` with an ID, reliability grade and date, then cite that ID. Run the validator: it fails on unknown IDs.
