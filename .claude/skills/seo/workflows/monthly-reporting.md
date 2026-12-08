# Workflow: Monthly SEO Reporting (single client or agency multi-client)

**Output:** `templates/monthly-report-template.md`.

## Data pull (automate; see automation-and-agents §4)
- **GSC:** clicks, impressions, CTR and position, MoM and YoY, segmented (brand/non-brand, template, country, device). Top winning and losing pages and queries (`scripts/gsc_compare.py`).
- **GSC Generative AI report:** impressions. **Bing WMT AI Performance:** citations.
- **GA4:** organic sessions, engaged sessions, key events, revenue; the AI-referral channel.
- **Index coverage:** indexed vs intended; CWV pass rate.
- **Work completed:** tickets shipped, content published or refreshed, links/PR earned.
- **External context:** Google updates during the month (Search Status Dashboard).

## Report structure
1. **Summary** (3–5 bullets): business outcome, cause, action.
2. **KPIs vs targets** with trend charts; annotate updates and releases.
3. **What drove changes:** evidence-based, with confidence levels.
4. **Work completed** and its observed or early impact. Don't over-attribute.
5. **Issues and risks.**
6. **Next month's plan** and the **decisions or approvals needed** from the client.

## Agency standardization (multi-client)
- One template and one data model. Per-client config: domains, brand regex, template regex, KPIs, markets.
- Run the same scripts per client folder (`clients/<name>/exports/…`).
- QA before sending:
  - The numbers reconcile with the source UIs.
  - Date ranges are correct.
  - No cross-client data leakage.
  - Claims are tagged.
- A quarterly deep-dive replaces the monthly report every third month.
