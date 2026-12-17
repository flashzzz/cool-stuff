registerModule(15, [
  {
    "id": 181,
    "slug": "notification-system-design",
    "title": "Design: a notification system",
    "note": "Turn a domain event into channel-specific jobs after checking preferences. Track delivery attempts per recipient and channel. Recheck opt-outs before delayed sends.",
    "q": "When is it safe to retry a provider timeout?",
    "lesson": [
      "Design notification delivery",
      "An OrderShipped event produces email and push jobs after a preference check. Give each job a unique key including event, recipient and channel. Workers enforce quiet hours and channel quotas, then store the provider reference. Distinguish queued, provider accepted, delivered and permanently failed. An accepted email is not evidence that the customer read it.",
      "Retry known transient failures with bounded backoff. For an ambiguous timeout, query provider status or reuse a supported idempotency key. If neither is available, explicitly weigh a duplicate against a lost notification for that message type."
    ],
    "exercise": [
      "Avoid a notification storm",
      "A provider outage leaves 600,000 pending emails. Recovery allows 2,000 emails/s and live traffic consumes 1,500/s. Estimate backlog recovery and decide what to do with time-sensitive messages.",
      "Spare throughput is 500/s, so the backlog needs 1,200 seconds or 20 minutes. Expire obsolete alerts, prioritize urgent valid messages and recheck consent. Rate-limit retries across the fleet so the recovery does not provoke another provider outage."
    ],
    "resources": [
      [
        "Design an idempotent payment API",
        "https://www.youtube.com/watch?v=PxdqX3v82G0"
      ],
      [
        "How Kafka works • Apache Kafka fundamentals",
        "https://www.youtube.com/watch?v=jY02MB-sz8I"
      ],
      [
        "AWS Builders’ Library • Timeouts, retries and jitter",
        "https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/"
      ],
      [
        "Apache Kafka • Log design and delivery semantics",
        "https://kafka.apache.org/41/design/design/"
      ]
    ]
  },
  {
    "id": 182,
    "slug": "ticket-booking-system-design",
    "title": "Design: a ticket booking system",
    "note": "Create an expiring hold with an atomic seat transition. Bind payment to the hold ID and confirm only if the hold is still valid. Reconcile late payments separately.",
    "q": "Who wins if expiry and payment confirmation occur together?",
    "lesson": [
      "Design seat booking under contention",
      "Keep a row per show and seat with status, hold ID and deadline. A conditional update creates a hold from an available state. Payment authorization runs outside the database transaction so a slow buyer does not block other seats. Confirmation checks the hold ID and authoritative time. Store the booking and its confirmation event together. Release jobs must reference the exact hold they intend to expire.",
      "Use a single transactional rule for the boundary. For example, confirm only while current time is strictly before expiry and release at or after expiry. Only one conditional transition can win. Reconcile or void a payment authorization if confirmation loses."
    ],
    "exercise": [
      "Reserve adjacent seats atomically",
      "Two groups request seats A1–A4 and A3–A6 concurrently. Design an all-or-nothing hold that avoids leaving partial reservations when either request fails.",
      "Acquire seat rows in a stable order or apply one transactional conditional update. Verify that exactly four eligible rows belong to the new hold before commit. Roll back otherwise. A unique hold ID and one deadline simplify group release and payment reconciliation."
    ],
    "resources": [
      [
        "Design an idempotent payment API",
        "https://www.youtube.com/watch?v=PxdqX3v82G0"
      ],
      [
        "CMU • Multi-version concurrency control",
        "https://www.youtube.com/watch?v=ht8Tx6DWn_E"
      ],
      [
        "PostgreSQL • Constraints and data integrity",
        "https://www.postgresql.org/docs/current/ddl-constraints.html"
      ],
      [
        "PostgreSQL • Transaction isolation",
        "https://www.postgresql.org/docs/current/transaction-iso.html"
      ]
    ]
  },
  {
    "id": 183,
    "slug": "payment-system-design",
    "title": "Design: a payment system",
    "note": "Persist a payment intent before calling a processor. Reuse an operation key across retries, deduplicate callbacks and reconcile ledger entries against settlement records.",
    "q": "How do you resolve a successful charge with a missing callback?",
    "lesson": [
      "Build a recoverable payment flow",
      "Create a payment intent with order ID, amount in minor units and currency. Persist a pending attempt and a stable processor key. Submit, then reconcile the immediate response and later verified provider events. Unique constraints prevent one settlement from creating two ledger entries. For a $20 capture, record equal debit and credit amounts in the appropriate accounts. Track refunds as new compensating entries.",
      "Look up the original processor operation by reference and compare it with settlement records. Apply the confirmed transition once, even if a delayed callback later arrives. Keep the order pending while the result is unknown and avoid a fresh charge."
    ],
    "exercise": [
      "Trace a partial refund",
      "A customer pays $100 and later receives a $30 refund. The processor sends the refund callback twice. Design a reconciliation check that would expose duplicate accounting without erasing history.",
      "Keep the original capture and one separate refund entry keyed by the provider refund ID. Net captured value should be $70 before fees. Duplicate callbacks must resolve to the same ledger movement. Compare internal movements with settlement lines and investigate unmatched adjustments."
    ],
    "resources": [
      [
        "Design an idempotent payment API",
        "https://www.youtube.com/watch?v=PxdqX3v82G0"
      ],
      [
        "AWS Builders’ Library • Timeouts, retries and jitter",
        "https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/"
      ],
      [
        "Stripe • Idempotent requests",
        "https://docs.stripe.com/api/idempotent_requests"
      ]
    ]
  },
  {
    "id": 184,
    "slug": "search-engine-system-design",
    "title": "Design: a search service",
    "note": "Build versioned inverted indexes from parsed documents. Query shards in parallel, merge top candidates and rerank under a fixed deadline. Swap generations after validation.",
    "q": "How do you handle a shard serving an older index generation?",
    "lesson": [
      "Design web search end to end",
      "Crawlers retrieve eligible pages and pass content to parsers and deduplication. Index builders create versioned posting lists and document features. A query coordinator fans out to shards, gathers the strongest candidates and reranks them within a deadline. With 20 shards returning 50 candidates each, the final stage handles at most 1,000 candidates before deduplication. Track crawl freshness separately from query latency.",
      "Route a query to replicas serving a compatible generation. A versioned alias can switch the entire query fleet after validation. If the product tolerates mixed freshness, record versions and prevent a stale copy from reviving a removed document."
    ],
    "exercise": [
      "Detect a poisoned index generation",
      "A new parser accidentally discards titles from 5% of pages, but the number of indexed documents remains unchanged. Which pre-cutover checks reveal the defect?",
      "Compare missing-field rates, token distributions and representative queries against the previous generation. Use judged relevance tests and samples by language or domain. Inspect affected documents and retain the old index until quality and freshness gates pass."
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
      ],
      [
        "Elastic • Relevance and similarity",
        "https://www.elastic.co/docs/reference/elasticsearch/mapping-reference/similarity"
      ]
    ]
  },
  {
    "id": 185,
    "slug": "recommendation-system-design",
    "title": "Design: a recommendation system",
    "note": "Combine personalized candidates with popular items for new users. Apply eligibility filters, rank and diversify the list. Log exposures so training can account for what was shown.",
    "q": "How would you detect a feedback loop favoring only popular items?",
    "lesson": [
      "Build a recommendation funnel",
      "From a million products, retrieve 500 from similar users, 300 from item embeddings and 200 trending products. Deduplicate, remove unavailable items and score the remainder using user context. Rerank the first page for diversity. Record what was shown, its position and the outcome. A new user can start with popular items and explicit preferences until behavior accumulates.",
      "Monitor concentration of impressions, catalog coverage and outcomes for new items. Maintain a small randomized exploration group so unseen items can collect evidence. Compare longer-term retention and satisfaction alongside immediate clicks."
    ],
    "exercise": [
      "Run an exploration experiment",
      "A feed shows 20 items per visit and dedicates one slot to an exploratory candidate. Estimate exploratory impressions over 50,000 visits. What should the team log to distinguish exposure from user preference?",
      "There are 50,000 exploratory slots among one million impressions. Record candidate eligibility, selection probability, position, exposure and outcome under a stable experiment assignment. Compare long-term satisfaction and coverage as well as clicks. A slot near the bottom may never be seen."
    ],
    "resources": [
      [
        "Keras Recommenders • Ranking and retrieval",
        "https://www.youtube.com/watch?v=uV3gymO9K98"
      ],
      [
        "Google • Recommendation systems and retrieval",
        "https://developers.google.com/machine-learning/recommendation/overview/types"
      ],
      [
        "Google • Rules of machine learning",
        "https://developers.google.com/machine-learning/guides/rules-of-ml"
      ]
    ]
  },
  {
    "id": 186,
    "slug": "chat-and-messaging-system-design",
    "title": "Design: chat and messaging",
    "note": "Append messages with a per-conversation sequence and client-generated deduplication ID. Deliver to live sockets and let offline devices resume from their last acknowledged sequence.",
    "q": "What does a delivered receipt mean for a user with three devices?",
    "lesson": [
      "Design multi-device messaging",
      "A phone sends client message M7 to conversation C. The service assigns sequence 103, commits it and acknowledges the sender. Live devices receive a socket event. An offline laptop later asks for messages after 98. A retry of M7 must return 103 instead of producing a second message. Store per-device synchronization cursors separately from account-level read receipts.",
      "Define whether delivered means at least one device acknowledged or every active device did. A common choice is any device for the public indicator and separate delivery state per device for synchronization. Keep read receipts distinct from transport acknowledgment."
    ],
    "exercise": [
      "Rejoin a busy conversation",
      "A reconnecting client has message 500 and receives live message 507 before history 501–506 finishes loading. Give a strategy that handles overlap, duplicates and an event deleted during the gap.",
      "Buffer live events while fetching a bounded history range. Merge by server sequence and message ID, applying versioned edits and tombstones. Advance the confirmed contiguous cursor only after resolving gaps. If a range has expired, replace local state from an authoritative snapshot."
    ],
    "resources": [
      [
        "WebSockets • Handshake and use cases",
        "https://www.youtube.com/watch?v=2Nt-ZrNP22A"
      ],
      [
        "MDN • WebSockets",
        "https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API"
      ],
      [
        "Discord • How Discord stores trillions of messages",
        "https://discord.com/blog/how-discord-stores-trillions-of-messages"
      ]
    ]
  },
  {
    "id": 187,
    "slug": "social-feed-system-design-case-study",
    "title": "Design: a social feed",
    "note": "Store posts once and materialize references for active followers. Merge high-volume authors at read time and recheck access before returning ranked entries.",
    "q": "What happens to cached entries after an unfollow?",
    "lesson": [
      "Design a social timeline",
      "Store one canonical post and enqueue fan-out jobs for follower batches. Inboxes hold post IDs and ordering data. At read time combine inbox entries with recent posts from high-fanout authors, remove duplicates, enforce access and hydrate the visible page. Bound inbox length. A user returning after months can rebuild from the current follow graph.",
      "Recheck the relationship or visibility rule at read time. Invalidate personalized caches and remove stale references asynchronously. A public post may remain accessible through its direct URL while disappearing from a following-only timeline."
    ],
    "exercise": [
      "Build a stable feed cursor",
      "A feed ranks posts by a score that changes every minute. A user requests page two after a refresh. Explain why the last score and ID are insufficient for stable pagination.",
      "An unseen item can rise above the previous boundary while a seen one falls below it. Pin a short-lived ranking snapshot or persist a bounded ordered list of candidate IDs. Reapply live visibility checks when serving pages, even when scores are frozen."
    ],
    "resources": [
      [
        "Redis and MongoDB • Cache-aside pattern",
        "https://www.youtube.com/watch?v=AJhTduDOVCs"
      ],
      [
        "How Kafka works • Apache Kafka fundamentals",
        "https://www.youtube.com/watch?v=jY02MB-sz8I"
      ],
      [
        "Apache Kafka • Log design and delivery semantics",
        "https://kafka.apache.org/41/design/design/"
      ],
      [
        "Instagram Engineering • Early architecture",
        "https://medium.com/instagram-engineering/what-powers-instagram-hundreds-of-instances-dozens-of-technologies-adf2e22da2ad"
      ]
    ]
  },
  {
    "id": 188,
    "slug": "geospatial-nearby-search-case-study",
    "title": "Design: nearby search",
    "note": "Index venues by spatial cell and keep opening hours in a separate projection. Fetch adjacent cells, compute exact distances and filter by local opening time.",
    "q": "How do you avoid losing a nearby venue across a cell border?",
    "lesson": [
      "Find nearby open venues",
      "Cover a two-kilometer circle with spatial cells. Retrieve candidates, filter by exact distance, apply opening hours in each venue’s local time zone and rank by distance or relevance. If a hundred candidates remain, calculate more expensive travel estimates only for finalists. Keep an exception calendar for holidays and overnight hours.",
      "Include all intersecting cells and deduplicate venues by ID. Handle searches crossing a longitude wrap correctly. Test a venue just across a cell edge and one inside the bounding box but outside the radius."
    ],
    "exercise": [
      "Rank travel time near a barrier",
      "A shop 200 m away is across a river with a distant bridge. Another is 700 m away on the same street. Design an efficient travel-time ranking and explain how a small shortlist can fail.",
      "Use spatial distance to retrieve a broad eligible set, then compute route times for finalists. Expand if nearby candidates are poorly connected. A fixed shortlist of the closest few straight-line points can exclude the quickest route. Measure recall against a wider route calculation."
    ],
    "resources": [
      [
        "Uber Engineering • Hierarchical hexagons in depth",
        "https://www.youtube.com/watch?v=UILoSqvIM2w"
      ],
      [
        "Uber • Spatial indexing for local marketplaces",
        "https://www.youtube.com/watch?v=wDuKeUkNLkQ"
      ],
      [
        "Uber H3 • Spatial indexing",
        "https://h3geo.org/docs/"
      ],
      [
        "Redis • GEOSEARCH",
        "https://redis.io/docs/latest/commands/geosearch/"
      ]
    ]
  }
]);
