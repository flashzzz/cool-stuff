registerModule(1, [
  {
    "id": 13,
    "slug": "api-design-contracts",
    "title": "API design contracts",
    "note": "Define the request, response, failure codes and retry semantics together. Return a stable resource ID so clients can check the outcome of an interrupted creation.",
    "q": "What should happen if a client reuses a request ID with different data?",
    "lesson": [
      "Design a retryable creation endpoint",
      "A client submits POST /orders with key K9 and a basket. Store the key under the customer’s identity, a fingerprint of the meaningful request fields and the resulting order ID. A repeated submission with the same payload returns the same resource. Document how long keys remain valid.",
      "Reject different input under K9 with a clear conflict response. Otherwise a changed cart could silently return an unrelated order. Require a new key for a genuinely new purchase."
    ],
    "exercise": [
      "Specify asynchronous creation",
      "A large export takes eight minutes. Design the initial response, a status endpoint and the result of repeating the initial call. What does the first response promise?",
      "Return 202 Accepted after durable enqueue, with an operation ID and a location such as /exports/42. A GET reports pending, running, failed or complete and a result link. A matching retry resolves to the same operation. Acceptance promises tracking, not successful completion."
    ],
    "resources": [
      [
        "Design an idempotent payment API",
        "https://www.youtube.com/watch?v=PxdqX3v82G0"
      ],
      [
        "Layer 4 and layer 7 balancing with HAProxy",
        "https://www.youtube.com/watch?v=aKMLgFVxZYk"
      ],
      [
        "MDN • HTTP reference",
        "https://developer.mozilla.org/en-US/docs/Web/HTTP"
      ],
      [
        "gRPC • Core concepts and call lifecycle",
        "https://grpc.io/docs/what-is-grpc/core-concepts/"
      ]
    ]
  },
  {
    "id": 14,
    "slug": "service-to-service-communication",
    "title": "Service-to-service communication",
    "note": "Use a synchronous call when the result gates the next step. Publish an event when consumers can catch up later and handle duplicates.",
    "q": "Can checkout finish while the analytics service is offline?",
    "lesson": [
      "Keep optional consumers off checkout",
      "Write the order and an OrderPlaced outbox row together. A background relay publishes the event. Analytics can process it minutes later. Inventory reservation still needs an immediate answer if the product promises stock before confirming. Mark which arrow is required for success on your diagram.",
      "Yes, when the event is durably recorded and analytics runs independently. Monitor the oldest pending event and deduplicate by event ID because relay retries can publish twice."
    ],
    "exercise": [
      "Allocate a deadline",
      "A request has 500 ms total. Gateway work takes 40 ms, response assembly needs 60 ms and a required database operation needs 150 ms. How much remains for a sequential inventory call and its retries?",
      "250 ms remains before safety margin. Propagate the remaining deadline rather than resetting it at every hop. If the first attempt spends 180 ms, only 70 ms remains for any backoff and another attempt. Skip a retry that cannot plausibly finish."
    ],
    "resources": [
      [
        "MIT 6.824 • Introduction to distributed systems",
        "https://www.youtube.com/watch?v=cQP8WApzIQQ"
      ],
      [
        "How Kafka works • Apache Kafka fundamentals",
        "https://www.youtube.com/watch?v=jY02MB-sz8I"
      ],
      [
        "gRPC • Core concepts and call lifecycle",
        "https://grpc.io/docs/what-is-grpc/core-concepts/"
      ],
      [
        "AWS Builders’ Library • Timeouts, retries and jitter",
        "https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/"
      ]
    ]
  },
  {
    "id": 15,
    "slug": "http-rest-grpc",
    "title": "HTTP, REST, and gRPC",
    "note": "REST describes resource interactions, HTTP carries messages and gRPC defines typed calls commonly transported over HTTP/2. Consider browser support, streaming and schema evolution.",
    "q": "Which contract would you expose to a browser and which to internal workers?",
    "lesson": [
      "Compare two ways to fetch a product",
      "An HTTP resource endpoint such as GET /products/42 can return JSON and use cache validators. A typed RPC might expose GetProduct with a generated request and response type. Both still need deadlines and error semantics. Binary encoding saves little if most latency comes from a slow query.",
      "A browser-facing JSON API is easy to inspect and cache. Controlled internal clients may prefer generated gRPC interfaces for streaming or strict types. Keep one format throughout if the extra translation adds little."
    ],
    "exercise": [
      "Prevent lost updates over HTTP",
      "Two editors fetch document revision 7. One saves first. Specify how the second can detect the conflict using an HTTP validator and how the UI should recover.",
      "Return a strong ETag for revision 7 and require If-Match on updates. Change the validator after the first successful write. A stale precondition can return 412. Fetch the latest revision, show the conflicting edit and resubmit only after reconciling changes."
    ],
    "resources": [
      [
        "Layer 4 and layer 7 balancing with HAProxy",
        "https://www.youtube.com/watch?v=aKMLgFVxZYk"
      ],
      [
        "MDN • HTTP reference",
        "https://developer.mozilla.org/en-US/docs/Web/HTTP"
      ],
      [
        "gRPC • Core concepts and call lifecycle",
        "https://grpc.io/docs/what-is-grpc/core-concepts/"
      ]
    ]
  },
  {
    "id": 16,
    "slug": "tcp-vs-udp",
    "title": "TCP vs UDP",
    "note": "TCP delivers an ordered byte stream and retransmits losses. UDP preserves datagram boundaries and leaves delivery guarantees to the application.",
    "q": "When is a fresh position update more useful than a retransmitted old one?",
    "lesson": [
      "Decide what must arrive in order",
      "A game sends positions numbered 41, 42 and 43. If 42 is lost, an ordered TCP stream waits for the missing bytes before exposing later bytes. With datagrams the application can accept 43 immediately and discard a delayed 42. It must still manage congestion and loss.",
      "For a moving avatar, position 43 replaces 42. A purchase or inventory change cannot safely disappear in the same way. Give such operations reliable delivery and duplicate protection."
    ],
    "exercise": [
      "Estimate the bandwidth-delay product",
      "A connection has a 100 Mb/s bottleneck and an 80 ms round trip. Estimate how much unacknowledged data must be in flight to fully use the path. What would a 250 KB window limit imply?",
      "The path holds 100 million × 0.08 = 8 million bits, or 1 MB. With a 250 KB effective window, the rough ceiling is 250 KB / 0.08 s = 25 Mb/s. Congestion control and retransmissions may lower actual throughput."
    ],
    "resources": [
      [
        "Layer 4 and layer 7 balancing with HAProxy",
        "https://www.youtube.com/watch?v=aKMLgFVxZYk"
      ],
      [
        "MDN • WebSockets",
        "https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API"
      ],
      [
        "MDN • HTTP reference",
        "https://developer.mozilla.org/en-US/docs/Web/HTTP"
      ]
    ]
  },
  {
    "id": 17,
    "slug": "api-gateway-vs-load-balancer",
    "title": "API gateway vs load balancer",
    "note": "A gateway applies API policies such as authentication and quotas. A balancer distributes work across healthy targets. One proxy may perform both roles.",
    "q": "Where should a per-account quota run if the fleet has twenty replicas?",
    "lesson": [
      "Locate a shared policy",
      "A client has a quota of 100 calls per minute. Twenty servers each allowing 100 locally could admit 2,000. Authenticate once and key a shared atomic counter by account and time window. For very high rates, allocate bounded portions of the quota to individual gateways.",
      "Check after identifying the account and before costly downstream work. Several gateway replicas must coordinate the allowance. A coarse network limit can also protect the authentication step."
    ],
    "exercise": [
      "Compare central and local quotas",
      "Five gateway instances each receive 20 tokens from a shared 100-token allocation. One gets 80 simultaneous requests and the others receive none. How many succeed without a refill? What could improve utilization?",
      "Only 20 succeed while 80 granted tokens sit unused elsewhere. Smaller leases, on-demand reallocation or a shared atomic counter improve utilization but add coordination traffic. Unused grants must expire or be returned before they are safely reissued."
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
        "MDN • HTTP reference",
        "https://developer.mozilla.org/en-US/docs/Web/HTTP"
      ],
      [
        "NGINX • HTTP load balancing",
        "https://docs.nginx.com/nginx/admin-guide/load-balancer/http-load-balancer/"
      ]
    ]
  },
  {
    "id": 18,
    "slug": "load-balancers",
    "title": "Load balancers",
    "note": "Round robin suits similar requests. Least outstanding requests can help when durations vary. Stop assigning new work before draining an instance.",
    "q": "How would persistent connections affect an even distribution?",
    "lesson": [
      "Balance connections or requests",
      "Four persistent connections land evenly on two backends. One carries 900 requests per second and the other three carry ten each. Connection counts look balanced while request rates differ sharply. A proxy that understands the application protocol can route individual requests when semantics permit.",
      "A persistent connection can pin heavy traffic to one target. Compare in-flight requests and latency per host, drain gradually and use request-level balancing where possible. Existing live streams generally stay attached."
    ],
    "exercise": [
      "Exercise graceful draining",
      "An instance has 30 short requests and two long-lived sockets during a deployment. Write a safe retirement sequence and define what happens when the deadline is reached.",
      "Stop advertising readiness, allow routing changes to propagate and reject new work. Finish short requests and signal sockets to reconnect with resume cursors. At the deadline close remaining connections. Count interrupted operations and ensure retries cannot duplicate writes."
    ],
    "resources": [
      [
        "Layer 4 and layer 7 balancing with HAProxy",
        "https://www.youtube.com/watch?v=aKMLgFVxZYk"
      ],
      [
        "MDN • HTTP reference",
        "https://developer.mozilla.org/en-US/docs/Web/HTTP"
      ],
      [
        "NGINX • HTTP load balancing",
        "https://docs.nginx.com/nginx/admin-guide/load-balancer/http-load-balancer/"
      ]
    ]
  },
  {
    "id": 19,
    "slug": "consistent-hashing-load-balancing",
    "title": "Consistent-hashing load balancing",
    "note": "Hash a stable routing key onto a ring of backends. Adding a node moves only part of the keyspace, preserving most cache affinity.",
    "q": "What happens when a single tenant generates half the traffic?",
    "lesson": [
      "Walk a hash ring",
      "Put servers at positions 10, 50 and 90 on a ring from 0 to 99. A hash of 35 routes clockwise to 50. Adding a server at 40 redirects keys in (10,40] while 45 still routes to 50. Several virtual positions per host smooth uneven spacing.",
      "A single tenant key still lands on one server. Split by a secondary key such as document ID if requests are independent, or replicate read-only hot objects. Virtual nodes alone cannot split one key."
    ],
    "exercise": [
      "Measure remapping after a resize",
      "For integer hashes 0 through 11, compare hash modulo 3 with hash modulo 4. Count unchanged assignments. Why does this matter for a distributed cache?",
      "Only 0, 1 and 2 keep their original bucket. Nine of twelve move, temporarily cooling most of the cache. A balanced consistent ring adding a fourth equal node aims to move roughly one quarter. Actual movement depends on placement and skew."
    ],
    "resources": [
      [
        "Consistent hashing explained",
        "https://www.youtube.com/watch?v=zaRkONvyGr8"
      ],
      [
        "NGINX • HTTP load balancing",
        "https://docs.nginx.com/nginx/admin-guide/load-balancer/http-load-balancer/"
      ],
      [
        "Amazon • Dynamo paper (PDF)",
        "https://www.allthingsdistributed.com/files/amazon-dynamo-sosp2007.pdf"
      ]
    ]
  },
  {
    "id": 20,
    "slug": "event-contracts",
    "title": "Event contracts",
    "note": "Give events a stable ID, schema version, entity key and occurrence time. Add optional fields before requiring new consumers to depend on them.",
    "q": "Could an older consumer still process a replay after a schema change?",
    "lesson": [
      "Evolve an event without breaking readers",
      "Version one sends order ID and total in cents. Version two adds optional currency. New readers need a documented interpretation for old events. Old readers must tolerate unknown fields. Changing the meaning of total from cents to dollars would silently corrupt existing consumers.",
      "Only if the reader tolerates new fields and required fields retain their meaning. Test archived messages against new code and new messages against the oldest supported reader before release."
    ],
    "exercise": [
      "Handle out-of-order events",
      "Product 42 emits revision 10, then revision 11. A consumer receives 11, 10, 11. Decide how to process the stream when payloads contain full snapshots and when they contain only deltas.",
      "For full snapshots, store revision 11 and discard older or equal versions. Deltas may require revision 10 first. Buffer gaps, fetch missing events or rebuild from a snapshot. An event ID suppresses duplicates but cannot restore missing dependencies."
    ],
    "resources": [
      [
        "MIT 6.824 • Introduction to distributed systems",
        "https://www.youtube.com/watch?v=cQP8WApzIQQ"
      ],
      [
        "How Kafka works • Apache Kafka fundamentals",
        "https://www.youtube.com/watch?v=jY02MB-sz8I"
      ],
      [
        "gRPC • Core concepts and call lifecycle",
        "https://grpc.io/docs/what-is-grpc/core-concepts/"
      ],
      [
        "Protocol Buffers • Updating a message type",
        "https://protobuf.dev/programming-guides/proto3/"
      ]
    ]
  },
  {
    "id": 21,
    "slug": "retries-timeouts-idempotency",
    "title": "Retries, timeouts, and idempotency",
    "note": "A timeout leaves the outcome uncertain. Bound retries by a deadline, add randomized delay and persist an idempotency key with the effect.",
    "q": "How can a payment API return the original result after losing a response?",
    "lesson": [
      "Recover a missing reply",
      "A processor charges $25 but the network drops its response. Persist the operation ID before calling it. Reuse that ID at the processor and reconcile the remote result on retry. A second local write alone cannot prove what happened remotely. Set a total deadline across attempts.",
      "Look up the key within the customer’s scope. Return the stored result for a completed operation. For an unknown outcome, query the processor or reuse its idempotency mechanism before issuing any new charge."
    ],
    "exercise": [
      "Bound retry multiplication",
      "A gateway, service and client library each allow three total attempts per incoming operation. Calculate the worst-case number of calls to a failing database and propose a safer policy.",
      "Three nested attempt loops can generate 3³ = 27 database calls for one request. Assign retry ownership to one layer, bound it by an end-to-end deadline and apply randomized backoff. Retry only failures whose outcomes can be safely repeated."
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
        "gRPC • Core concepts and call lifecycle",
        "https://grpc.io/docs/what-is-grpc/core-concepts/"
      ],
      [
        "AWS Builders’ Library • Timeouts, retries and jitter",
        "https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/"
      ]
    ]
  },
  {
    "id": 22,
    "slug": "batching",
    "title": "Batching",
    "note": "Amortize fixed overhead by sending several records together. Flush on either a size threshold or a maximum wait so quiet streams still progress.",
    "q": "How do you retry three failed items from a batch of a hundred?",
    "lesson": [
      "Bound the waiting time",
      "A remote call costs 5 ms of fixed overhead plus 0.1 ms per item. A hundred serial calls cost roughly 510 ms. One batch costs about 15 ms plus time spent filling the batch. Flush after 100 items or 10 ms, whichever comes first.",
      "Return an outcome keyed by item ID. Retry only transient failures, preserving the three original IDs. Permanent validation failures go back to the caller. For an ambiguous whole-batch timeout, deduplicate all replays."
    ],
    "exercise": [
      "Quantify batching latency",
      "Events arrive evenly at 100 per second. A batch flushes at 50 events with no timer. Estimate the first event’s wait and the average wait. What changes with a 100 ms timer?",
      "Fifty events span 49 intervals of 10 ms. The first waits 490 ms and the average waits 245 ms. A timer started by the first item caps the normal fill wait near 100 ms but produces smaller batches and more network calls."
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
        "gRPC • Core concepts and call lifecycle",
        "https://grpc.io/docs/what-is-grpc/core-concepts/"
      ]
    ]
  },
  {
    "id": 23,
    "slug": "backpressure",
    "title": "Backpressure",
    "note": "Propagate downstream limits upstream with bounded buffers or explicit credits. Pause intake when workers cannot drain the queue.",
    "q": "What stops a slow subscriber from filling a broker’s memory?",
    "lesson": [
      "Use a finite buffer",
      "A producer emits 800 items/s while a consumer drains 500. A 3,000-item buffer fills in ten seconds. Doubling memory buys ten more seconds. A credit protocol lets the receiver grant capacity as work finishes. Once credits run out, the sender must slow down or decline work.",
      "Limit unacknowledged deliveries and enforce a backlog policy. For durable events spill to bounded storage or throttle producers. For replaceable status updates keep only the newest value per key."
    ],
    "exercise": [
      "Distinguish slow and stalled consumers",
      "A client can accept 20 messages at a time. After receiving them it acknowledges only 12. How much more can the producer send under a credit scheme? Describe recovery if acknowledgments stop.",
      "Eight messages remain outstanding, leaving 12 free slots. Send at most 12 more. If progress stops, suspend sending, evict the connection after a deadline and resume from a durable cursor when possible. A memory cap should include bytes as well as message counts."
    ],
    "resources": [
      [
        "Layer 4 and layer 7 balancing with HAProxy",
        "https://www.youtube.com/watch?v=aKMLgFVxZYk"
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
        "AWS Builders’ Library • Timeouts, retries and jitter",
        "https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/"
      ]
    ]
  },
  {
    "id": 24,
    "slug": "tail-latency",
    "title": "Tail latency",
    "note": "A request waiting for many branches inherits the slowest delay. With 100 independent calls each having a 1% chance of being slow, roughly 63% of requests hit a slow call.",
    "q": "Which optional branch can return a partial answer?",
    "lesson": [
      "Budget the slowest dependency",
      "A homepage waits for ten independent calls. If each finishes on time with probability 0.99, all ten finish on time with probability 0.99 raised to ten, about 90.4%. Shared infrastructure can correlate delays, so measure complete requests as well as individual calls.",
      "Return the product and its verified price without the recommendation carousel when its deadline expires. Never infer a successful payment or available stock from a missing response."
    ],
    "exercise": [
      "Evaluate hedged reads",
      "A replica usually answers in 15 ms. Two percent of requests exceed 80 ms. A duplicate read goes to another replica at 80 ms. Estimate added attempts for 50,000 requests and identify one failure mode.",
      "About 1,000 additional attempts occur. Return the first acceptable result and cancel remaining work when supported. If the replicas share a saturated dependency, duplication increases its load and may make the tail worse. Apply a budget and measure useful wins."
    ],
    "resources": [
      [
        "MIT 6.824 • Introduction to distributed systems",
        "https://www.youtube.com/watch?v=cQP8WApzIQQ"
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
  },
  {
    "id": 25,
    "slug": "load-shedding",
    "title": "Load shedding",
    "note": "Reject excess work early while reserving capacity for essential operations. Bound queues so stale requests cannot consume all workers.",
    "q": "During overload, should recommendations compete with order confirmation?",
    "lesson": [
      "Preserve useful capacity",
      "A service can finish 1,000 requests/s but receives 1,500. Queuing the extra 500 every second soon makes even healthy calls miss their deadlines. Reserve a worker pool for confirmations, reject excess optional traffic early and signal when clients should retry.",
      "Give confirmations priority. Serve cached suggestions or omit them during overload. Shed optional work before it acquires database connections, and add jitter to retries so recovering traffic does not arrive all at once."
    ],
    "exercise": [
      "Define a shedding rule",
      "You have 120 worker slots and need at least 40 for payment confirmations. Search traffic currently occupies 105. Explain why a priority queue alone may fail to protect confirmations.",
      "Priority controls which waiting job runs next, but existing searches already occupy workers. Cap search concurrency at 80 or isolate a confirmation pool. Bound queue age, reject stale optional work and measure completion latency independently for each class."
    ],
    "resources": [
      [
        "MIT 6.824 • Introduction to distributed systems",
        "https://www.youtube.com/watch?v=cQP8WApzIQQ"
      ],
      [
        "Layer 4 and layer 7 balancing with HAProxy",
        "https://www.youtube.com/watch?v=aKMLgFVxZYk"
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
