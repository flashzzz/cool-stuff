registerModule(14, [
  {
    "id": 174,
    "slug": "url-shortener-system-design",
    "title": "Design: a URL shortener, one machine",
    "note": "Generate a short random code and insert it under a unique constraint. On collision retry with a new code. Redirect through a lookup and move click analytics off the critical path.",
    "q": "Would a permanent redirect complicate changing the destination?",
    "lesson": [
      "Design a short-link service",
      "POST /links accepts a destination and optional expiry. Generate a random seven-character base-62 code. There are 62⁷, roughly 3.52 trillion, possible codes. Insert under a unique index and retry collisions. GET /{code} checks expiry, resolves the destination and redirects. Record analytics separately so a slow statistics store cannot block navigation. Cache by code and bound the cache lifetime by the link’s expiry.",
      "A permanent redirect can be reused by clients without checking your service. For editable links use a temporary redirect with an explicit cache policy. For revocation-sensitive links require revalidation or avoid caching and invalidate shared copies."
    ],
    "exercise": [
      "Size collision retries",
      "A service already contains 100 million unique seven-character base-62 links. Estimate the probability the next uniform random code collides and the expected number of first-attempt collisions in another million requests.",
      "The occupied fraction is roughly 100 million / 3.52 trillion ≈ 0.00284%. Expect around 28 first-attempt collisions per million near this occupancy. Enforce uniqueness in storage and retry generation. A low probability per attempt does not eliminate collisions at scale."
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
        "MDN • HTTP redirections",
        "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Redirections"
      ]
    ]
  },
  {
    "id": 175,
    "slug": "rate-limiting-and-abuse-prevention-case-study",
    "title": "Design: rate limiting and abuse prevention",
    "note": "Protect login with both per-account and per-source quotas. Charge expensive operations more heavily and return retry guidance. Track false positives alongside blocked traffic.",
    "q": "How should the service behave if the shared counter is unavailable?",
    "lesson": [
      "Design layered admission control",
      "A public API receives ordinary reads and expensive reports. Authenticate the caller and give each account a bucket holding 100 tokens, replenished at ten per second. A read spends one and an export spends 20. Five simultaneous exports empty a full bucket. Add a concurrency cap so long-running exports cannot monopolize workers. Return retry information when a refill can satisfy the request.",
      "Decide per operation. Allow a conservative local allowance for low-cost browsing if the shared counter fails. Restrict costly or sensitive actions until coordination recovers. Ensure local allowances across many servers cannot collectively overwhelm the protected service."
    ],
    "exercise": [
      "Make admission control affordable",
      "A report costs 20 tokens but can run for 60 seconds. A tenant earns ten tokens each second. Estimate sustainable starts per minute and simultaneous reports if the workload reaches that rate.",
      "Ten tokens/s supports half a report per second, or 30 starts per minute. At 60 seconds of service time about 30 reports can run concurrently. If the pool can spare only five slots, enforce a separate concurrency limit and queue deadline."
    ],
    "resources": [
      [
        "Rate limiting • Buckets and sliding windows",
        "https://www.youtube.com/watch?v=fyY_Ni4UlmY"
      ],
      [
        "Layer 4 and layer 7 balancing with HAProxy",
        "https://www.youtube.com/watch?v=aKMLgFVxZYk"
      ],
      [
        "Google SRE • Handling overload",
        "https://sre.google/sre-book/handling-overload/"
      ],
      [
        "Redis • Rate limiting patterns",
        "https://redis.io/learn/howtos/ratelimiting/"
      ]
    ]
  },
  {
    "id": 176,
    "slug": "url-shortener-at-scale",
    "title": "Design: a URL shortener at scale",
    "note": "Cache popular redirects at the edge and partition durable mappings by code. Bound negative caching so a newly created link becomes usable quickly.",
    "q": "How would you revoke a malicious cached redirect?",
    "lesson": [
      "Scale redirects for a viral link",
      "At 100,000 redirects/s, a 99% edge hit rate leaves about 1,000 origin lookups/s. Hash partitioning helps many keys but one viral code still maps to one shard. Cache at the edge, combine simultaneous misses and replicate popular entries. Maintain a separate invalidation path with a version attached to each link so old refill requests cannot undo a change.",
      "Disable the authoritative mapping, distribute a high-priority deny entry to redirect handlers and purge cached copies. Keep the deny rule through the maximum stale interval. Previously cached permanent redirects outside your control may remain usable."
    ],
    "exercise": [
      "Make link analytics replay-safe",
      "A redirect succeeds, the edge emits a click event and the broker acknowledgment disappears. Explain how to avoid inflating counts while keeping the redirect available when analytics is down.",
      "Assign the event ID once per observed click, preserve it across retries and deduplicate within the replay horizon. Buffer outside the redirect response path with a finite capacity. Distinguish dropped analytics from failed redirects and document any estimated counts."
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
        "MDN • HTTP reference",
        "https://developer.mozilla.org/en-US/docs/Web/HTTP"
      ],
      [
        "AWS Builders’ Library • Caching challenges",
        "https://aws.amazon.com/builders-library/caching-challenges-and-strategies/"
      ]
    ]
  },
  {
    "id": 177,
    "slug": "ecommerce-product-listing-system-design",
    "title": "Design: a product listing",
    "note": "Build a searchable product projection with filters and stable pagination. Refresh it from catalog changes and recheck price and inventory against authoritative services at checkout.",
    "q": "What happens if the last unit sells while a shopper browses?",
    "lesson": [
      "Design a filterable product listing",
      "A shopper asks for in-stock running shoes under $100 ordered by price. A search projection stores category, effective price, size and availability. Query it with a stable (price,product ID) cursor and aggregate facet counts. Apply catalog changes using monotonically increasing product versions. The listing can tolerate a small delay while reservation must use the current inventory record.",
      "Recheck price and reserve stock atomically at checkout. If the last item has sold, explain the conflict and refresh the cart. Monitor the delay from a committed inventory change to a corrected listing."
    ],
    "exercise": [
      "Design disjunctive facets",
      "A shopper selects blue shirts. The page should still show how many red shirts would be available if the color selection changed. Explain why aggregating only the returned products gives the wrong counts.",
      "For the color facet retain all applicable filters except the current color restriction. For size, retain color but remove size. Aggregate across the matching population rather than just the current page. Keep price, permission and stock policies consistent across facet queries."
    ],
    "resources": [
      [
        "CMU • B+ tree indexes",
        "https://www.youtube.com/watch?v=scUtG_6M_lU"
      ],
      [
        "PostgreSQL • Constraints and data integrity",
        "https://www.postgresql.org/docs/current/ddl-constraints.html"
      ],
      [
        "PostgreSQL • Indexes",
        "https://www.postgresql.org/docs/current/indexes.html"
      ]
    ]
  },
  {
    "id": 178,
    "slug": "collaborative-editing-system-design",
    "title": "Design: a collaborative editor",
    "note": "Send uniquely identified operations over a persistent channel. Transform concurrent edits against a server history or merge them using a CRDT. Save snapshots to bound replay.",
    "q": "How should simultaneous inserts at the same position converge?",
    "lesson": [
      "Design concurrent editing",
      "Alice and Bob both insert text after the first letter of “AB.” If each client applies its own edit first, one might display AXYB and the other AYXB. Give operations unique IDs and a common ordering rule. A central server can transform positions against intervening revisions. A sequence CRDT instead identifies elements and defines deterministic ordering among concurrent neighbors. Persist snapshots plus an operation tail.",
      "Both clients must use the same ordering for concurrent inserts, such as a defined ordering of unique element IDs within one gap. Deduplicate retries and replay missing operations. Convergence alone does not guarantee intuitive editing behavior, so test cursor movement too."
    ],
    "exercise": [
      "Trace a concurrent delete and insert",
      "The shared document is ABC. Alice deletes B while Bob inserts X immediately after B. Offline operations arrive in either order. Define one valid deterministic result and explain what must be preserved.",
      "One policy yields AXC by deleting only the original element B while keeping X anchored to its former position. Stable element IDs or transformed positions preserve intent. Test both delivery orders and duplicate deliveries, then verify every replica reaches the same document."
    ],
    "resources": [
      [
        "WebSockets • Handshake and use cases",
        "https://www.youtube.com/watch?v=2Nt-ZrNP22A"
      ],
      [
        "Automerge • Conflict handling",
        "https://automerge.org/docs/reference/documents/conflicts/"
      ]
    ]
  },
  {
    "id": 179,
    "slug": "object-store-system-design",
    "title": "Design: an object store (S3)",
    "note": "Accept bytes into durable fragments and publish a key-to-manifest mapping after sufficient fragments are safe. Readers resolve one version and verify checksums.",
    "q": "Which orphaned fragments remain if publication fails?",
    "lesson": [
      "Design a durable object store",
      "An upload coordinator splits a file into chunks and places them across separate failure domains. Suppose a stripe uses six data fragments and three parity fragments in a suitable erasure code. It uses 1.5 times the original bytes and can recover from any three missing fragments in that stripe. Metadata lists fragment IDs, digests and the object version. Publish only when the chosen durability criterion is met.",
      "A failed publish can leave valid fragments with no reachable manifest. Associate them with an upload session and reclaim them after a grace period and a reference check. Keep in-flight uploads and shared chunks out of the sweep."
    ],
    "exercise": [
      "Test a failure-domain promise",
      "A 6+3 coded stripe places three fragments in each of three zones. A zone fails, then one more fragment becomes unreadable before repair. Can the original stripe still be reconstructed? How would you improve tolerance?",
      "Losing the zone leaves six fragments, the minimum required. Losing one more leaves five and breaks recovery. Add redundancy or distribute fragments across more independent domains so the largest allowed combined failure loses at most the parity budget."
    ],
    "resources": [
      [
        "CMU • Database storage",
        "https://www.youtube.com/watch?v=DJ5u5HrbcMk"
      ],
      [
        "Amazon S3 • Multipart upload workflow",
        "https://docs.aws.amazon.com/AmazonS3/latest/userguide/mpuoverview.html"
      ],
      [
        "Amazon S3 • Checking object integrity",
        "https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html"
      ]
    ]
  },
  {
    "id": 180,
    "slug": "partitioned-log-system-design",
    "title": "Design: a Kafka-style log",
    "note": "Route records by key to a partition leader. Replicate appends, expose committed offsets and checkpoint consumer progress after processing. Ordering holds within a partition.",
    "q": "How does changing the partition count affect key ordering?",
    "lesson": [
      "Design a partitioned event log",
      "Hash order ID to a partition so events for one order share a sequence. The leader appends records and waits for the configured replication condition. Consumers read by offset and checkpoint after durable processing. A crash after updating the sink but before checkpointing causes a replay. Use event IDs or an atomic sink-and-offset transaction. Size partitions for peak load and expected consumer parallelism.",
      "Changing a hash modulus can send future events for an existing key to a different partition. Old and new events can then be processed out of order. Preserve assignments or coordinate a cutover with a per-key sequence and a drain barrier."
    ],
    "exercise": [
      "Check consumer parallelism",
      "A topic has 12 partitions and 18 consumers in one group, with one owner per partition. Each consumer handles 500 events/s. One partition receives 900 events/s while the others get 200 each. Explain why lag grows despite spare capacity.",
      "Only 12 consumers receive partitions. The busy one falls behind by 400 events/s, or 24,000 per minute. Extra idle consumers cannot split an ordered partition. Revisit routing, batch work or split independent keys while preserving ordering requirements."
    ],
    "resources": [
      [
        "MIT 6.824 • Fault tolerance with Raft",
        "https://www.youtube.com/watch?v=64Zp3tzNbpE"
      ],
      [
        "How Kafka works • Apache Kafka fundamentals",
        "https://www.youtube.com/watch?v=jY02MB-sz8I"
      ],
      [
        "Raft • Consensus paper (PDF)",
        "https://raft.github.io/raft.pdf"
      ],
      [
        "Apache Kafka • Log design and delivery semantics",
        "https://kafka.apache.org/41/design/design/"
      ]
    ]
  }
]);
