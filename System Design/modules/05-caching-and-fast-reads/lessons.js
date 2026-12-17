registerModule(4, [
  {
    "id": 53,
    "slug": "caching-layers",
    "title": "Caching layers",
    "note": "Cache near the consumer to save round trips. Browser, edge and application caches each have separate invalidation and privacy boundaries.",
    "q": "Which response fields make a shared cache unsafe?",
    "lesson": [
      "Trace a cache miss",
      "A browser checks its local entry, then the edge, then the application cache, then the database. A product image with a content hash can be cached for a long time. A price may need revalidation. Purging one layer does not automatically refresh the others.",
      "Personal discounts, account names, balances or private links must never leak between users. Mark personalized responses private or avoid storing them in shared caches. Include every representation dimension in safe shared keys."
    ],
    "exercise": [
      "Compute layered hit rates",
      "A browser serves 40% of requests. The edge serves 75% of the remaining requests. An application cache serves 80% of its arrivals. How many of 10,000 requests reach the database?",
      "6,000 reach the edge, 1,500 reach the application and 300 hit storage. The combined hit rate is 97%. Multiply conditional miss probabilities instead of adding hit rates measured at different layers."
    ],
    "resources": [
      [
        "Redis and MongoDB • Cache-aside pattern",
        "https://www.youtube.com/watch?v=AJhTduDOVCs"
      ],
      [
        "Design a URL shortener • System design interview",
        "https://www.youtube.com/watch?v=qSJAvd5Mgio"
      ],
      [
        "MDN • HTTP reference",
        "https://developer.mozilla.org/en-US/docs/Web/HTTP"
      ],
      [
        "Redis • Key eviction policies",
        "https://redis.io/docs/latest/develop/reference/eviction/"
      ]
    ]
  },
  {
    "id": 54,
    "slug": "distributed-cache-design",
    "title": "Distributed cache design",
    "note": "Shard keys across memory nodes and populate on misses. Coalesce simultaneous fills so one expired item causes one origin lookup per coordination scope.",
    "q": "What happens to origin traffic when a cache node leaves?",
    "lesson": [
      "Survive a cold shard",
      "A ten-node cache evenly handles 100,000 requests/s. Losing one node can redirect roughly 10,000 requests/s to empty entries. Thousands may request the same hot object. Let the first caller fetch it while others wait briefly or use a stale copy.",
      "Origin traffic rises until entries warm. Limit concurrent fills, spread expiry times and reserve database capacity. Track origin requests separately from the cache’s aggregate hit rate."
    ],
    "exercise": [
      "Set an expiry strategy for a hot item",
      "A product receives 5,000 requests/s and needs 120 ms to refill. Estimate overlapping misses at expiry. Compare one coordinated refresh with independent refreshes across 20 servers.",
      "Roughly 600 requests can arrive before the first refill completes. One in-flight fill per server can still create 20 origin calls. Shared coordination or stale-while-revalidate can reduce work further, with a bounded stale window and timeout for abandoned fills."
    ],
    "resources": [
      [
        "Consistent hashing explained",
        "https://www.youtube.com/watch?v=zaRkONvyGr8"
      ],
      [
        "Redis and MongoDB • Cache-aside pattern",
        "https://www.youtube.com/watch?v=AJhTduDOVCs"
      ],
      [
        "AWS Builders’ Library • Caching challenges",
        "https://aws.amazon.com/builders-library/caching-challenges-and-strategies/"
      ]
    ]
  },
  {
    "id": 55,
    "slug": "cache-eviction-policies",
    "title": "Cache eviction policies",
    "note": "LRU favors recent access and LFU favors repeated access. A full scan can evict useful items from a recency-based cache.",
    "q": "Which policy protects a frequently read catalog during a one-off export?",
    "lesson": [
      "Simulate two eviction policies",
      "A cache holds A, B and C. A was read 100 times earlier. B and C were read once more recently. Inserting D evicts A under strict LRU. An LFU cache retains A but needs aging so old popularity does not dominate forever.",
      "LFU or an admission policy that rejects one-off scan items protects repeatedly used keys. Another option is to bypass the cache for exports and preserve space for interactive traffic."
    ],
    "exercise": [
      "Calculate reuse distance",
      "An empty cache holds three keys. Replay A, B, C, A, D, B under strict LRU. Record the evictions and hit ratio. How would an export bypass change the result if D were an export-only item?",
      "Only the second A hits. D evicts B, then B evicts C. That gives one hit in six. Bypassing D preserves B, so two of the five cache-eligible operations hit. Keep the denominator explicit when comparing policies."
    ],
    "resources": [
      [
        "Redis and MongoDB • Cache-aside pattern",
        "https://www.youtube.com/watch?v=AJhTduDOVCs"
      ],
      [
        "Redis • Key eviction policies",
        "https://redis.io/docs/latest/develop/reference/eviction/"
      ],
      [
        "AWS Builders’ Library • Caching challenges",
        "https://aws.amazon.com/builders-library/caching-challenges-and-strategies/"
      ]
    ]
  },
  {
    "id": 56,
    "slug": "ttl-expiration-and-cache-reapers",
    "title": "TTL expiration and cache reapers",
    "note": "Treat an expired entry as absent on read. A background reaper recovers unused memory later. Randomize expirations to spread refill traffic.",
    "q": "Can an expired key still occupy memory?",
    "lesson": [
      "Separate expiry from cleanup",
      "A key written at noon with a 60-second lifetime becomes invalid at 12:01. Nobody requests it until 12:05. A read must check the deadline even if the cleanup process has not visited that entry. Background scanning limits wasted memory.",
      "Yes. Logical expiry determines whether the value may be served. Physical deletion can happen later. If thousands of keys are created together, vary their lifetimes within the permitted freshness bound."
    ],
    "exercise": [
      "Quantify expiry jitter",
      "A deployment populates 120,000 keys at once. They may stay fresh for at most 600 seconds. Choose a random expiry range that spreads refreshes across a minute. Estimate average expirations per second.",
      "Uniform lifetimes from 540 to 600 seconds keep the maximum age intact. Expect roughly 2,000 expirations/s instead of one 120,000-key burst. Actual refills also depend on demand and per-key request rates."
    ],
    "resources": [
      [
        "Redis and MongoDB • Cache-aside pattern",
        "https://www.youtube.com/watch?v=AJhTduDOVCs"
      ],
      [
        "Redis • Key eviction policies",
        "https://redis.io/docs/latest/develop/reference/eviction/"
      ],
      [
        "AWS Builders’ Library • Caching challenges",
        "https://aws.amazon.com/builders-library/caching-challenges-and-strategies/"
      ]
    ]
  },
  {
    "id": 57,
    "slug": "cache-concurrency-control",
    "title": "Cache concurrency control",
    "note": "A slow cache fill can overwrite newer data after invalidation. Compare versions before publishing a fill or serialize refreshes per key.",
    "q": "What if a database update commits between a miss and the cache write?",
    "lesson": [
      "Reproduce a stale refill",
      "Reader A misses and loads revision 4. Writer B commits revision 5 and removes the cache entry. A then populates the empty slot with revision 4. Keeping a version watermark or invalidation generation lets the cache reject A’s outdated result.",
      "The miss can reintroduce old data after the writer’s invalidation. Publish only if the captured generation is still current, otherwise discard the fill and read again. A short TTL limits damage but cannot prevent it."
    ],
    "exercise": [
      "Compare invalidation with version checks",
      "A cache contains revision 18. A delayed update event arrives for 17 and then a deletion arrives for 19. A slow reader later tries to populate version 18. Trace the allowed transitions.",
      "Ignore 17, record a deletion watermark at 19 and reject the stale refill at 18. A plain deletion removes the evidence needed to reject that refill. Retain watermarks long enough to cover outstanding fills and delayed events."
    ],
    "resources": [
      [
        "CMU • Multi-version concurrency control",
        "https://www.youtube.com/watch?v=ht8Tx6DWn_E"
      ],
      [
        "Redis and MongoDB • Cache-aside pattern",
        "https://www.youtube.com/watch?v=AJhTduDOVCs"
      ],
      [
        "PostgreSQL • Transaction isolation",
        "https://www.postgresql.org/docs/current/transaction-iso.html"
      ],
      [
        "AWS Builders’ Library • Caching challenges",
        "https://aws.amazon.com/builders-library/caching-challenges-and-strategies/"
      ]
    ]
  },
  {
    "id": 58,
    "slug": "cache-availability-and-database-fallback",
    "title": "Cache availability and database fallback",
    "note": "A cache with a 99% hit rate shields the database from 99 of every 100 reads. During an outage cap fallback traffic and serve safe stale values.",
    "q": "Can the database handle a hundredfold jump in reads?",
    "lesson": [
      "Calculate fallback demand",
      "At 50,000 reads/s and 99% hits the database handles 500 reads/s. If it can safely handle 2,000, a complete cache failure leaves 48,000 reads/s beyond its budget. A retry loop would amplify the gap.",
      "Not in this example. Reserve the database for essential reads, serve last-known safe data for optional views and reject excess requests quickly. Rewarm popular keys first under a rate limit."
    ],
    "exercise": [
      "Plan cold-start recovery",
      "Your origin can accept 2,000 requests/s and needs 1,400 for normal work. How long would it take to preload 90,000 distinct hot keys at the remaining capacity? Define one stop condition.",
      "At 600 fills/s the ideal time is 150 seconds. Warm high-demand keys first and deduplicate against live misses. Slow or pause when origin latency or connection use exceeds its safety threshold. Avoid assuming every cached key needs immediate restoration."
    ],
    "resources": [
      [
        "Redis and MongoDB • Cache-aside pattern",
        "https://www.youtube.com/watch?v=AJhTduDOVCs"
      ],
      [
        "SREcon • Service levels and error budgets",
        "https://www.youtube.com/watch?v=iOoxtpVBQ4I"
      ],
      [
        "Google SRE • Service level objectives",
        "https://sre.google/sre-book/service-level-objectives/"
      ],
      [
        "Google SRE • Handling overload",
        "https://sre.google/sre-book/handling-overload/"
      ]
    ]
  }
]);
