# Search Science, Semantic and Entity SEO

Purpose: to explain *mechanisms* so recommendations rest on how retrieval works, **not** to claim knowledge of Google's proprietary weights. Sources: R-IIR, R-BM25, R-PAGERANK, R-BERT, R-MONOBERT, R-LIN2020, R-DPR, R-RAG, R-LTR, R-KG, R-DOC2Q, R-GEO, G-RANK, G-GENAI.

## 1. Classic information retrieval
- **Inverted index:** term → posting list (doc IDs, positions, frequencies). Indexing transforms text: tokenization, normalization, stemming or lemmatization, which is language-specific. This is why morphology-rich languages (Arabic, Russian, Urdu) and scripts matter.
- **TF-IDF:** a term matters more if it is frequent in the document and rare in the corpus.
- **BM25:** TF saturation (k1) plus document-length normalization (b). It is still the standard first-stage lexical baseline in research. Lesson: repeating a term has *diminishing* returns, so keyword stuffing is useless as well as spam [R-BM25].
- **Query-document matching problems:**
  - Vocabulary mismatch: users and documents use different words. Fixed by query expansion, synonyms, document expansion (doc2query) and neural matching.
- **Evaluation:** precision, recall, nDCG, MRR. Relevance judgments come from human raters, which is the analogue of Google's quality raters evaluating changes [G-SQRG-OV].

## 2. Link analysis
- **PageRank** [R-PAGERANK]: a random-surfer model in which a link passes a share of importance. Google confirms PageRank (evolved) is still part of its core systems [G-RANK].
- Implications:
  - Internal links distribute importance.
  - Links from important, relevant pages matter more.
  - Manipulated links are discounted (SpamBrain, link spam updates).
- Anchor text gives the target page a description of what it is about (descriptive anchors are an `[Official]` best practice).

## 3. Learning to rank
- Machine-learned models combine many features (relevance, quality, freshness, location, personalization context) into a ranking function: RankNet → LambdaMART [R-LTR].
- Lesson: no single factor "wins". Factors interact non-linearly and by query class. This is why "ranking factor" checklists with fixed weights are false precision.

## 4. Neural IR and transformers
- **BERT** (contextual embeddings) understands how word order and prepositions change meaning. Google uses BERT in ranking [G-RANK].
- **Multi-stage ranking** [R-LIN2020, R-MONOBERT]: a cheap first stage (BM25 or dense retrieval) retrieves candidates, and expensive neural re-rankers score them.
- **Dense retrieval / vector search** [R-DPR]: queries and passages become embeddings, and the nearest neighbors are retrieved. It captures semantic similarity without exact term overlap.
- **Passage-level understanding:** Google's passage ranking evaluates sections of pages [G-RANK]. Clear sections with descriptive headings help both users and passage-level systems. This does **not** mean chunking pages artificially [G-GENAI].
- **Neural matching / RankBrain** relate words to concepts [G-RANK]. Optimizing for exact-match variants matters less than covering the *concept* well.

## 5. Entities and knowledge graphs
- **Entity:** a uniquely identifiable thing (person, organization, place, product, concept) with attributes and relationships. Google introduced its Knowledge Graph as "things, not strings" [R-KG].
- Entity pipeline in NLP:
  - Named entity recognition (NER).
  - Entity linking/disambiguation (mapping a mention to a KG entry, e.g., "Apple" → company or fruit).
  - Relation extraction.
- **Entity SEO in practice:**
  1. **Define the core entities:** your organization, people, products and services, locations, and topics.
  2. **Disambiguate:** consistent name, address, logo and descriptions across your site and profiles. Organization or Person schema with `sameAs` links to authoritative profiles (Wikidata, Wikipedia if notable, LinkedIn, Crunchbase, official registries, GBP).
  3. **Describe relationships:** the founder of, offers, located in, part of, manufactured by. Both visible content and schema.
  4. **Cover attributes** users care about (specs, prices, comparisons, use cases).
  5. **Earn corroboration:** mentions on reputable third-party sites, which also matters for AI systems summarizing "what the web says" [G-GENAI].
- Knowledge panels: you can claim and suggest edits. You cannot buy or force one.
- Tools for entity analysis: Google Cloud Natural Language API (entity salience), Wikidata, InLinks (Dixon Jones; `[Practitioner]` tool), spaCy.

## 6. Query understanding and expansion
- Spelling correction, synonyms, intent classification, freshness detection (QDF), location inference, and **query fan-out** in AI features [G-GENAI].
- Lesson: anticipate the *sub-questions* a task implies and answer them where they belong. That might be one comprehensive page or a well-linked cluster. Don't create a page per fan-out query.

