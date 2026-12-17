registerModule(17, [
  {
    "id": 195,
    "slug": "case-instagram-early-architecture",
    "title": "Case: Instagram's first architecture",
    "note": "Consider an early photo network with a small team. Keep metadata and relationship queries in a relational store, offload image bytes and move thumbnail work to a queue. Scale the measured bottleneck first.",
    "q": "Which metric would justify sharding the social graph?",
    "lesson": [
      "Study a small team’s scaling choices",
      "Instagram’s early engineering account describes growing to more than 14 million users with a small team. Study the separation between application requests, persistent metadata and media delivery. In a practice design, measure the cost of each path separately. If 95% of transfer volume comes from images, moving media delivery to an edge cache can help even when database CPU is already low.",
      "Look for sustained primary write or storage pressure after query tuning and vertical scaling. Measure lock contention and load by proposed shard key. Sharding may leave a single hot record just as overloaded while making cross-user queries more expensive."
    ],
    "exercise": [
      "Revisit an early scaling decision",
      "Practice scenario: app CPU averages 35%, image delivery uses most outbound traffic and profile reads account for 70% of database queries. Choose two measurements before proposing database sharding.",
      "Measure origin image bytes and cacheability, then inspect profile query latency, repeated read patterns and database saturation. An edge cache may relieve bandwidth while indexed lookups or replica reads relieve metadata pressure. Those bottlenecks can be independent. Avoid inferring historical measurements from this scenario."
    ],
    "resources": [
      [
        "Scaling Instagram with Mike Krieger",
        "https://www.youtube.com/watch?v=OThmcAHzJk0"
      ],
      [
        "Instagram Engineering · What Powers Instagram",
        "https://medium.com/instagram-engineering/what-powers-instagram-hundreds-of-instances-dozens-of-technologies-adf2e22da2ad"
      ]
    ]
  },
  {
    "id": 196,
    "slug": "case-stripe-idempotency-keys",
    "title": "Case: Stripe's idempotency keys",
    "note": "Trace a charge whose response disappears in transit. Bind the operation key to the caller and request parameters and retain its outcome. A matching retry can recover that outcome without charging twice.",
    "q": "What happens when two matching requests arrive concurrently?",
    "lesson": [
      "Study a retry contract",
      "Stripe documents storing an idempotent result after execution begins and checking that later requests with the same key have matching parameters. Consider a checkout that loses its first response. The client retries the same operation key, allowing the service to recognize that attempt. A different order must receive a different key. Record the relationship between your durable order and the provider operation.",
      "A request conflicting with an in-progress operation can fail before execution and does not get a stored result for that conflict. Retry the same key after the first attempt settles. Do not assume every simultaneous caller immediately receives a successful result."
    ],
    "exercise": [
      "Separate a retry from a new purchase",
      "A user submits a $40 order, loses the response, changes the cart to $45 and tries again. Decide what should happen to the first operation key and when a new one is appropriate.",
      "Reconcile the $40 attempt with its original key and unchanged parameters. The edited order is a different intent, requiring a new key once the earlier outcome is understood. Keep a durable mapping from each checkout attempt to the corresponding processor operation."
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
        "Stripe Docs · Idempotent requests",
        "https://docs.stripe.com/api/idempotent_requests"
      ]
    ]
  },
  {
    "id": 197,
    "slug": "case-discord-message-storage",
    "title": "Case: how Discord stores trillions of messages",
    "note": "For a chat history workload, group messages by channel and time bucket. Bound partition size, coalesce identical reads and track the busiest channels separately from the fleet average.",
    "q": "How would a sudden announcement affect the newest bucket?",
    "lesson": [
      "Study a hot chat partition",
      "Discord describes placing data services between the API and ScyllaDB. They combine concurrent reads of the same data into one database operation. Suppose 5,000 readers request an identical message while the first lookup is still running. One in-flight lookup can serve many waiting callers within a coordination scope. This helps even when long-lived caching would be too stale.",
      "An announcement concentrates reads on the latest channel data. Coalesce identical lookups, bound outstanding work and distribute requests for the same key to the same coordination point. Different queries still cost separate work, so watch per-partition latency."
    ],
    "exercise": [
      "Quantify the scope of request coalescing",
      "Practice scenario: 12,000 simultaneous requests for one message reach 40 data-service processes. Each process merges identical concurrent lookups locally. Estimate backend calls for even distribution versus stable key routing.",
      "If every request overlaps within its process, local coalescing produces about 40 calls. Routing the same key to one process can reduce this to one per overlapping wave. Guard against a hot process, restrict sharing to identical authorized data and bound the waiters."
    ],
    "resources": [
      [
        "Apache Kafka • Partitions explained",
        "https://www.youtube.com/watch?v=ffg3czD26A0"
      ],
      [
        "Discord Engineering · How Discord Stores Trillions of Messages",
        "https://discord.com/blog/how-discord-stores-trillions-of-messages"
      ]
    ]
  },
  {
    "id": 198,
    "slug": "case-amazon-dynamo",
    "title": "Case: Amazon Dynamo, the paper",
    "note": "Dynamo illustrates availability-oriented replication. Use a preference list for placement, hinted handoff for temporarily missing replicas and version histories to identify concurrent values.",
    "q": "How should two disconnected edits to a shopping cart be reconciled?",
    "lesson": [
      "Resolve a conflict in Dynamo",
      "The original Dynamo paper describes accepting updates during failures and reconciling divergent versions. Start with a cart containing tea. One disconnected writer adds coffee while another removes tea and adds milk. Neither version includes the other’s changes. A union retains both new products but also brings tea back. Version information can detect the conflict without knowing the shopper’s intentions.",
      "Choose merge semantics for the product. A union prioritizes preserving additions. To honor observed removals, keep explicit operations or uniquely tagged additions and removal records. Define what happens when a customer adds the same product again concurrently."
    ],
    "exercise": [
      "Test a Dynamo-style quorum assumption",
      "A system uses three preferred replicas, writes to two and reads from two. Show why a read and write set must overlap in a fixed three-node set. Then consider temporary fallback nodes during a partition.",
      "Any two subsets of two among three share a member. If a write uses fallback nodes outside the preferred set, a later two-node read of the preferred set can miss it. Reconciliation and hinted handoff matter. Set intersection alone also does not resolve concurrent values."
    ],
    "resources": [
      [
        "MIT 6.824 • Introduction to distributed systems",
        "https://www.youtube.com/watch?v=cQP8WApzIQQ"
      ],
      [
        "Consistent hashing explained",
        "https://www.youtube.com/watch?v=zaRkONvyGr8"
      ],
      [
        "Amazon · Dynamo research paper (PDF)",
        "https://www.allthingsdistributed.com/files/amazon-dynamo-sosp2007.pdf"
      ]
    ]
  },
  {
    "id": 199,
    "slug": "case-gitlab-database-incident",
    "title": "Case: GitLab’s database incident",
    "note": "Use the database loss incident as a recovery drill. Inventory independent backups, validate the newest usable restore point and time a full recovery. Replication can propagate accidental deletion.",
    "q": "What evidence proves a nightly backup can restore a usable service?",
    "lesson": [
      "Turn a postmortem into a restore exercise",
      "GitLab reported restoring from a database copy roughly six hours old after its 2017 incident. Consider a team with a 15-minute loss objective. A six-hour-old copy alone leaves a gap 24 times that target. A usable chain of later log records could close the gap. Check recovery time independently from how recent the data is.",
      "Restore into an isolated environment, replay available logs, run application reads and consistency checks and record the newest recovered transaction and elapsed recovery time. Alert on failed drills and stale recovery points. A successful scheduled job alone proves very little."
    ],
    "exercise": [
      "Grade a recovery drill",
      "Practice scenario: a backup job reports success every night, but the newest restoreable copy is 36 hours old. A full restore takes five hours against a one-hour loss target and a two-hour recovery target. Quantify both gaps.",
      "The data-loss exposure exceeds the target by 35 hours and the restore duration exceeds its target by three hours. Assign separate fixes for archive freshness and restoration speed. Close the incident only after a timed isolated drill proves both requirements with a usable application."
    ],
    "resources": [
      [
        "CMU • Logging and recovery",
        "https://www.youtube.com/watch?v=a5eLzRN8OnA"
      ],
      [
        "SREcon • Service levels and error budgets",
        "https://www.youtube.com/watch?v=iOoxtpVBQ4I"
      ],
      [
        "PostgreSQL • Continuous archiving and recovery",
        "https://www.postgresql.org/docs/current/continuous-archiving.html"
      ],
      [
        "Google SRE • Managing incidents",
        "https://sre.google/sre-book/managing-incidents/"
      ],
      [
        "GitLab · Database incident report",
        "https://about.gitlab.com/blog/gitlab-dot-com-database-incident/"
      ]
    ]
  }
]);
