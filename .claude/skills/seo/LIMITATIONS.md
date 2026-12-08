# Limitations and Maintenance Notes

## Source limitations
- Books still **not supplied**: *SEO for Growth*, *Entity SEO*, and the full text of *Product-Led SEO* (the uploaded file was a 10-page teaser). *SEO Workbook*, *SEO Like I'm 5* and *The SEO Blueprint* were added in v1.1.
- v1.1 books are partly dated: *SEO Like I'm 5* (2014), the local SEO guide (2017) and *The SEO Blueprint* (2020). Each framework in practitioner-frameworks.md carries a modernization note. The Lighthouse study is a non-peer-reviewed preprint, and the NER paper is a single-author domain study.
- v1.1 books were analyzed through their tables of contents and framework chapters, not read line by line. Those authors' views appear only as clearly labeled public positions.
- *They Ask, You Answer* and *What Every Web Developer Should Know About HTTP* were third-party **summaries** (Bookey), not the books. The HTTP content was cross-checked against the RFCs.
- *The Art of SEO*: the 3rd edition (2015) is complete, but only the TOC and Chapter 1 of the 4th edition (2023) were available.
- Expert positions were summarized from general public knowledge and **not re-verified article by article**. Check primary sources before quoting anyone.

## Knowledge limitations
- No access to Google's internal ranking systems. Nobody outside Google has it. Mechanisms are explained from official documentation and public research only.
- Facts about AI search, crawlers, Search Console features, structured-data support and laws change quickly. Facts were verified on 2026-11-05 and must be re-verified for client work.
- Unverified items:
  - Naver, Yahoo! JAPAN, Seznam and Baidu webmaster specifics
  - Perplexity publisher terms
  - Yandex JavaScript rendering
  - Country-level engine shares for Pakistan and the Gulf states
  - Whether opting out of Google's Search generative AI control also removes a site from Top Stories inside AI Overviews

## Tool limitations
- The scripts work on **local files**: GSC/crawler exports, downloaded robots.txt and sitemaps. They do not fetch live sites or query Google. This avoids violating Google's policy on machine-generated traffic.
- `keyword_clusterer.py` lexical mode is a first pass with English-centric plural rules. For Urdu, Arabic or other morphologically rich languages, use SERP-overlap mode or embeddings.
- `gsc_compare.py` driver labels are heuristics, not causal proof.
- ICE-R scores are an internal prioritization aid, not a Google metric.

## Operational limitations
- Live metrics (volume, backlinks, rankings) require the user's tools or connectors. Without them, the skill delivers methods and labeled hypotheses.
- Consequential site changes always need human approval and deployment through the user's own process.
