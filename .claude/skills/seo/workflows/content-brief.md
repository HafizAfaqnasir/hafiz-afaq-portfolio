# Workflow: Content Brief (and content refresh)

**Output:** `templates/content-brief-template.md`, filled in.

## New content
1. Confirm the cluster, primary intent and reader (role, knowledge level, situation, market and language).
2. **SERP review:** formats that win, subtopics covered, gaps, PAA and related questions, forum questions, AI Overview contents (what it summarizes, which sources it cites).
3. **Information gain:** what can we add?
   - Data, first-hand experience, expert interviews, photos, tools, local specifics, honest pricing ranges, comparisons.
   - If the answer is "nothing", reconsider writing the page.
4. **Outline:**
   - The answer or summary up front.
   - Logical H2/H3 sections, each answering a real sub-question.
   - Tables where comparison helps.
   - FAQs only if they are real user questions. Don't expect FAQ rich results; they ended in May 2026.
5. **Entities and terms to cover:** concepts, attributes and related entities. Use natural language, not density targets.
6. **E-E-A-T requirements:** an author with the relevant experience; a reviewer for YMYL; sources to cite; the methodology section for reviews.
7. **On-page spec:** title direction (not keyword-stuffed), H1, URL, meta description, image list and alt text guidance, schema type(s), internal links (from ≥3 relevant pages; to next-step pages), CTA aligned to the funnel stage.
8. **AI-use policy for this piece:** what AI may do (outline, drafting support) and what humans must do (facts, experience, final edit).
9. **Success metric and review date.**

## Refresh
1. Pull the page's GSC queries and the trend (`scripts/gsc_compare.py`). Was the loss in position, CTR or demand?
2. Compare against the current top results: what did they add? Is the information outdated?
3. Update facts, add new information or experience, improve structure, fix intent mismatch, and update internal links.
4. Change the visible "updated" date only for substantive changes.
5. Request recrawl (URL Inspection) and annotate the change in reporting.
