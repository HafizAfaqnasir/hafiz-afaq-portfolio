# SEO Automation and AI Agents

Sources: G-SPAM (machine-generated traffic), C-SF (CLI, APIs, custom JS), G-CRAWL, official API docs (verify versions).

## 1. Principles
- **Use official APIs and licensed tools.** Scraping Google results without permission violates Google's spam policies/ToS [G-SPAM]. Use SERP APIs from providers who license/handle access, or tools' own APIs.
- **Human approval gates** for anything that changes a live site: robots.txt, meta robots, canonicals, redirects, deletions, bulk content publishing, structured data across templates, hreflang. Agents may draft, diff, and open PRs/tickets; humans approve and deploy.
- **Read-only by default.** Credentials scoped minimally; service accounts with read access to GSC/GA4.
- **Log everything** (what was changed, by whom, when, why) and make every change reversible.
- **Privacy:** don't send PII to third-party AI services without basis; GA4/CRM exports anonymized.

## 2. Key APIs (verify current versions/quotas)
- **Google Search Console API:** Search Analytics query (dimensions: query, page, country, device, searchAppearance, date; rowLimit up to 25,000 per request; paginate with startRow), URL Inspection API (quota-limited per property per day), Sitemaps API. **Bulk data export to BigQuery** for large sites.
- **GA4 Data API** (runReport), Admin API.
- **PageSpeed Insights API / CrUX API / CrUX BigQuery** for CWV field data.
- **Bing Webmaster API**, **IndexNow** (POST URL lists with key file).
- **Indexing API:** officially only for JobPosting and BroadcastEvent (livestream) pages — don't use it for general pages.
- **Merchant API** (successor to Content API for Shopping — verify).
- Third-party: Ahrefs, Semrush, Moz, Majestic, DataForSEO-like SERP providers (check licensing).

## 3. Tools
- **Screaming Frog:** CLI (`--crawl`, `--headless`, `--save-crawl`, `--export-tabs`, `--config`), scheduling, custom extraction, custom JS (incl. embeddings via OpenAI/Gemini for semantic analysis), API integrations [C-SF].
- **Python:** pandas, requests, advertools (sitemaps, robots, crawling, log parsing), google-api-python-client, BigQuery client.
- **No-code orchestration:** n8n, Make, Zapier — good for scheduled exports, alerts, Slack/email reports, ticket creation. Keep secrets in credential stores.
- **Claude Code:** run scripts in this skill's `scripts/`, analyze exports, generate tickets/briefs, write tested code; never deploy without approval.

## 4. Useful automations (ranked by value/effort)
1. Weekly GSC export → segment (brand/non-brand, template) → anomaly detection → alert.
2. Monthly report data pull (GSC + GA4 + Gen-AI report export + Bing AI Performance export) into a sheet/dashboard.
3. Scheduled crawl of key templates → diff titles/canonicals/robots/status vs last crawl → alert on regressions.
4. robots.txt & sitemap change monitor (hash + diff) — `scripts/robots_sitemap_check.py`.
5. hreflang validation per release — `scripts/hreflang_validator.py`.
6. Content decay detection — `scripts/gsc_compare.py`.
7. Keyword clustering — `scripts/keyword_clusterer.py`.
8. Issue prioritization — `scripts/prioritize_issues.py`.
9. Log-file bot analysis (pandas over access logs; verify bot IPs).
10. Internal link suggestions via embeddings (human-reviewed).

## 5. Agent design pattern (monitoring agent)
Trigger (schedule) → collect (APIs, read-only) → analyze (scripts, thresholds) → explain (LLM summarizes with evidence and links to data) → propose (ticket/PR with diff) → **human approve** → deploy (CI/CD) → verify (re-crawl, URL Inspection) → log.
Guardrails: thresholds to avoid alert fatigue; never auto-noindex/redirect; rate limits; cost caps.
