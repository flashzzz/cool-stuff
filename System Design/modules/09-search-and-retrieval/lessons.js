registerModule(8, [
  {
    "id": 102,
    "slug": "information-retrieval-system-design",
    "title": "Information retrieval system design",
    "note": "Separate offline document processing from online retrieval. Normalize text consistently, retrieve candidates cheaply and spend ranking effort on a small set.",
    "q": "How do you tell whether a missing result was never retrieved or ranked too low?",
    "lesson": [
      "Debug missing search results",
      "For “waterproof trail shoes,” inspect the documents after tokenization, after candidate retrieval, after eligibility filtering and after ranking. A product indexed only under “hiking footwear” may never be retrieved. Changing the ranking formula cannot help a missing candidate.",
      "Record the product ID’s presence at each stage for a test query. Fix vocabulary or index freshness if absent early. If present but buried, inspect individual scoring features and competing results."
    ],
    "exercise": [
      "Separate retrieval recall from ranking quality",
      "A judged query has 12 relevant products. Retrieval finds nine of them in its first 200 candidates. The ranker places six in the top ten. Calculate candidate recall and final precision. Which stage limits perfect recall?",
      "Candidate recall is 9/12 = 75%. Precision@10 is 6/10 = 60%. Reordering the candidate list cannot recover the three missing products. Diagnose indexing and retrieval first if recall is the primary goal."
    ],
    "resources": [
      [
        "Search algorithms • BM25 and vectors",
        "https://www.youtube.com/watch?v=AurP_IjYcvw"
      ],
      [
        "Building a search engine with Python and Elasticsearch • PyCon",
        "https://www.youtube.com/watch?v=6_P_h2bDwYs"
      ],
      [
        "Elastic • Full-text queries",
        "https://www.elastic.co/docs/reference/query-languages/query-dsl/full-text-queries"
      ]
    ]
  },
  {
    "id": 103,
    "slug": "inverted-index-and-posting-lists",
    "title": "Inverted index and posting lists",
    "note": "Map terms to sorted document IDs. Intersect lists for AND queries and store positions when phrase order matters.",
    "q": "Why start an intersection with the rarest term?",
    "lesson": [
      "Intersect postings by hand",
      "Term blue occurs in documents [1,3,6,8] and coat in [2,3,8]. Advance the smaller current ID and emit equal pairs. The intersection is [3,8]. For the phrase “blue coat,” also require coat at the position immediately after blue.",
      "A rare term creates a small candidate set. Checking other lists against that set reduces work, especially with skip pointers or efficient membership tests. A common term alone may match nearly every document."
    ],
    "exercise": [
      "Compress a posting list",
      "Document IDs are [100,104,105,112,200]. Encode the first value followed by differences. How do you jump near document 200 without decoding a million earlier entries?",
      "The gap sequence is [100,4,1,7,88]. Small positive gaps often fit shorter integer encodings. Store block-level checkpoints with absolute IDs and byte offsets. Seek to a nearby block and decode only its local differences."
    ],
    "resources": [
      [
        "Building a search engine with Python and Elasticsearch • PyCon",
        "https://www.youtube.com/watch?v=6_P_h2bDwYs"
      ],
      [
        "Information retrieval • Building an inverted index",
        "https://www.youtube.com/watch?v=1g00SP56iSE"
      ],
      [
        "Elastic • Full-text queries",
        "https://www.elastic.co/docs/reference/query-languages/query-dsl/full-text-queries"
      ]
    ]
  },
  {
    "id": 104,
    "slug": "boolean-tiered-search",
    "title": "Boolean and tiered search",
    "note": "Run strict matches first and relax optional terms only when results are sparse. Keep mandatory filters such as access permissions in every tier.",
    "q": "Which words may be dropped from a product query without changing intent?",
    "lesson": [
      "Relax a query safely",
      "A query for “navy waterproof running jacket” finds two exact matches. Return those first. In another tier allow a close color synonym or relax the color preference. Deduplicate candidates by product ID and explain any broadened results.",
      "Relax an optional color if the user did not explicitly lock it. Keep required safety attributes, access constraints and explicit filters. Dropping “waterproof” could change what the buyer needs."
    ],
    "exercise": [
      "Protect filters during relaxation",
      "A query for a red waterproof jacket under $80 yields no results. The customer selected a maximum price and required waterproofing. Design three candidate tiers that preserve these constraints.",
      "Start with all terms. Expand red to close color synonyms. Then relax color while keeping the jacket category, price cap, waterproof requirement and authorization filters. Label the broader matches. If none remain, ask before weakening an explicit requirement."
    ],
    "resources": [
      [
        "Search algorithms • BM25 and vectors",
        "https://www.youtube.com/watch?v=AurP_IjYcvw"
      ],
      [
        "Building a search engine with Python and Elasticsearch • PyCon",
        "https://www.youtube.com/watch?v=6_P_h2bDwYs"
      ],
      [
        "Elastic • Full-text queries",
        "https://www.elastic.co/docs/reference/query-languages/query-dsl/full-text-queries"
      ]
    ]
  },
  {
    "id": 105,
    "slug": "tf-idf-relevance-scoring",
    "title": "TF-IDF relevance scoring",
    "note": "Term frequency rewards matches within a document. Inverse document frequency discounts words appearing almost everywhere in the collection.",
    "q": "Which word carries more information in a catalog of red shoes, red or shoes?",
    "lesson": [
      "Calculate term importance",
      "In 1,000 documents, shoes appears in 800 and red in 50. Using IDF = ln(total / matching), shoes scores about 0.22 while red scores about 3.00. Multiply by a term-frequency factor to get each word’s contribution. Tokenization and corpus choice change the counts.",
      "In this example red is more informative because it is rarer. If the entire collection contains only red shoes, neither term distinguishes products. Frequency in the actual corpus decides."
    ],
    "exercise": [
      "Compare global and local IDF",
      "A term appears in 100 of 1,000 documents on shard A and ten of 1,000 on B. Calculate the two local IDFs and the global value using natural logarithms.",
      "Local scores are ln(10) ≈ 2.30 and ln(100) ≈ 4.61. Global IDF is ln(2,000/110) ≈ 2.90. Identical matches can score differently with local statistics. Shared statistics or global reranking can improve comparability."
    ],
    "resources": [
      [
        "Search algorithms • BM25 and vectors",
        "https://www.youtube.com/watch?v=AurP_IjYcvw"
      ],
      [
        "Building a search engine with Python and Elasticsearch • PyCon",
        "https://www.youtube.com/watch?v=6_P_h2bDwYs"
      ],
      [
        "Elastic • Relevance and similarity",
        "https://www.elastic.co/docs/reference/elasticsearch/mapping-reference/similarity"
      ]
    ]
  },
  {
    "id": 106,
    "slug": "bm25-production-ranking",
    "title": "BM25 production ranking",
    "note": "BM25 limits the gain from repeated terms and adjusts for document length. Tune saturation and length normalization on judged queries.",
    "q": "Why should the tenth repetition of a keyword count less than the first?",
    "lesson": [
      "See saturation numerically",
      "For an average-length document and k1 = 1.2, the BM25 frequency factor is 2.2 × frequency / (frequency + 1.2). One mention gives 1.0, two give 1.375 and ten give about 1.96. The factor approaches 2.2 before applying IDF.",
      "Repeated mentions add diminishing evidence. Without saturation, repetitive or very long pages can outrank concise relevant answers. Compare ranking changes on judged queries before adjusting length penalties."
    ],
    "exercise": [
      "Isolate the length penalty",
      "Two documents contain the query word twice. A is 50 words, B is 200 and average length is 100. Use k1 = 1.2 and b = 0.75. Compare 4.4 divided by [2 + 1.2 × (0.25 + 0.75 × length/100)].",
      "A scores 4.4/2.75 = 1.60 before IDF. B scores 4.4/4.1 ≈ 1.07. Length normalization favors the shorter focused document. With b set to zero both get 1.375, removing the length effect."
    ],
    "resources": [
      [
        "Search algorithms • BM25 and vectors",
        "https://www.youtube.com/watch?v=AurP_IjYcvw"
      ],
      [
        "Building a search engine with Python and Elasticsearch • PyCon",
        "https://www.youtube.com/watch?v=6_P_h2bDwYs"
      ],
      [
        "Elastic • Relevance and similarity",
        "https://www.elastic.co/docs/reference/elasticsearch/mapping-reference/similarity"
      ]
    ]
  },
  {
    "id": 107,
    "slug": "stop-words-and-champion-lists",
    "title": "Stop words and champion lists",
    "note": "Removing common terms shortens posting lists but can break phrase queries. Champion lists retain a small set of strong candidates for quick retrieval.",
    "q": "When should retrieval fall back to the full list?",
    "lesson": [
      "Decide what to omit",
      "Removing words such as “to” and “be” destroys a query for “to be or not to be.” Keep positional data for phrase queries. For fast ordinary searches, first evaluate the most promising postings per term. This shortcut can miss documents strong across several terms.",
      "Expand to full postings if the top candidates are too few, exact recall matters or the score threshold cannot certify the result. A shortcut that changes answers needs measured recall."
    ],
    "exercise": [
      "Construct a missed champion",
      "For term one, document A scores 10 and C scores 8. For term two, B scores 10 and C scores 8. Each list retains only its top document. Which result is lost under additive scoring?",
      "C scores 16 in total, beating A and B at ten each, but is missing from both shortlists. Increase candidate depth or use safe score bounds before pruning. Compare approximate results to exhaustive scoring on a judged sample."
    ],
    "resources": [
      [
        "Search algorithms • BM25 and vectors",
        "https://www.youtube.com/watch?v=AurP_IjYcvw"
      ],
      [
        "Building a search engine with Python and Elasticsearch • PyCon",
        "https://www.youtube.com/watch?v=6_P_h2bDwYs"
      ],
      [
        "Elastic • Full-text queries",
        "https://www.elastic.co/docs/reference/query-languages/query-dsl/full-text-queries"
      ]
    ]
  },
  {
    "id": 108,
    "slug": "query-understanding-pipeline",
    "title": "Query understanding pipeline",
    "note": "Normalize spelling and tokenize before extracting intent, entities and filters. Preserve the original query so uncertain interpretations can be reversed.",
    "q": "Does a number describe a model, a size or a price limit?",
    "lesson": [
      "Preserve ambiguous intent",
      "For “running shoes 10 under 80,” a parser may infer category shoes, size 10 and maximum price 80. Record confidence for each interpretation. A strict size filter could be wrong for “Model 10.” Keep an unparsed retrieval branch for ambiguous cases.",
      "Use context such as units, brand dictionaries and nearby words. A number following “under” suggests a price. A known brand-number combination may indicate a model. Let users remove inferred filters."
    ],
    "exercise": [
      "Test query normalization",
      "Consider “C++ tutorial”, “C tutorial” and “C# tutorial”. A tokenizer strips punctuation from all three. Design an index and test that preserve meaningful differences.",
      "Keep a specialized token for recognized language names and optionally a broader text field for recall. Use the same normalization on queries and documents. Assert that the exact language outranks the alternatives for each query and inspect the resulting token stream."
    ],
    "resources": [
      [
        "Search algorithms • BM25 and vectors",
        "https://www.youtube.com/watch?v=AurP_IjYcvw"
      ],
      [
        "Building a search engine with Python and Elasticsearch • PyCon",
        "https://www.youtube.com/watch?v=6_P_h2bDwYs"
      ],
      [
        "Elastic • Full-text queries",
        "https://www.elastic.co/docs/reference/query-languages/query-dsl/full-text-queries"
      ],
      [
        "Google • Recommendation systems and retrieval",
        "https://developers.google.com/machine-learning/recommendation/overview/types"
      ]
    ]
  },
  {
    "id": 109,
    "slug": "search-feedback-and-relevance-signals",
    "title": "Search feedback and relevance signals",
    "note": "Clicks reflect both relevance and presentation position. Log impressions and rank alongside clicks to distinguish unseen results from rejected ones.",
    "q": "How could you measure position bias with a controlled experiment?",
    "lesson": [
      "Measure the effect of rank",
      "The first result gets 300 clicks from 1,000 impressions and the fifth gets 80. That does not prove a 3.75-fold relevance difference. The top position is seen more often. Record whether results actually entered the viewport and what happened after the click.",
      "Randomly swap similarly relevant results for a small eligible sample. Compare the same item’s click rate across positions while monitoring user satisfaction. Position effects can then inform training weights."
    ],
    "exercise": [
      "Avoid a misleading click metric",
      "A new search layout raises click-through from 20% to 25%, but successful purchases per search fall from 4% to 3%. Compute the relative changes and choose a follow-up experiment.",
      "Clicks rose by 25% while purchases fell by 25% relative to baseline. Check query mix and assignment balance, then compare purchase, reformulation and abandonment rates in a randomized test. More clicks may represent harder navigation."
    ],
    "resources": [
      [
        "Search algorithms • BM25 and vectors",
        "https://www.youtube.com/watch?v=AurP_IjYcvw"
      ],
      [
        "Building a search engine with Python and Elasticsearch • PyCon",
        "https://www.youtube.com/watch?v=6_P_h2bDwYs"
      ],
      [
        "Elastic • Relevance and similarity",
        "https://www.elastic.co/docs/reference/elasticsearch/mapping-reference/similarity"
      ],
      [
        "Google • Rules of machine learning",
        "https://developers.google.com/machine-learning/guides/rules-of-ml"
      ]
    ]
  },
  {
    "id": 110,
    "slug": "search-evaluation-metrics",
    "title": "Search evaluation metrics",
    "note": "Precision measures the relevant fraction of returned results. Recall measures the fraction of all relevant results found. NDCG rewards putting highly relevant items near the top.",
    "q": "Which metric matters most if the user sees only three results?",
    "lesson": [
      "Compute precision and recall",
      "A query has 20 relevant documents. The first ten results contain seven relevant ones. Precision@10 is 7/10 = 70%. Recall@10 is 7/20 = 35%. Swapping the best answer from rank ten to rank one changes neither value, but improves a position-sensitive metric.",
      "Use a cutoff of three. Precision@3 works for binary relevance and NDCG@3 rewards highly relevant items appearing earliest. For one correct destination, consider reciprocal rank."
    ],
    "exercise": [
      "Calculate reciprocal rank",
      "Three queries have their first relevant result at ranks 1, 2 and 5. Compute mean reciprocal rank. What happens if the last query has no relevant result within the evaluation cutoff?",
      "The mean is (1 + 0.5 + 0.2)/3 ≈ 0.567. Assigning zero to the missing hit gives 0.5. This measure rewards finding one answer early but ignores how many additional useful documents appear."
    ],
    "resources": [
      [
        "Search algorithms • BM25 and vectors",
        "https://www.youtube.com/watch?v=AurP_IjYcvw"
      ],
      [
        "Building a search engine with Python and Elasticsearch • PyCon",
        "https://www.youtube.com/watch?v=6_P_h2bDwYs"
      ],
      [
        "Elastic • Full-text queries",
        "https://www.elastic.co/docs/reference/query-languages/query-dsl/full-text-queries"
      ],
      [
        "Elastic • Relevance and similarity",
        "https://www.elastic.co/docs/reference/elasticsearch/mapping-reference/similarity"
      ]
    ]
  },
  {
    "id": 111,
    "slug": "search-index-synchronization",
    "title": "Search index synchronization",
    "note": "Feed committed changes to the index with document versions. Reject older updates and retain deletion markers long enough to prevent stale replays from restoring data.",
    "q": "How would you rebuild an index while writes continue?",
    "lesson": [
      "Rebuild without losing changes",
      "Take a consistent snapshot paired with change position 500. Build a new index from the snapshot while buffering later updates. Apply versions above 500, including deletes, and validate sample queries. Switch the search alias only after the new index catches up.",
      "Keep the old index serving during the build and capture every write after the snapshot boundary. Route changes to both during a rollback window. A version check prevents an older batch from overwriting fresh updates."
    ],
    "exercise": [
      "Handle a failed alias switch",
      "A new index becomes live and starts accepting updates. Five minutes later a scoring defect is discovered. Why might immediately switching back to the old index lose recent changes from search?",
      "The old generation may have stopped consuming updates. Maintain both through the rollback window or replay from the old generation’s last applied position. Validate a newly created and a newly deleted record before returning traffic."
    ],
    "resources": [
      [
        "How Kafka works • Apache Kafka fundamentals",
        "https://www.youtube.com/watch?v=jY02MB-sz8I"
      ],
      [
        "Building a search engine with Python and Elasticsearch • PyCon",
        "https://www.youtube.com/watch?v=6_P_h2bDwYs"
      ],
      [
        "Elastic • Index aliases",
        "https://www.elastic.co/docs/manage-data/data-store/aliases"
      ],
      [
        "Apache Kafka • Log design and delivery semantics",
        "https://kafka.apache.org/41/design/design/"
      ]
    ]
  },
  {
    "id": 112,
    "slug": "search-index-sharding",
    "title": "Search index sharding",
    "note": "Document sharding sends a query to each shard and merges local rankings. Comparable scores may require shared term statistics.",
    "q": "What should the coordinator return when one shard times out?",
    "lesson": [
      "Merge distributed top results",
      "Shard A returns scores 95 and 76. B returns 89 and 84. The global top two are 95 and 89 if the scores are comparable. A coordinator can merge each shard’s best k candidates for simple top-k ranking. Later reranking may require extra candidates.",
      "For discovery, return explicitly partial results if useful and record the missing shard. For completeness-sensitive queries, fail or retry a replica within the deadline. Missing results cannot safely mean no matches."
    ],
    "exercise": [
      "Estimate fan-out tail risk",
      "Twenty independent shards each answer within 150 ms with probability 0.99. Calculate the probability all respond on time. How would you support an application requiring complete results?",
      "0.99²⁰ is about 81.8%. The coordinator’s latency goal requires tighter shard targets, fewer queried shards or timely replica retries. Reserve coordination time and measure shared congestion. A partial result cannot satisfy a completeness requirement."
    ],
    "resources": [
      [
        "Apache Kafka • Partitions explained",
        "https://www.youtube.com/watch?v=ffg3czD26A0"
      ],
      [
        "Building a search engine with Python and Elasticsearch • PyCon",
        "https://www.youtube.com/watch?v=6_P_h2bDwYs"
      ],
      [
        "Elastic • Relevance and similarity",
        "https://www.elastic.co/docs/reference/elasticsearch/mapping-reference/similarity"
      ],
      [
        "Elastic • Index aliases",
        "https://www.elastic.co/docs/manage-data/data-store/aliases"
      ]
    ]
  },
  {
    "id": 113,
    "slug": "crawler-and-indexing-pipeline",
    "title": "Crawler and indexing pipeline",
    "note": "A crawl frontier schedules URLs with per-host limits. Fetchers respect crawl rules, canonicalize URLs and deduplicate content before indexing.",
    "q": "How do you avoid recrawling an endless calendar?",
    "lesson": [
      "Bound a crawl frontier",
      "A calendar links to a next-month page forever. Even unique URLs can represent a crawl trap. Normalize equivalent URLs, restrict allowed paths and date ranges, track content fingerprints and impose per-host request budgets. A frontier schedules eligible URLs by priority and next allowed fetch.",
      "Set a maximum future horizon and detect repeating templates with little new content. Honor crawl restrictions and throttle each host. Deduplicating URLs alone cannot stop an unbounded sequence of distinct dates."
    ],
    "exercise": [
      "Bound the crawl frontier",
      "A host allows one request every two seconds. You discover 100,000 distinct pages there. Estimate minimum crawl time and design scheduling that lets other domains continue.",
      "At 0.5 requests/s, fetching all pages takes 200,000 seconds, roughly 55.6 hours. Keep a per-host queue and a priority queue of next eligible fetch times. Honor crawl policies and prioritize fresh useful pages over low-value duplicates."
    ],
    "resources": [
      [
        "Design a web crawler",
        "https://www.youtube.com/watch?v=OmyHt0JM7HM"
      ],
      [
        "Building a search engine with Python and Elasticsearch • PyCon",
        "https://www.youtube.com/watch?v=6_P_h2bDwYs"
      ],
      [
        "Google Search • Managing crawler budgets",
        "https://developers.google.com/search/docs/crawling-indexing/large-site-managing-crawl-budget"
      ]
    ]
  },
  {
    "id": 114,
    "slug": "vector-search-and-hybrid-retrieval",
    "title": "Vector search and hybrid retrieval",
    "note": "Lexical retrieval excels at exact terms and vectors retrieve semantically similar passages. Fuse ranked lists or rerank their union under a latency budget.",
    "q": "Which branch is likely to find an exact part number?",
    "lesson": [
      "Fuse lexical and semantic results",
      "A manual contains “reset device” while the query says “restore factory settings.” Embeddings can find the related meaning. An exact serial code needs a keyword field. Reciprocal rank fusion adds contributions such as 1/(60 + rank) from each list without comparing raw scores.",
      "The exact lexical branch with a correctly normalized identifier field is usually strongest. Keep punctuation when meaningful. Use semantic candidates to supplement descriptive searches and apply the same access filters to both."
    ],
    "exercise": [
      "Calculate reciprocal rank fusion",
      "Document A ranks first lexically and twentieth semantically. Document B is fifth in both lists. Using 1/(60 + rank) per list, which item wins?",
      "A scores 1/61 + 1/80 ≈ 0.02889. B scores 2/65 ≈ 0.03077. B wins through agreement. For an exact part-number match, a dedicated exact-match policy might be preferable to unweighted fusion."
    ],
    "resources": [
      [
        "Search algorithms • BM25 and vectors",
        "https://www.youtube.com/watch?v=AurP_IjYcvw"
      ],
      [
        "Building a search engine with Python and Elasticsearch • PyCon",
        "https://www.youtube.com/watch?v=6_P_h2bDwYs"
      ],
      [
        "Elastic • Reciprocal rank fusion",
        "https://www.elastic.co/docs/reference/elasticsearch/rest-apis/reciprocal-rank-fusion"
      ],
      [
        "Google • Recommendation systems and retrieval",
        "https://developers.google.com/machine-learning/recommendation/overview/types"
      ]
    ]
  },
  {
    "id": 115,
    "slug": "autocomplete-system-design",
    "title": "Design: autocomplete",
    "note": "Store popular completions at prefix nodes and refresh rankings from recent demand. Ignore responses for older input once the user has typed more.",
    "q": "How do you handle a popular new query before rebuilding the trie?",
    "lesson": [
      "Handle typing faster than the network",
      "The user types ca then cat. Request 2 returns before request 1. Store a monotonically increasing query generation and render only responses for the current generation. Prefix nodes may cache the highest-ranked suggestions so retrieval depends mostly on prefix length.",
      "Maintain a small mutable overlay of fresh approved terms. Merge its candidates with the main trie, deduplicate and rank. Periodically rebuild the base and discard only overlay changes included in the new generation."
    ],
    "exercise": [
      "Control prefix memory",
      "A trie has two million nodes and stores ten eight-byte suggestion IDs at each node. Estimate raw suggestion storage. How could you reduce it without slowing common prefixes?",
      "IDs alone use 160 MB. Keep precomputed lists for popular or shallow prefixes, compress single-child chains and compute rare suffixes on demand. Share identical candidate lists where possible. Measure object overhead as well as raw ID bytes."
    ],
    "resources": [
      [
        "Design an autocomplete system",
        "https://www.youtube.com/watch?v=SG9CPplNGgo"
      ],
      [
        "Elastic • Full-text queries",
        "https://www.elastic.co/docs/reference/query-languages/query-dsl/full-text-queries"
      ],
      [
        "Google • Recommendation systems and retrieval",
        "https://developers.google.com/machine-learning/recommendation/overview/types"
      ]
    ]
  },
  {
    "id": 116,
    "slug": "did-you-mean-and-spell-correction",
    "title": "Design: did-you-mean and spell correction",
    "note": "Generate nearby spellings using edit distance and rank them by frequency and context. Prefer a suggestion over silent replacement for uncertain names.",
    "q": "How would you avoid correcting a rare brand into a common word?",
    "lesson": [
      "Rank plausible corrections",
      "The word “shooes” is one deletion away from “shoes.” A dictionary index can propose nearby words. Score candidates using edit likelihood, query frequency and neighboring words. The most frequent term is risky when the original text is a valid niche product.",
      "Check exact catalog hits and brand dictionaries before rewriting. If evidence is weak, show a “Did you mean” option alongside original results. Measure how often users undo a correction."
    ],
    "exercise": [
      "Put a price on correction errors",
      "An automatic correction helps 90 searches and harms ten. A harmful replacement costs twelve times as much as a helpful correction saves. Is automatic correction worthwhile for this group?",
      "The net value is 90 − 120 = −30 units. Offer a suggestion instead. A replacement must be correct more than 12/13 of the time, about 92.3%, under this simplified cost model."
    ],
    "resources": [
      [
        "Design an autocomplete system",
        "https://www.youtube.com/watch?v=SG9CPplNGgo"
      ],
      [
        "Elastic • Full-text queries",
        "https://www.elastic.co/docs/reference/query-languages/query-dsl/full-text-queries"
      ],
      [
        "Google • Recommendation systems and retrieval",
        "https://developers.google.com/machine-learning/recommendation/overview/types"
      ]
    ]
  },
  {
    "id": 117,
    "slug": "related-searches",
    "title": "Design: related searches",
    "note": "Aggregate query reformulations within sessions and filter low-support pairs. Discount globally popular queries that appear after almost anything.",
    "q": "Which signals separate a refinement from a change of subject?",
    "lesson": [
      "Mine query pairs",
      "In 1,000 sessions containing “camera,” 120 later include “camera tripod.” That conditional rate is 12%. If tripod appears in only 1% of sessions overall, the association has a lift of 12. Require enough independent sessions and remove sensitive queries.",
      "Look for short time gaps, overlapping terms, related clicks and a successful second query. A long pause followed by an unrelated category is weak evidence. Popularity alone creates misleading pairs."
    ],
    "exercise": [
      "Remove popularity bias from pairs",
      "Among 1,000 camera sessions, 200 lead to “sale” and 80 to “tripod”. Globally sale appears in 25% of sessions and tripod in 1%. Rank the associations by lift.",
      "Sale has lift 0.20/0.25 = 0.8. Tripod has lift 0.08/0.01 = 8. The less frequent follow-up is much more specific. Require adequate sample support so tiny denominators do not dominate suggestions."
    ],
    "resources": [
      [
        "Search algorithms • BM25 and vectors",
        "https://www.youtube.com/watch?v=AurP_IjYcvw"
      ],
      [
        "Design an autocomplete system",
        "https://www.youtube.com/watch?v=SG9CPplNGgo"
      ],
      [
        "Elastic • Full-text queries",
        "https://www.elastic.co/docs/reference/query-languages/query-dsl/full-text-queries"
      ],
      [
        "Google • Recommendation systems and retrieval",
        "https://developers.google.com/machine-learning/recommendation/overview/types"
      ]
    ]
  },
  {
    "id": 118,
    "slug": "recent-searches-system-design",
    "title": "Design: recent searches",
    "note": "Keep a bounded per-user list ordered by last use. Move repeated queries to the front and propagate clear-history actions to every device.",
    "q": "Can a delayed offline sync resurrect cleared searches?",
    "lesson": [
      "Merge history across devices",
      "Store each query with a normalized key, last-use version and user ID. A clear-history operation advances a user-specific generation. A phone that reconnects with a batch from the previous generation should not restore those old entries.",
      "Yes, if the server simply merges by timestamp. Reject writes from obsolete generations or honor a deletion watermark. Device clocks can drift, so give the server authority over ordering."
    ],
    "exercise": [
      "Resolve cross-device privacy conflicts",
      "A shared tablet switches accounts while an offline sync queue contains recent searches. Define how the cache and pending requests must be keyed to avoid showing one person’s history to another.",
      "Scope encrypted local records, cursors and requests to the account identity and history generation. Clear the visible list on account change and cancel obsolete requests. Reject responses for an earlier session even if they arrive after the new screen renders."
    ],
    "resources": [
      [
        "Design an autocomplete system",
        "https://www.youtube.com/watch?v=SG9CPplNGgo"
      ],
      [
        "Elastic • Full-text queries",
        "https://www.elastic.co/docs/reference/query-languages/query-dsl/full-text-queries"
      ],
      [
        "Automerge • Conflict handling",
        "https://automerge.org/docs/reference/documents/conflicts/"
      ]
    ]
  }
]);
