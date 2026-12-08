# SEO Audit: {Site} · {Market(s)} · {Date}

**Prepared by:** {name} · **Data sources:** {GSC/GA4/crawl tool + date/logs/backlink tool} · **Access limitations:** {list}

## 1. Executive summary
- **Overall situation:** {2–3 sentences in business terms}
- **Top priorities:**
  1. {issue → business impact → fix}
  2. {…}
  3. {…}
- **Expected direction if fixed:** {directional; no guarantees}
- **Decisions needed from you:** {approvals}

## 2. Business context and assumptions
{model, goals, conversion definitions, markets, engines, assumptions made}

## 3. Baselines
| Metric | Value | Period | Source |
|---|---|---|---|
| Non-brand organic clicks | | | GSC |
| Organic key events / revenue | | | GA4 |
| Indexed vs intended pages | | | GSC / crawl |
| CWV good URLs (mobile) | | | GSC |
| Gen-AI impressions / Bing AI citations | | | GSC / BWT |

## 4. Findings by category
Use this for each finding:

> **[ID] Title**: Category · Severity (Critical/High/Medium/Low) · Confidence (High/Med/Low) · Evidence tag
> **Problem:** …
> **Evidence:** {URLs, counts, screenshots, data}
> **Source:** {reference ID, e.g., G-CANON}
> **Why it matters:** …
> **Solution and implementation steps:** …
> **Expected outcome:** {directional}
> **Risk:** …
> **Owner:** {Dev/Content/SEO/Marketing/Legal} · **Effort:** {S/M/L} · **Approval required:** {yes/no}
> **Verification:** {how we'll confirm}

Categories:
- Technical SEO.
- On-page.
- Content quality.
- Search intent alignment.
- Information architecture.
- Internal linking.
- Authority & digital PR.
- Local.
- International.
- Ecommerce.
- Structured data.
- Performance & UX.
- Analytics & measurement.
- AI search visibility.
- Security & policy.

## 5. Prioritized issue register
Columns: ID · Title · Category · Severity · Business impact (1–5) · Confidence (1–5) · Effort (1–5) · Risk-of-change (1–5) · ICE-R score · Priority · Owner · Status

> **ICE-R** = (Impact × Confidence) ÷ (Effort × Risk-of-change), scaled 0–100. This is an **internal prioritization framework**. It is not a Google ranking score and says nothing about how Google evaluates the site. Severity "Critical" (e.g., the site deindexed or blocked) overrides the score.
> Compute it with `scripts/prioritize_issues.py`.

## 6. 30/60/90-day roadmap
{see seo-roadmap-template.md}

## 7. Measurement plan
{KPIs, targets as ranges, cadence, dashboards}

## 8. Limitations
{what we could not verify; data gaps; items marked [Verify]}