## 7. Retrieval-augmented generation (RAG)
- **Pipeline** [R-RAG]: retrieve relevant documents/passages → generate an answer conditioned on them → cite the sources.
- **Google's AI features** use core Search ranking for retrieval/grounding [G-GENAI]. **Other assistants** use their own or partner indexes: Copilot uses Bing; ChatGPT uses its own index via OAI-SearchBot plus partners; Perplexity and Claude have their own search crawlers.
- **What plausibly increases the chance of being retrieved and cited** (`[Research]`/`[Hypothesis]`; not guaranteed):
  - Being indexed and crawlable by *that* platform's bot.
  - Ranking well in its underlying index.
  - Clear, self-contained statements of fact with evidence.
  - Unique data or quotes.
  - Entity clarity.
  - Freshness for time-sensitive topics.
  - Corroboration across sources.
- The GEO paper [R-GEO] reported that citations, statistics and quotations improved visibility in its *research* generative engine. **This is not proven for production systems.** Treat it as `[Hypothesis]` and test.

## 8. Semantic content checklist (derived, not a ranking formula)
- Is the main entity unambiguous? Are its key attributes and relationships covered?
- Are the subtopics users expect covered (check the SERP, PAA, forums, fan-out style sub-questions)?
- Are terms and synonyms used naturally? Is there no stuffing (BM25 saturation)?
- Do headings describe the sections?
- Is the answer stated clearly near the top, with depth below?
- Does the structured data match the visible entities?

## 9a. IR foundations: definitions and model families [R-IRCOURSE]
- **Classic definitions:**
  - Mooers (1951): IR converts a user's information need into a list of documents useful to that user.
  - Salton (1980): IR systems analyze, organize, search and retrieve stored items in response to queries.
  - The core concept is **relevance to an information need**. Keywords are only an imperfect expression of that need.
- **Model families taught in modern IR courses:**
  - Boolean.
  - Vector space (TF-IDF).
  - Probabilistic (BM25).
  - Language models.
  - Learning to rank.
  - Neural/representation learning (dense retrieval, transformers).
  - LLM + RAG for conversational search.
- **System-centered evaluation:** test collections with relevance judgments, measured with precision, recall, MAP and nDCG.
- SEO lesson: engines are judged on whether they satisfy needs, so durable SEO optimizes for need satisfaction, not for term matching.

## 9b. Search systems at scale: what Google's infrastructure history implies [R-DEAN2010]
Jeff Dean's 2010 Stanford talk compares Google Web Search in 1999 and 2010:
- Document count grew from tens of millions to tens of billions.
- Index update latency fell from months to tens of seconds.
- Average query latency fell from under 1 s to under 0.2 s.

**Architecture concepts (2010; the details have certainly changed since):**
- The index is **sharded by document ID** and replicated for capacity.
- A **root → parent → leaf** serving tree fans each query out to the shards and merges the results.
- **Doc servers** generate the title and **query-dependent snippet** for each result.
- Index results and snippets are heavily **cached**.
- **Universal Search** (2007) blended news, images, video and other verticals into one results page.
- Batch infrastructure: GFS, MapReduce, BigTable, and later Spanner.

**SEO implications** `[Research → Hypothesis]`:
- Snippets are built per query from page content, so clear, well-written passages matter more than meta descriptions alone. This is consistent with the official snippet docs.
- Near-real-time indexing exists, but **crawl and index priority varies** by page importance and freshness demand. "Indexed fast" is not guaranteed for every URL.
- At web scale, cheap first-stage retrieval comes before expensive ranking (multi-stage ranking, §4). Pages must be retrievable, which requires clear topical relevance and good internal linking, before quality signals can help.
- Vertical blending (images, video, news, local) means SEO includes those surfaces.

## 9c. Entity-enhanced semantic search (research example) [R-NER2025]
A 2025 study built an academic-paper search engine that combines **named-entity recognition** (methods, datasets, tasks) with semantic encoders (Sentence-BERT) and hybrid ranking. It reported better precision and more explainable results than keyword-only baselines, with a relative improvement of about 6% on its benchmark.
- It is domain research, **not evidence about Google**.
- It supports the general principle behind entity SEO: explicit, well-defined entities (names, attributes, relationships) make content easier for retrieval systems to match and explain.

## 9. Patents and leaks: how to talk about them
- Patents show what Google *explored*. Leaks show attributes that *exist* in some system. Neither tells you weight, use or current deployment.
- Say: "A Google patent describes X; Google has not confirmed using it" `[Research]/[Hypothesis]`.
- Never say: "Google uses X ranking factor."
