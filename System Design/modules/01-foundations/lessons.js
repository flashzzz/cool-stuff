registerModule(0, [
  {
    "id": 0,
    "slug": "requirements-clarification",
    "title": "Requirements clarification",
    "note": "Start with one actor and one successful action. For a booking, decide whether success means a temporary hold or a paid seat.",
    "q": "What must a customer see if payment succeeds but the confirmation email fails?",
    "lesson": [
      "Define what “book a seat” means",
      "Ask who can book, whether seats are assigned, when money changes hands and how long a hold lasts. Write an invariant, a rule that must always hold. Here it is “at most one confirmed booking per seat per show.” Turn that into a test by having two buyers submit the same seat simultaneously. Only one should receive confirmation.",
      "Show a confirmed booking and its reference once payment and booking are recorded. Retry email separately. If payment is known but booking is unresolved, show a pending status and reconcile it before inviting another payment."
    ],
    "exercise": [
      "From stakeholder requests to acceptance tests",
      "A stakeholder asks for a “fair” queue for tickets. Write a rule that can be tested even when two customers press Buy at the same instant. Decide where time is measured and what happens to disconnected customers.",
      "Assign a sequence when the queue durably accepts each request. Admit in sequence, grant a short purchase window and return an existing place on reconnect using the original request ID. A client clock cannot establish arrival order. Test duplicate submissions and a reconnect just before expiry."
    ],
    "resources": [
      [
        "Capacity planning • Back-of-the-envelope estimates",
        "https://www.youtube.com/watch?v=UC5xf8FbdJc"
      ],
      [
        "AWS • Making architecture decisions",
        "https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html"
      ]
    ]
  },
  {
    "id": 1,
    "slug": "logical-system-design",
    "title": "Logical system design",
    "note": "Draw the request path using responsibilities before choosing technologies. A checkout reads a basket, reserves stock and records an order. Give each change an owner.",
    "q": "Which component can authoritatively release an expired reservation?",
    "lesson": [
      "Trace a checkout across owners",
      "Draw four boxes for checkout, inventory, payments and messaging. Checkout coordinates the steps. Inventory changes seat state from free to held to sold. Payments records the charge. Messaging consumes a confirmation event. Label every arrow with a request and a possible failure. A declined charge needs a release path back to inventory.",
      "Inventory owns the transition. A timer can ask it to release hold H7, but inventory must check that H7 is still active and expired. A late timer must never release a later buyer’s hold."
    ],
    "exercise": [
      "Draw the failure path first",
      "A buyer’s card is authorized, but inventory rejects the reservation. List the durable records and the compensating action. Then repeat the exercise with a timeout instead of a rejection.",
      "A rejection permits a transition to cancellation and a request to void the authorization. A timeout leaves the hold uncertain. Query inventory by reservation ID before compensating. Persist each transition so a restarted coordinator can resume without charging again."
    ],
    "resources": [
      [
        "Capacity planning • Back-of-the-envelope estimates",
        "https://www.youtube.com/watch?v=UC5xf8FbdJc"
      ],
      [
        "MIT 6.824 • Introduction to distributed systems",
        "https://www.youtube.com/watch?v=cQP8WApzIQQ"
      ],
      [
        "AWS • Making architecture decisions",
        "https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html"
      ]
    ]
  },
  {
    "id": 2,
    "slug": "non-functional-requirements",
    "title": "Non-functional requirements",
    "note": "Turn a quality goal into a measurable promise. “Fast search” could mean 95% of mobile searches finish in 300 ms during peak traffic.",
    "q": "Where would you start and stop the timer to capture the user experience?",
    "lesson": [
      "Give “fast” a testable definition",
      "Collect 1,000 searches and sort their durations. Using nearest rank, the 950th value is p95. If it is 280 ms, at least 95% met a 300 ms target. But 50 users could still wait several seconds. Track p99 and failed requests separately, and split mobile results by connection type.",
      "Start at the user’s submission and stop when useful results render. Record client, network and server timings under one request ID so you can explain the gap between a 90 ms API and a 600 ms screen."
    ],
    "exercise": [
      "Measure a promise end to end",
      "Out of 10,000 searches, 9,600 succeed within 300 ms, 250 succeed later and 150 fail. Calculate success rate and the fraction meeting both quality requirements. Would a 98% combined objective pass?",
      "Availability by successful responses is 9,850/10,000 = 98.5%. Only 96% are successful and fast. The combined objective fails. If the dashboard excludes failed requests, it measures a different population and can hide outages."
    ],
    "resources": [
      [
        "Capacity planning • Back-of-the-envelope estimates",
        "https://www.youtube.com/watch?v=UC5xf8FbdJc"
      ],
      [
        "SREcon • Service levels and error budgets",
        "https://www.youtube.com/watch?v=iOoxtpVBQ4I"
      ],
      [
        "AWS • Making architecture decisions",
        "https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html"
      ],
      [
        "Google SRE • Service level objectives",
        "https://sre.google/sre-book/service-level-objectives/"
      ]
    ]
  },
  {
    "id": 3,
    "slug": "system-design-tradeoffs",
    "title": "System design tradeoffs",
    "note": "Compare two designs against the same workload. Precomputing timelines moves work from every read to every publish and stores duplicate references.",
    "q": "How would a publisher with ten million inactive followers change your choice?",
    "lesson": [
      "Price the read path and the write path",
      "A publisher posts 20 times daily to 50,000 followers. Pushing each post creates a million inbox writes. If only 2,000 followers open the app daily, most copies go unused. Pulling on demand saves those writes but requires a merge at read time. Compare both using peak load and the acceptable feed delay.",
      "Keep the publisher’s posts in one ordered list. Merge recent entries when an active reader opens their feed. Optionally push to a small active subset, using post IDs to prevent duplicates."
    ],
    "exercise": [
      "Locate the break-even point",
      "A feed has 10,000 followers. Pushing costs one work unit per follower per post. Pulling costs six units per feed open. At four posts a day, when does push cost less? Ignore common costs.",
      "Push costs 40,000 units daily. Pull costs 6R, where R is daily opens. Push wins above 6,666.67 opens, starting at 6,667. Repeat with measured storage and fan-out costs before using this threshold in production."
    ],
    "resources": [
      [
        "Capacity planning • Back-of-the-envelope estimates",
        "https://www.youtube.com/watch?v=UC5xf8FbdJc"
      ],
      [
        "AWS • Making architecture decisions",
        "https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html"
      ],
      [
        "Google SRE • Handling overload",
        "https://sre.google/sre-book/handling-overload/"
      ]
    ]
  },
  {
    "id": 4,
    "slug": "availability-durability-consistency-cost",
    "title": "Availability, durability, consistency, cost",
    "note": "Availability measures successful service, durability measures survival of accepted data and consistency constrains what reads can observe. Waiting for distant replicas adds latency and bandwidth cost.",
    "q": "Could a link survive a region outage yet briefly return a 404?",
    "lesson": [
      "Follow one write through a failure",
      "Region A saves a short link and immediately replies. Region B receives changes two seconds later. If A becomes unreachable after one second, B can answer traffic but may lack the new key. Waiting for a durable copy in B before replying would protect this failure window at the price of a cross-region round trip.",
      "Yes. A surviving durable copy may exist on a replica that the current reader has not caught up to. For new links, retry misses against an authoritative replica and avoid long negative cache entries."
    ],
    "exercise": [
      "Count a dependency against availability",
      "An API and its required database each succeed independently on 99.9% of requests. Estimate end-to-end availability. How does an optional analytics service change the estimate?",
      "Multiply required success probabilities. 0.999² gives 99.8001%. Analytics adds no required dependency if failure is isolated. If all three must respond, the result falls to about 99.7003%. Real outages may be correlated, so validate against end-to-end measurements."
    ],
    "resources": [
      [
        "Capacity planning • Back-of-the-envelope estimates",
        "https://www.youtube.com/watch?v=UC5xf8FbdJc"
      ],
      [
        "MIT 6.824 • Introduction to distributed systems",
        "https://www.youtube.com/watch?v=cQP8WApzIQQ"
      ],
      [
        "Google SRE • Service level objectives",
        "https://sre.google/sre-book/service-level-objectives/"
      ]
    ]
  },
  {
    "id": 5,
    "slug": "back-of-the-envelope-capacity-planning",
    "title": "Back-of-the-envelope capacity planning",
    "note": "Divide daily actions by 86,400 for average requests per second. At 8.64 million writes per day and 1 KB each, plan for 100 writes per second and 8.64 GB per day before replicas.",
    "q": "What changes with a tenfold peak and three stored copies?",
    "lesson": [
      "Turn product numbers into machine load",
      "Suppose 1.08 million users write eight records each day. Multiply first, then divide by seconds per day. That gives 100 writes/s on average. A 30-day retention window holds 259.2 GB of 1 KB records using decimal units. Indexes, logs and backups need separate estimates. Load-test a real schema to replace guesses.",
      "Peak demand reaches 1,000 writes/s. Three copies require 25.92 GB per day or 777.6 GB over 30 days. The peak changes throughput requirements. It does not multiply daily volume again."
    ],
    "exercise": [
      "Convert a peak into a fleet size",
      "Peak traffic is 1,000 writes/s. One instance sustains 180 writes/s at the latency goal. Keep utilization at or below 70% and tolerate the loss of one instance. How many instances should run?",
      "Each healthy instance contributes 126 writes/s at the chosen target. Eight provide 1,008 writes/s. Deploy nine so eight remain during a failure. Verify that storage, connection pools and network capacity can carry the same peak."
    ],
    "resources": [
      [
        "Capacity planning • Back-of-the-envelope estimates",
        "https://www.youtube.com/watch?v=UC5xf8FbdJc"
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
  },
  {
    "id": 6,
    "slug": "concurrency-vs-parallelism",
    "title": "How a server handles many requests",
    "note": "Concurrency overlaps waiting work. Parallelism executes work simultaneously. One event loop can serve many waiting sockets, but a long CPU task can stall them all.",
    "q": "Where would you run image compression in an asynchronous upload service?",
    "lesson": [
      "Separate waiting from computing",
      "A request uses 2 ms of CPU and waits 98 ms for a database. At 200 requests/s the service averages 20 requests in flight but uses only 0.4 CPU cores. Async I/O lets other requests run during the wait. Adding 20 ms of compression per request would require four additional cores at full utilization.",
      "Put compression in a bounded worker pool or a separate job service. Persist the original first, return a processing ID and limit parallel jobs so uploads cannot starve interactive requests."
    ],
    "exercise": [
      "Find the hidden queue",
      "At 500 requests/s each request holds a database connection for 40 ms. A pool has ten connections. Estimate demand and predict what happens if the API launches more concurrent tasks.",
      "Little’s law gives 500 × 0.04 = 20 connections busy on average. Ten can serve at most about 250 requests/s at that hold time. Extra tasks wait. Shorten connection occupancy or provision more capacity after checking the database itself."
    ],
    "resources": [
      [
        "MIT 6.824 • Introduction to distributed systems",
        "https://www.youtube.com/watch?v=cQP8WApzIQQ"
      ],
      [
        "Google SRE • Handling overload",
        "https://sre.google/sre-book/handling-overload/"
      ],
      [
        "MDN • WebSockets",
        "https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API"
      ]
    ]
  },
  {
    "id": 7,
    "slug": "horizontal-vs-vertical-scaling",
    "title": "Horizontal vs vertical scaling",
    "note": "A larger machine preserves local coordination. More machines spread load but require routing and shared state management. Measure the saturated resource first.",
    "q": "Would doubling API replicas help if every request waits on the same locked row?",
    "lesson": [
      "Find the resource setting the ceiling",
      "A transaction holds an exclusive lock for 10 ms. Even with unlimited callers that one row admits about 100 serialized changes per second. More application machines just add waiters. Inspect lock wait time, CPU utilization and connection pool queues before choosing where to scale.",
      "No. Shorten the critical section, remove network calls from it or partition genuinely independent work. Splitting a strict global balance requires an explicit allocation scheme to preserve the total."
    ],
    "exercise": [
      "Apply Amdahl’s law",
      "A job spends 20% of its time in a serial critical section. The rest parallelizes perfectly. Predict its speedup with eight workers and with arbitrarily many workers.",
      "Eight workers give 1/(0.2 + 0.8/8) ≈ 3.33 times speedup. The theoretical ceiling is five. Reducing the serial fraction can matter more than doubling the machine count. Real scheduling overhead lowers both estimates."
    ],
    "resources": [
      [
        "Capacity planning • Back-of-the-envelope estimates",
        "https://www.youtube.com/watch?v=UC5xf8FbdJc"
      ],
      [
        "MIT 6.824 • Introduction to distributed systems",
        "https://www.youtube.com/watch?v=cQP8WApzIQQ"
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
  },
  {
    "id": 8,
    "slug": "monolith-vs-microservices",
    "title": "Monolith vs microservices",
    "note": "A modular monolith keeps local calls and transactions simple. Splitting a service buys independent releases at the cost of network failures and distributed state.",
    "q": "Which team or scaling constraint justifies separating billing?",
    "lesson": [
      "Choose a service boundary",
      "Start with orders and billing as separate modules in one deployment. A local transaction can create an order and invoice together. After extraction, an invoice request can time out after succeeding. The order now needs a pending state, a stable invoice key and a reconciliation process.",
      "Independent ownership, frequent billing releases or very different processing requirements can justify the cost. If both modules change together and the same team deploys them, retain the local boundary."
    ],
    "exercise": [
      "Detect a distributed monolith",
      "A product API calls pricing 50 times for a 50-product page. Every field rename requires both teams to release together. Name two changes that improve independence without adding another service.",
      "Use a batch price lookup with an explicit versioned contract. Add the replacement field before retiring the old one and test both consumer versions. Measure downstream calls per page and the number of coordinated releases after the change."
    ],
    "resources": [
      [
        "MIT 6.824 • Introduction to distributed systems",
        "https://www.youtube.com/watch?v=cQP8WApzIQQ"
      ],
      [
        "Scaling Instagram with Mike Krieger",
        "https://www.youtube.com/watch?v=OThmcAHzJk0"
      ],
      [
        "AWS • Making architecture decisions",
        "https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html"
      ],
      [
        "PostgreSQL • Constraints and data integrity",
        "https://www.postgresql.org/docs/current/ddl-constraints.html"
      ]
    ]
  },
  {
    "id": 9,
    "slug": "repository-pattern",
    "title": "Repository pattern",
    "note": "A repository exposes operations in domain terms and hides persistence details. A reserveSeat operation can use a conditional update and return a conflict explicitly.",
    "q": "How could separate get and save calls allow a double booking?",
    "lesson": [
      "Make the operation atomic",
      "Two requests read seat A7 as free. Both change their in-memory copy to held and save. A normal overwrite hides the earlier buyer. Instead issue UPDATE seats SET owner = :buyer WHERE id = :seat AND owner IS NULL. Return success only when the affected row count is one.",
      "The reads can both succeed before either write happens. Move the availability test into the write or hold a row lock through the transaction. Test with two concurrent database connections."
    ],
    "exercise": [
      "Define repository semantics",
      "A reservation method returns false after any database exception. A caller interprets false as “seat taken.” What information has been lost? Propose a result type and a test for each outcome.",
      "Distinguish reserved, unavailable and unknown outcome. Test a successful conditional update, an update affecting zero rows and a disconnected client after commit. The last case needs a lookup by operation ID before the caller can confidently report failure."
    ],
    "resources": [
      [
        "Relational database design",
        "https://www.youtube.com/watch?v=9X7CpysEjEw"
      ],
      [
        "MIT 6.824 • Introduction to distributed systems",
        "https://www.youtube.com/watch?v=cQP8WApzIQQ"
      ],
      [
        "AWS • Making architecture decisions",
        "https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html"
      ],
      [
        "PostgreSQL • Constraints and data integrity",
        "https://www.postgresql.org/docs/current/ddl-constraints.html"
      ]
    ]
  },
  {
    "id": 10,
    "slug": "extensible-data-modeling",
    "title": "Extensible data modeling",
    "note": "Keep stable, frequently filtered fields typed. Put sparse attributes in a validated extension field and promote popular filters to indexed columns.",
    "q": "How would you add shoe sizes without forcing every product to have one?",
    "lesson": [
      "Model options that change over time",
      "Keep product ID, name and category on the product. Put each sellable variant in a separate row with its own SKU, price and inventory. A shoe can have six size variants while a book has one. Use typed category validation to keep “42 EU” distinct from “42 US.”",
      "Store size and size system on shoe variants or a shoe-specific extension table. Index them with category if users filter by size. Avoid a separate column on every unrelated product."
    ],
    "exercise": [
      "Promote a flexible field",
      "A marketplace often filters by battery capacity, currently stored as strings such as “5 Ah” and “5000 mAh.” Plan a migration that supports numeric range queries without silently changing results.",
      "Choose a canonical unit and a typed field, parse and validate existing values, quarantine ambiguous rows and dual-write during migration. Compare old and new filter results against known samples. Only then index and switch reads. Preserve unknown separately from zero."
    ],
    "resources": [
      [
        "Relational database design",
        "https://www.youtube.com/watch?v=9X7CpysEjEw"
      ],
      [
        "AWS • Making architecture decisions",
        "https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html"
      ],
      [
        "PostgreSQL • Constraints and data integrity",
        "https://www.postgresql.org/docs/current/ddl-constraints.html"
      ]
    ]
  },
  {
    "id": 11,
    "slug": "cost-aware-architecture",
    "title": "Cost-aware architecture",
    "note": "Estimate cost per successful operation including compute, retained bytes and outbound traffic. A cache saves money only when avoided origin work exceeds its cost.",
    "q": "What is the monthly egress of one million 2 MB downloads?",
    "lesson": [
      "Estimate the bill per useful result",
      "A 2 MB file served a million times transfers two trillion bytes. With a 90% edge hit rate, the origin serves about 200 GB. The edge still sends the full volume to customers. Price origin reads, cache storage and delivery separately, then divide by successful downloads.",
      "That is 2,000 GB or 2 TB per month in decimal units. At an illustrative $0.05 per GB the delivery component would be $100 before discounts and request charges."
    ],
    "exercise": [
      "Calculate a cache’s break-even point",
      "An origin lookup costs an illustrative $0.00002. A cache costs $120 monthly and hits on 80% of requests. Assume cache lookups have no extra variable charge. How much traffic is required to break even?",
      "Each request saves an expected $0.000016. Divide $120 by that figure to get 7.5 million monthly requests. Include extra networking, invalidation traffic and the value of lower latency when making the actual decision."
    ],
    "resources": [
      [
        "Capacity planning • Back-of-the-envelope estimates",
        "https://www.youtube.com/watch?v=UC5xf8FbdJc"
      ],
      [
        "AWS • Making architecture decisions",
        "https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html"
      ],
      [
        "Google SRE • Handling overload",
        "https://sre.google/sre-book/handling-overload/"
      ]
    ]
  },
  {
    "id": 12,
    "slug": "when-not-to-add-infrastructure",
    "title": "When not to add infrastructure",
    "note": "Identify a measured bottleneck before introducing a new dependency. A composite index may solve a slow lookup while keeping one source of truth.",
    "q": "What evidence would justify operating a separate search cluster?",
    "lesson": [
      "Set an upgrade threshold",
      "Suppose catalog lookup takes 900 ms. An execution plan shows a full scan for tenant and status. Add an index matching those predicates and test again at peak concurrency. If p95 drops to 65 ms against a 150 ms goal, the simpler solution meets the requirement.",
      "Consider a cluster when measured requirements such as typo tolerance, relevance ranking or large-scale faceting exceed the database’s capabilities. Budget for index lag, rebuilds and keeping two stores consistent."
    ],
    "exercise": [
      "Design a reversible experiment",
      "A team wants a queue to handle slow image resizing. Identify a measurement that would justify it, a smaller trial and a reason to stop the rollout.",
      "Measure queueing delay, CPU saturation and upload latency separately. Try a bounded local worker pool on a fraction of traffic. A durable queue becomes valuable when work must survive process failures or bursts exceed local buffering. Stop if queue age grows without bound."
    ],
    "resources": [
      [
        "Capacity planning • Back-of-the-envelope estimates",
        "https://www.youtube.com/watch?v=UC5xf8FbdJc"
      ],
      [
        "Scaling Instagram with Mike Krieger",
        "https://www.youtube.com/watch?v=OThmcAHzJk0"
      ],
      [
        "AWS • Making architecture decisions",
        "https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html"
      ],
      [
        "Google SRE • Handling overload",
        "https://sre.google/sre-book/handling-overload/"
      ]
    ]
  }
]);
