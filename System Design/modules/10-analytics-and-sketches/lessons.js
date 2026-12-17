registerModule(9, [
  {
    "id": 119,
    "slug": "counting-at-scale",
    "title": "Counting at scale",
    "note": "Split a busy counter among workers and periodically merge deltas. Label each flush so retries cannot silently add the same batch twice.",
    "q": "How stale can the displayed total be?",
    "lesson": [
      "Combine local counters",
      "A hundred workers each receive 1,000 increments per second for the same video. One flush per worker per second reduces 100,000 shared updates to 100. Persist a worker ID, epoch and batch sequence with each delta to recognize retries. A worker crash before flushing can still lose volatile increments.",
      "For a public popularity count, a few seconds may be acceptable. If counts drive billing, retain durable input events, reconcile totals and label provisional values. Flush interval plus processing lag bounds normal freshness."
    ],
    "exercise": [
      "Define an exact reconciliation window",
      "A dashboard shows 1,003,200 views but nightly deduplication finds 1,000,000. Calculate the overcount relative to the reconciled total. Suggest a correction that preserves the audit trail.",
      "The excess is 3,200, or 0.32%. Publish a versioned adjustment tied to the affected window and source batch. Retain both the original estimate and the correction. Reapplying the adjustment ID must have no effect."
    ],
    "resources": [
      [
        "Capacity planning • Back-of-the-envelope estimates",
        "https://www.youtube.com/watch?v=UC5xf8FbdJc"
      ],
      [
        "How Kafka works • Apache Kafka fundamentals",
        "https://www.youtube.com/watch?v=jY02MB-sz8I"
      ],
      [
        "Google SRE • Handling overload",
        "https://sre.google/sre-book/handling-overload/"
      ],
      [
        "Apache Kafka • Log design and delivery semantics",
        "https://kafka.apache.org/41/design/design/"
      ]
    ]
  },
  {
    "id": 120,
    "slug": "view-counting-at-scale",
    "title": "View counting at scale",
    "note": "Define a view using play duration, viewer and session. Deduplicate qualifying events before rolling up totals and keep suspicious traffic separate.",
    "q": "Should replaying the same clip in a loop increase the public count?",
    "lesson": [
      "Decide what qualifies as a view",
      "Imagine a product counts a view after ten seconds watched. A player sends heartbeats at five-second intervals. Count unique watched intervals so a resent heartbeat cannot double the duration. Emit one qualified view keyed by playback session and clip when the threshold is crossed.",
      "Define the metric explicitly. A unique-viewer metric counts the viewer once per window. A play metric may count intentional replays but should exclude automatic loops if they misrepresent audience demand."
    ],
    "exercise": [
      "Count watched time rather than heartbeats",
      "A viewer plays seconds 0–8, seeks back and plays 4–12, then reconnects and resends the last interval. Calculate unique viewing time and total nonduplicate playback time.",
      "The union spans 0–12, or 12 distinct seconds. The two genuine eight-second intervals give 16 seconds of playback. Deduplicate transport retries by event ID and decide which duration the product metric actually promises."
    ],
    "resources": [
      [
        "How Kafka works • Apache Kafka fundamentals",
        "https://www.youtube.com/watch?v=jY02MB-sz8I"
      ],
      [
        "Google • Rules of machine learning",
        "https://developers.google.com/machine-learning/guides/rules-of-ml"
      ],
      [
        "Redis • Probabilistic data structures",
        "https://redis.io/docs/latest/develop/data-types/probabilistic/"
      ]
    ]
  },
  {
    "id": 121,
    "slug": "impression-counting-system-design",
    "title": "Impression counting",
    "note": "Distinguish a delivered item from a visible one. Emit an impression when a chosen portion stays in view long enough and attach a stable exposure ID.",
    "q": "How do you count a card that scrolls offscreen and back?",
    "lesson": [
      "Measure exposure on a scrolling screen",
      "A feed preloads 30 cards, renders ten and shows four. Counting network delivery would report 30 impressions. An illustrative rule requires at least half the card to remain visible for one continuous second. Start a timer at the threshold and cancel if visibility drops.",
      "For one impression per feed visit, reuse a stable visit-and-card ID. If separate exposures matter, start a fresh ID only after a defined absence. Deduplicate network retries within each exposure."
    ],
    "exercise": [
      "Compare delivered and viewable inventory",
      "A feed serves 20,000 items, 12,000 enter the viewport and 9,000 meet a one-second visibility threshold. Calculate viewability relative to delivery and viewport entry.",
      "9,000/20,000 = 45% of delivered items qualify, compared with 9,000/12,000 = 75% of viewport entries. Name the denominator on every chart. A prefetch change can change the first ratio without affecting the second."
    ],
    "resources": [
      [
        "How Kafka works • Apache Kafka fundamentals",
        "https://www.youtube.com/watch?v=jY02MB-sz8I"
      ],
      [
        "Google • Rules of machine learning",
        "https://developers.google.com/machine-learning/guides/rules-of-ml"
      ],
      [
        "Redis • Probabilistic data structures",
        "https://redis.io/docs/latest/develop/data-types/probabilistic/"
      ]
    ]
  },
  {
    "id": 122,
    "slug": "hyperloglog-cardinality-estimation",
    "title": "HyperLogLog cardinality estimation",
    "note": "HyperLogLog hashes distinct values into registers and records extreme zero-run lengths. Merge compatible sketches by register-wise maximum to estimate a union.",
    "q": "Why would adding daily unique counts overstate weekly users?",
    "lesson": [
      "Estimate unique visitors",
      "With 1,024 registers the classical HyperLogLog relative standard error is roughly 1.04 divided by the square root of 1,024, or 3.25%. Increasing to 16,384 registers cuts it to about 0.81%. This is a statistical error estimate, not a worst-case bound.",
      "A returning user appears in multiple daily counts. Merge compatible registers by maximum so repeated hashes contribute once. The merged estimate counts the union without retaining a list of visitors."
    ],
    "exercise": [
      "Pick an error target",
      "You need a relative standard error near 2%. Using 1.04/√m, calculate the minimum approximate register count and round up to a power of two.",
      "The formula gives m ≥ (1.04/0.02)² = 2,704. The next power of two is 4,096, giving about 1.625% standard error. Use exact counts for small populations when the implementation or accuracy requirement calls for them."
    ],
    "resources": [
      [
        "Mining data streams • Bloom filters",
        "https://www.youtube.com/watch?v=31HK0qLVqVo"
      ],
      [
        "Redis • HyperLogLog",
        "https://redis.io/docs/latest/data-types/probabilistic/hyperloglogs/"
      ],
      [
        "Redis • Probabilistic data structures",
        "https://redis.io/docs/latest/develop/data-types/probabilistic/"
      ]
    ]
  },
  {
    "id": 123,
    "slug": "mergeable-sketches-for-analytics",
    "title": "Mergeable sketches for analytics",
    "note": "A mergeable summary combines independently computed partitions without raw events. Match algorithms, hash seeds and parameters before combining summaries.",
    "q": "Can the same partial summary be merged twice without changing the answer?",
    "lesson": [
      "Choose a merge rule",
      "Server A observes users 1 and 2. Server B observes 2 and 3. Adding local distinct counts gives four while the union contains three users. A shared hash-based sketch preserves overlap statistically. A normal event counter instead needs additive merging of disjoint batches.",
      "Register-wise maximum in HyperLogLog is idempotent. Adding a count or weighted distribution twice increases its contribution. Track which partitions and time intervals have already been incorporated."
    ],
    "exercise": [
      "Match sketch parameters",
      "Team A hashes account IDs and team B hashes email addresses. Both export sketches with the same register count. Why can a register-by-register maximum still be wrong?",
      "The same person maps to different values, so overlap is not recognized reliably. Standardize identity, encoding, hash algorithm, seed and precision. Store a sketch schema version and reject incompatible merges. Rebuild from permitted source events if necessary."
    ],
    "resources": [
      [
        "Count-Min Sketch • NDC Oslo",
        "https://www.youtube.com/watch?v=Okdjn7o4q8E"
      ],
      [
        "Mining data streams • Bloom filters",
        "https://www.youtube.com/watch?v=31HK0qLVqVo"
      ],
      [
        "Redis • HyperLogLog",
        "https://redis.io/docs/latest/data-types/probabilistic/hyperloglogs/"
      ],
      [
        "Redis • Probabilistic data structures",
        "https://redis.io/docs/latest/develop/data-types/probabilistic/"
      ]
    ]
  },
  {
    "id": 124,
    "slug": "bucketed-time-window-aggregation",
    "title": "Bucketed time-window aggregation",
    "note": "Group events into fixed time buckets and sum buckets overlapping the requested window. Finer buckets reduce boundary error but require more state.",
    "q": "How would you answer a rolling hour query at 12:37 with five-minute buckets?",
    "lesson": [
      "Handle the partial buckets",
      "At 12:37 the previous hour begins at 11:37. Five-minute buckets contain complete intervals from 11:40 to 12:35 plus parts of two boundary buckets. Including all of the first bucket incorrectly adds events from 11:35 to 11:37.",
      "Use full interior buckets and raw or finer-grained boundary events. If only totals remain, prorating the partial intervals assumes uniform arrivals. A burst near the boundary can make that estimate poor."
    ],
    "exercise": [
      "Decide how to handle late events",
      "The 12:00–12:05 window closes at 12:07 after two minutes of allowed lateness. At 12:09 an event arrives with timestamp 12:04. Compare a strict closing rule and a correcting pipeline.",
      "A strict rule routes the event to late-data handling and leaves published totals unchanged. A correcting pipeline increments the original window and publishes a higher revision. Downstream consumers must replace earlier totals or apply an idempotent delta."
    ],
    "resources": [
      [
        "Understanding Prometheus histograms",
        "https://www.youtube.com/watch?v=yYbXak-1hew"
      ],
      [
        "How Kafka works • Apache Kafka fundamentals",
        "https://www.youtube.com/watch?v=jY02MB-sz8I"
      ],
      [
        "Google • Rules of machine learning",
        "https://developers.google.com/machine-learning/guides/rules-of-ml"
      ],
      [
        "Prometheus • Histograms and summaries",
        "https://prometheus.io/docs/practices/histograms/"
      ]
    ]
  },
  {
    "id": 125,
    "slug": "raw-events-vs-derived-analytics",
    "title": "Raw events vs derived analytics",
    "note": "Raw events allow new definitions and historical corrections. Derived tables serve repeated queries cheaply. Version the transformation so a rebuild is reproducible.",
    "q": "Which historical questions become impossible after deleting raw events?",
    "lesson": [
      "Recompute a business metric",
      "A dashboard counts every click. Later the team wants unique human clicks by campaign excluding bots. An hourly total of 400 cannot reveal whether it came from one script or 400 people. Retain the minimum permitted event attributes and transformation version for reproducible recomputation.",
      "You lose new breakdowns, deduplication and filters that depend on discarded attributes. Plan a bounded raw retention period and document which corrections remain possible after expiration."
    ],
    "exercise": [
      "Design a replay comparison",
      "Version two filters automated traffic and reports 8% fewer visits than version one. Describe how to establish whether the difference really comes from filtering rather than a broken ingestion job.",
      "Run both versions over the same input partitions and time boundaries. Compare input counts, unique event IDs, rejected categories and output totals. Reconcile exclusions by reason and inspect samples. Record the input snapshot and code version with the result."
    ],
    "resources": [
      [
        "How Kafka works • Apache Kafka fundamentals",
        "https://www.youtube.com/watch?v=jY02MB-sz8I"
      ],
      [
        "Apache Kafka • Log design and delivery semantics",
        "https://kafka.apache.org/41/design/design/"
      ],
      [
        "Google • Rules of machine learning",
        "https://developers.google.com/machine-learning/guides/rules-of-ml"
      ]
    ]
  },
  {
    "id": 126,
    "slug": "count-min-sketch",
    "title": "Count-min sketch",
    "note": "Increment one hashed cell per row and estimate a key by the smallest selected count. With positive updates collisions can only inflate the estimate.",
    "q": "How would more memory reduce collision error?",
    "lesson": [
      "Estimate a frequency by hand",
      "A key maps to one cell in each of three rows. The counters read 19, 12 and 16. Their minimum, 12, is the estimate. If the actual count is ten, even the cleanest cell contains two increments from colliding keys. Conservative use requires nonnegative updates.",
      "Wider rows reduce the chance of unrelated keys sharing a cell. More independent rows improve the chance that at least one has low collision noise. The sketch cannot list candidate keys by itself."
    ],
    "exercise": [
      "Size a Count-Min Sketch",
      "Use width ≈ e/ε and depth ≈ ln(1/δ). For ε = 0.001 and δ = 0.01, round up each dimension. Estimate bytes using four-byte counters.",
      "Width 2,719 and depth five require 13,595 counters or 54,380 bytes. Under the standard hash assumptions and positive updates, additive error is bounded in terms of total stream weight for a fixed query. It is not a relative error guarantee on each rare key."
    ],
    "resources": [
      [
        "System design • Top-K heavy hitters",
        "https://www.youtube.com/watch?v=kx-XDoPjoHw"
      ],
      [
        "Count-Min Sketch • NDC Oslo",
        "https://www.youtube.com/watch?v=Okdjn7o4q8E"
      ],
      [
        "Redis • Count-min sketch",
        "https://redis.io/docs/latest/develop/data-types/probabilistic/count-min-sketch/"
      ],
      [
        "Redis • Probabilistic data structures",
        "https://redis.io/docs/latest/develop/data-types/probabilistic/"
      ]
    ]
  },
  {
    "id": 127,
    "slug": "top-k-heavy-hitters",
    "title": "Top-k heavy hitters",
    "note": "Track promising candidates with bounded counters and verify finalists when exact rank matters. A globally frequent item may be absent from every local top list.",
    "q": "How many candidates should each shard send to the merger?",
    "lesson": [
      "Detect a globally popular item",
      "In region A, apple has 100 views and pear 90. In B, banana has 100 and pear 90. Sending only each region’s winner drops pear despite its global total of 180. Oversampling or a frequent-items algorithm keeps more plausible finalists.",
      "There is no universally sufficient small multiplier for arbitrary skew. Increase the local list and measure recall, or use bounds on omitted counts and request more candidates until the winner is certain."
    ],
    "exercise": [
      "Find candidates with bounded memory",
      "Run a two-counter Misra–Gries pass over A, B, C, A, A, D, A. When both counters are occupied and an unseen key arrives, decrement both and remove zeros. Which candidates remain?",
      "A and B disappear when C arrives. The remaining events finish with A at three and D at one. A second pass finds A’s actual count of four. Candidate counters are lower bounds here, not final exact frequencies."
    ],
    "resources": [
      [
        "System design • Top-K heavy hitters",
        "https://www.youtube.com/watch?v=kx-XDoPjoHw"
      ],
      [
        "Redis • Top-K",
        "https://redis.io/docs/latest/develop/data-types/probabilistic/top-k/"
      ],
      [
        "Redis • Probabilistic data structures",
        "https://redis.io/docs/latest/develop/data-types/probabilistic/"
      ]
    ]
  },
  {
    "id": 128,
    "slug": "reservoir-sampling",
    "title": "Reservoir sampling",
    "note": "Keep the first k records. For record i beyond k, replace a random sample member with probability k/i. Every record then has equal inclusion probability.",
    "q": "What is the chance that record 1 remains after 1,000 records with k equal to 10?",
    "lesson": [
      "Prove equal sampling probability",
      "With a sample of two, records A and B start inside it. C enters with probability 2/3 and replaces either with equal probability. A survives with probability 1 − (2/3 × 1/2) = 2/3. After each further arrival the same argument preserves equal inclusion.",
      "The probability is 10/1,000 = 1%. Equivalently, the first item survives replacements with probability 10/11 × 11/12 × … × 999/1000, which cancels to 10/1000."
    ],
    "exercise": [
      "Explain a biased implementation",
      "A programmer keeps ten initial records, then replaces a random slot with every new arrival. Compare the final item’s inclusion probability with correct reservoir sampling after 1,000 items.",
      "The incorrect algorithm always includes the final item. Correct sampling admits it with probability 10/1,000 = 1%, then chooses a slot uniformly. Test by repeating the experiment and comparing selection frequencies for early, middle and late positions."
    ],
    "resources": [
      [
        "Keras Recommenders • Ranking and retrieval",
        "https://www.youtube.com/watch?v=uV3gymO9K98"
      ],
      [
        "NIST • Reservoir sampling",
        "https://xlinux.nist.gov/dads/HTML/reservoirSampling.html"
      ],
      [
        "Google • Rules of machine learning",
        "https://developers.google.com/machine-learning/guides/rules-of-ml"
      ]
    ]
  },
  {
    "id": 129,
    "slug": "tdigest-quantile-sketch",
    "title": "t-digest quantile sketch",
    "note": "A t-digest compresses values into weighted centroids and keeps finer detail near the tails. Merge digests and query the resulting distribution.",
    "q": "Why is the average of two servers’ p99 values unreliable?",
    "lesson": [
      "Merge distributions before querying",
      "Server A processes 10,000 requests at 20 ms and server B processes ten at 2,000 ms. Averaging their p99 values gives 1,010 ms. The combined nearest-rank p99 is still 20 ms. Weighted centroids retain approximate distribution shape and sample mass.",
      "A percentile is a rank within a population. Individual p99 values omit both population sizes and the surrounding distribution. Merge compatible summaries, then calculate the desired quantile once."
    ],
    "exercise": [
      "Validate quantile approximation",
      "A t-digest estimates p99 at 480 ms. Exact sorting of a retained sample gives 455 ms. Calculate relative value error and explain why rank error needs a separate check.",
      "The difference is 25/455 ≈ 5.5%. To measure rank error, locate 480 ms in the sample’s empirical cumulative distribution. Sparse tail observations can create a large latency error from a small rank shift. Use identical input sets for a fair algorithm comparison."
    ],
    "resources": [
      [
        "Understanding Prometheus histograms",
        "https://www.youtube.com/watch?v=yYbXak-1hew"
      ],
      [
        "SREcon • Service levels and error budgets",
        "https://www.youtube.com/watch?v=iOoxtpVBQ4I"
      ],
      [
        "Prometheus • Histograms and summaries",
        "https://prometheus.io/docs/practices/histograms/"
      ],
      [
        "Ted Dunning • t-digest implementation",
        "https://github.com/tdunning/t-digest"
      ]
    ]
  },
  {
    "id": 130,
    "slug": "streaming-percentile-analytics",
    "title": "Streaming percentile analytics",
    "note": "Maintain a latency histogram or sketch per window and merge across hosts. Include counts and use matching bucket boundaries for histograms.",
    "q": "How would a low-volume server with very slow requests affect the global p95?",
    "lesson": [
      "Locate a percentile in buckets",
      "Of 1,000 requests, 900 finish within 100 ms, 970 within 200 ms and 995 within 500 ms. Rank 990 lies between 200 and 500 ms. An interpolated answer within that bucket is approximate. Narrow buckets near a target give more useful resolution.",
      "The impact depends on its fraction of total traffic. If fewer than 5% of requests are slow, p95 can stay low even while that server performs terribly. Also inspect per-region or per-host metrics."
    ],
    "exercise": [
      "Build an exact SLO counter",
      "A histogram exposes cumulative counts at 200 and 500 ms. The target is 300 ms. Can you determine exact compliance? Redesign bucket boundaries for the next release.",
      "Only a range is known because the distribution inside the bucket is missing. Add an explicit 300 ms boundary or a dedicated good-event counter. Keep old and new histogram schemas separate until every producer supplies compatible buckets."
    ],
    "resources": [
      [
        "Understanding Prometheus histograms",
        "https://www.youtube.com/watch?v=yYbXak-1hew"
      ],
      [
        "SREcon • Service levels and error budgets",
        "https://www.youtube.com/watch?v=iOoxtpVBQ4I"
      ],
      [
        "Prometheus • Histograms and summaries",
        "https://prometheus.io/docs/practices/histograms/"
      ],
      [
        "Ted Dunning • t-digest implementation",
        "https://github.com/tdunning/t-digest"
      ]
    ]
  },
  {
    "id": 131,
    "slug": "live-reactions-high-throughput-design",
    "title": "Design: live reactions at high throughput",
    "note": "Aggregate reaction deltas near ingress and broadcast snapshots at a bounded frame rate. Reconnect clients using a current total and sequence number.",
    "q": "Which intermediate updates can be discarded without losing the final count?",
    "lesson": [
      "Coalesce live reaction frames",
      "A concert receives 60,000 reactions/s. Broadcasting each increment to 100,000 viewers would create six billion logical deliveries per second. Broadcasting ten totals per second creates one million deliveries instead. Aggregate at ingress and distribute through regional gateways.",
      "If frames contain cumulative totals and sequence numbers, intermediate frames can be skipped. If frames contain deltas, combine the deltas or request a new snapshot after a gap. Dropping a delta silently loses reactions."
    ],
    "exercise": [
      "Recover from a missing frame",
      "A client holds a total of 900 at sequence 40. It receives delta +12 at sequence 42, having missed 41. Later an authoritative snapshot reports 938 at 43. Trace safe UI behavior.",
      "Detect the gap and avoid treating 912 as exact. Buffer or flag the incomplete update, fetch or await a snapshot, replace the total with 938 and discard buffered events through 43. Apply new contiguous deltas after that boundary."
    ],
    "resources": [
      [
        "How Kafka works • Apache Kafka fundamentals",
        "https://www.youtube.com/watch?v=jY02MB-sz8I"
      ],
      [
        "Google SRE • Handling overload",
        "https://sre.google/sre-book/handling-overload/"
      ],
      [
        "Apache Kafka • Log design and delivery semantics",
        "https://kafka.apache.org/41/design/design/"
      ]
    ]
  }
]);
