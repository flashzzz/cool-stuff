registerModule(3, [
  {
    "id": 39,
    "slug": "nosql-decision-boundaries",
    "title": "NoSQL decision boundaries",
    "note": "Choose a specialized store for a concrete access pattern. List the joins, cross-key transactions and secondary lookups the application must replace.",
    "q": "Which query becomes expensive if orders are keyed only by ID?",
    "lesson": [
      "Start with the query list",
      "Keying orders by order ID makes fetching one receipt cheap. Customer history then needs a second access path from customer and time to order IDs. If updates reach that view asynchronously, a new order may be temporarily absent. Document how the view is rebuilt.",
      "Listing one customer’s recent orders otherwise requires a scan. Add an indexed customer history view, or use a relational database if many changing access patterns need transactional secondary indexes."
    ],
    "exercise": [
      "Price a secondary access path",
      "A key-value service has 2 million orders. A new dashboard requests the ten most recent orders by city. Compare scanning every key to maintaining a city-time projection. Include the cost of a customer correcting an address.",
      "A scan examines up to two million records per refresh. A city-time index seeks to a city and reads ten entries but adds writes. An address correction must remove the prior projection and insert the new one, with version checks to prevent late updates."
    ],
    "resources": [
      [
        "MIT 6.824 • Introduction to distributed systems",
        "https://www.youtube.com/watch?v=cQP8WApzIQQ"
      ],
      [
        "AWS • Making architecture decisions",
        "https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html"
      ],
      [
        "Discord • How Discord stores trillions of messages",
        "https://discord.com/blog/how-discord-stores-trillions-of-messages"
      ]
    ]
  },
  {
    "id": 40,
    "slug": "document-vs-key-value-stores",
    "title": "Document vs key-value stores",
    "note": "A key-value store retrieves opaque values by key. A document store can index nested fields but large documents make small updates more expensive.",
    "q": "Would you embed an unbounded comment history in a post?",
    "lesson": [
      "Set a document boundary",
      "A product’s title and dimensions are small and usually retrieved together. Comments grow without a fixed limit and arrive concurrently. Embedding them all enlarges the hot product record, increases contention and can exceed a document limit.",
      "Store comments separately, indexed by product and time. Embed a bounded preview only if the read savings justify refreshing it on edits and moderation."
    ],
    "exercise": [
      "Compare embedding with referencing",
      "A vendor name appears inside 30,000 product documents and changes weekly. Decide whether to keep it embedded, use a vendor reference or combine the two.",
      "A reference makes one write authoritative but adds a lookup on reads. A projection can embed a cached display name with a vendor revision and update it asynchronously. Use the current vendor record for operations where a stale legal or billing name is unacceptable."
    ],
    "resources": [
      [
        "Relational database design",
        "https://www.youtube.com/watch?v=9X7CpysEjEw"
      ],
      [
        "CMU • Database storage",
        "https://www.youtube.com/watch?v=DJ5u5HrbcMk"
      ],
      [
        "PostgreSQL • Constraints and data integrity",
        "https://www.postgresql.org/docs/current/ddl-constraints.html"
      ],
      [
        "Discord • How Discord stores trillions of messages",
        "https://discord.com/blog/how-discord-stores-trillions-of-messages"
      ]
    ]
  },
  {
    "id": 41,
    "slug": "columnar-vs-wide-column-stores",
    "title": "Columnar vs wide-column stores",
    "note": "Columnar files group values by column for analytical scans. Wide-column stores organize sparse rows around partition and clustering keys for targeted reads.",
    "q": "Which layout better serves a sum over one field across a billion events?",
    "lesson": [
      "Follow the bytes read",
      "Suppose an event row contains 100 equal-width fields. A columnar scan of amount can skip the other 99 before compression. In a wide-column layout, a key such as (device, day) and a timestamp clustering order make a device’s daily samples adjacent.",
      "Use the columnar layout for a sum over a billion amounts. It reads fewer irrelevant bytes and supports vectorized aggregation. Choose the keyed layout for repeated narrow device-history queries."
    ],
    "exercise": [
      "Calculate scan reduction",
      "An uncompressed analytical table contains 200 million rows, each with 40 eight-byte fields. Estimate the raw bytes for all fields versus a scan of three columns. What could reduce real savings?",
      "The full table holds 64 GB of field data. Three columns require 4.8 GB, roughly 13.3 times fewer bytes. Metadata, row reconstruction and predicates on additional columns change the ratio. Compression and row-group pruning may improve it."
    ],
    "resources": [
      [
        "CMU • Database storage",
        "https://www.youtube.com/watch?v=DJ5u5HrbcMk"
      ],
      [
        "Discord • How Discord stores trillions of messages",
        "https://discord.com/blog/how-discord-stores-trillions-of-messages"
      ],
      [
        "Apache Parquet • Columnar file layout",
        "https://parquet.apache.org/docs/file-format/"
      ]
    ]
  },
  {
    "id": 42,
    "slug": "graph-database-decision-boundary",
    "title": "Graph database decision boundary",
    "note": "Graph storage helps when repeated neighborhood traversal dominates. A simple follower list may need only a sorted edge table.",
    "q": "How many edges could a three-hop query visit from a popular account?",
    "lesson": [
      "Estimate traversal growth",
      "With 100 outgoing edges per node, a naive three-hop expansion considers up to 100 + 10,000 + 1,000,000 edge visits before accounting for overlap. An adjacency index makes each lookup cheap but does not remove the explosion.",
      "A highly connected starting node can exceed that estimate. Apply edge-type filters, track visited nodes, cap depth and set a work budget. Precompute frequent recommendations when freshness allows."
    ],
    "exercise": [
      "Plan a two-hop query",
      "Find friends of friends, excluding the starting user and direct friends. Each of 300 direct neighbors has 500 outgoing edges. Estimate edge visits and describe one practical limit.",
      "About 150,000 second-hop edges plus 300 initial edges may be inspected. Use a visited set, remove already connected users and accumulate mutual counts. Cap work around unusually high-degree nodes or serve a precomputed shortlist with a freshness timestamp."
    ],
    "resources": [
      [
        "CMU • Query planning and cost models",
        "https://www.youtube.com/watch?v=L8UUBH_ADRs"
      ],
      [
        "Discord • How Discord stores trillions of messages",
        "https://discord.com/blog/how-discord-stores-trillions-of-messages"
      ],
      [
        "Neo4j • Graph database concepts",
        "https://neo4j.com/docs/getting-started/appendix/graphdb-concepts/"
      ]
    ]
  },
  {
    "id": 43,
    "slug": "sharding-and-partitioning",
    "title": "Sharding and partitioning",
    "note": "Partition around the key that keeps common operations local. Hashing spreads keys while ranges preserve locality for scans.",
    "q": "Which queries must contact every shard if you partition by customer?",
    "lesson": [
      "Pick the partition key",
      "Hash customer ID into 64 partitions. Customer purchases and refunds stay together, so a single customer history query contacts one owner. A sales report across all customers may contact all 64. A secondary reporting pipeline can absorb that fan-out.",
      "Global totals, top products and lookups by order ID alone may scatter. Encode a routing hint in an order ID or maintain a lookup table when that path is frequent."
    ],
    "exercise": [
      "Separate logical and physical shards",
      "You own four servers and expect eight next year. Compare customer_hash modulo server_count with 1,024 stable logical buckets assigned through a placement map.",
      "A fixed bucket number survives changes to the server count. Move selected buckets, catch up writes and atomically change their map entries. Clients need map refresh and stale-owner handling, but unrelated customers keep their existing placement."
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
        "Amazon • Dynamo paper (PDF)",
        "https://www.allthingsdistributed.com/files/amazon-dynamo-sosp2007.pdf"
      ],
      [
        "Discord • How Discord stores trillions of messages",
        "https://discord.com/blog/how-discord-stores-trillions-of-messages"
      ]
    ]
  },
  {
    "id": 44,
    "slug": "hot-partitions",
    "title": "Hot partitions",
    "note": "Track load by key as well as by machine. Split a popular counter into independent buckets and sum them at read time.",
    "q": "How does adding buckets change the cost of a read?",
    "lesson": [
      "Split a celebrity counter",
      "One key receives 80,000 increments/s. Spread independent increments uniformly across 16 subkeys to target about 5,000 per subkey per second. Distribute the subkeys across physical partitions and check actual skew. Retried events still need duplicate control.",
      "An exact read now sums 16 values, possibly from different moments. A materialized total refreshed every few seconds makes reads cheap if bounded staleness is acceptable."
    ],
    "exercise": [
      "Detect skew hidden by averages",
      "Eight partitions receive 80,000 requests/s in total. One receives 38,000 and each can sustain 15,000. Calculate average and hottest utilization. Would adding idle partitions alone solve this?",
      "Average load is 10,000, roughly 67% of per-partition capacity. The hot partition reaches 253%. Extra partitions help only if work moves. Identify dominant keys and split, replicate or aggregate their work."
    ],
    "resources": [
      [
        "Consistent hashing explained",
        "https://www.youtube.com/watch?v=zaRkONvyGr8"
      ],
      [
        "Apache Kafka • Partitions explained",
        "https://www.youtube.com/watch?v=ffg3czD26A0"
      ],
      [
        "Google SRE • Handling overload",
        "https://sre.google/sre-book/handling-overload/"
      ],
      [
        "Amazon • Dynamo paper (PDF)",
        "https://www.allthingsdistributed.com/files/amazon-dynamo-sosp2007.pdf"
      ]
    ]
  },
  {
    "id": 45,
    "slug": "consistent-hashing",
    "title": "Consistent hashing",
    "note": "Place keys and virtual nodes in the same hash space. Each key belongs to the next node clockwise, wrapping at the end.",
    "q": "Which keys move when a node joins between two neighbors?",
    "lesson": [
      "Move ownership on a ring",
      "Place A at 20, B at 60 and C at 90. Keys route clockwise. Adding D at 45 gives it the range above 20 through 45, formerly served by B. Copy that range and capture updates before publishing the new owner.",
      "Only keys in the new node’s predecessor-to-node interval move in this simple ring. With virtual nodes several smaller ranges move. Replication also changes which machines hold secondary copies."
    ],
    "exercise": [
      "Preserve independent replicas",
      "A ring’s next three virtual positions belong to machines A, A and B. The policy requires three physical copies in independent racks. Construct a safer selection algorithm.",
      "Walk clockwise and skip already selected machines and disallowed failure domains until three eligible owners are found. If the ring lacks enough racks, expose the degraded condition explicitly instead of counting virtual nodes as independent protection."
    ],
    "resources": [
      [
        "Consistent hashing explained",
        "https://www.youtube.com/watch?v=zaRkONvyGr8"
      ],
      [
        "Amazon • Dynamo paper (PDF)",
        "https://www.allthingsdistributed.com/files/amazon-dynamo-sosp2007.pdf"
      ]
    ]
  },
  {
    "id": 46,
    "slug": "distributed-id-generation",
    "title": "Distributed ID generation",
    "note": "Local random IDs avoid coordination. Allocated ranges provide compact numbers but require safe assignment and recovery.",
    "q": "Can two disconnected regions create records without sharing a counter?",
    "lesson": [
      "Generate IDs during disconnection",
      "Give region A a durable prefix 01 and B prefix 02. Append a locally unique counter. The regions can issue IDs offline if their counters never roll back or overlap. Random identifiers avoid prefix coordination but offer probabilistic uniqueness.",
      "Yes. Use sufficiently random IDs or independently allocated namespaces with durable local state. Neither approach automatically establishes a single global creation order."
    ],
    "exercise": [
      "Estimate random collisions",
      "Approximate collision probability for one million uniformly random 64-bit IDs using n(n−1)/(2 × 2⁶⁴). What happens if the allocation grows to a billion IDs?",
      "One million gives about 2.7 × 10⁻⁸. One billion gives an expected collision-pair count near 0.027, or roughly a 2.67% chance of at least one collision under the birthday approximation. Increase the bit width and enforce uniqueness where possible."
    ],
    "resources": [
      [
        "Distributed IDs • Twitter Snowflake",
        "https://www.youtube.com/watch?v=2Qahk7P0U9U"
      ],
      [
        "Design a URL shortener • System design interview",
        "https://www.youtube.com/watch?v=qSJAvd5Mgio"
      ],
      [
        "PostgreSQL • Sequence functions",
        "https://www.postgresql.org/docs/current/functions-sequence.html"
      ],
      [
        "IETF • UUID fields and layouts",
        "https://www.rfc-editor.org/rfc/rfc9562.html"
      ]
    ]
  },
  {
    "id": 47,
    "slug": "uuid-objectid-and-snowflake",
    "title": "UUID, ObjectId, and Snowflake",
    "note": "Random UUIDs spread inserts, ObjectIds include a timestamp and Snowflake-style integers encode time and worker identity. Sortability varies by format.",
    "q": "Which identifier would make creation times visible to clients?",
    "lesson": [
      "Inspect what an ID reveals",
      "A random UUIDv4 has no time ordering. UUIDv7 puts a millisecond timestamp first. A typical ObjectId begins with seconds, and a Snowflake-like value carries time and worker fields. Sorted keys can improve locality but concentrate writes on a hot range.",
      "Time-prefixed formats expose approximate creation time. Random public IDs reduce that leakage. Regardless of format, check access rights for every lookup."
    ],
    "exercise": [
      "Estimate index key cost",
      "Compare a billion eight-byte keys with a billion 16-byte keys. What happens if five additional indexes also carry a copy of the primary key?",
      "The raw primary key difference is 8 GB. Across six copies that becomes 48 GB before page overhead or compression. Some engines use physical row locators instead, so examine the engine’s secondary-index representation before applying this estimate."
    ],
    "resources": [
      [
        "Distributed IDs • Twitter Snowflake",
        "https://www.youtube.com/watch?v=2Qahk7P0U9U"
      ],
      [
        "CMU • Database storage",
        "https://www.youtube.com/watch?v=DJ5u5HrbcMk"
      ],
      [
        "Discord • How Discord stores trillions of messages",
        "https://discord.com/blog/how-discord-stores-trillions-of-messages"
      ],
      [
        "IETF • UUID fields and layouts",
        "https://www.rfc-editor.org/rfc/rfc9562.html"
      ]
    ]
  },
  {
    "id": 48,
    "slug": "snowflake-id-design",
    "title": "Snowflake ID design",
    "note": "Divide bits among time, worker and sequence. A 12-bit sequence permits 4,096 values per worker per tick before waiting for another tick.",
    "q": "How do you prevent two live workers from sharing an ID?",
    "lesson": [
      "Budget a 64-bit identifier",
      "Reserve one sign bit, 41 timestamp bits in milliseconds, ten worker bits and 12 sequence bits. That allows 1,024 workers and about 69.7 years from a custom epoch. If a worker exhausts its sequence, wait for the next tick instead of wrapping.",
      "Allocate worker IDs through a coordinated registry. Prevent overlapping leases and make an expired worker stop generating IDs. Guard against clock rollback and reuse of a timestamp range after restart."
    ],
    "exercise": [
      "Handle clock rollback",
      "A generator issued IDs through timestamp 9000. After a clock correction its local reading is 8996. The process also restarts with its sequence counter at zero. Design a safe restart.",
      "Persist an upper timestamp reservation or obtain a fresh unique worker generation. If reusing the same worker, delay issuance until the safe timestamp boundary passes or use a carefully bounded logical clock. Resetting only the counter risks duplicate IDs."
    ],
    "resources": [
      [
        "Distributed IDs • Twitter Snowflake",
        "https://www.youtube.com/watch?v=2Qahk7P0U9U"
      ],
      [
        "Design a URL shortener • System design interview",
        "https://www.youtube.com/watch?v=qSJAvd5Mgio"
      ],
      [
        "IETF • UUID fields and layouts",
        "https://www.rfc-editor.org/rfc/rfc9562.html"
      ],
      [
        "Lamport • Time, clocks and event ordering (PDF)",
        "https://lamport.azurewebsites.net/pubs/time-clocks.pdf"
      ]
    ]
  },
  {
    "id": 49,
    "slug": "clock-skew-and-id-ordering",
    "title": "Clock skew and ID ordering",
    "note": "Wall clocks can drift or jump backwards. A timestamp prefix gives approximate chronology while a committed log position orders changes within a partition.",
    "q": "Can a larger ID prove that its writer observed an earlier update?",
    "lesson": [
      "Separate time from order",
      "Writer A’s clock runs 500 ms fast. B receives A’s update and generates an ID 100 ms later on an accurate clock. Its ID can sort before A’s despite causally following it. Clock synchronization reduces but cannot eliminate this ambiguity.",
      "No. Use a version dependency, a causal clock or an ordered commit log within the relevant scope. A timestamp alone says nothing about what data a process actually read."
    ],
    "exercise": [
      "Design a tie-breaker",
      "Two independently generated events share a millisecond timestamp. A feed needs identical ordering on every device. A billing ledger needs authoritative transaction order. Should both use the same rule?",
      "For a stable feed use a unique ID as a secondary sort key. That order is reproducible but may be arbitrary. For ledger ordering use a durable sequence assigned by the authoritative transaction process within the required accounting scope."
    ],
    "resources": [
      [
        "Distributed IDs • Twitter Snowflake",
        "https://www.youtube.com/watch?v=2Qahk7P0U9U"
      ],
      [
        "Lamport • Time, clocks and ordering",
        "https://www.youtube.com/watch?v=nfRouGH0oMg"
      ],
      [
        "IETF • UUID fields and layouts",
        "https://www.rfc-editor.org/rfc/rfc9562.html"
      ],
      [
        "Lamport • Time, clocks and event ordering (PDF)",
        "https://lamport.azurewebsites.net/pubs/time-clocks.pdf"
      ]
    ]
  },
  {
    "id": 50,
    "slug": "keyset-pagination",
    "title": "Keyset pagination",
    "note": "Use the last sort key and a unique tie-breaker as the cursor. For descending order fetch tuples smaller than the previous final tuple.",
    "q": "How do you avoid skipping records with identical timestamps?",
    "lesson": [
      "Page through tied timestamps",
      "Rows sorted by descending (time,id) are (12,9), (12,8), (12,7), (11,6). After the first two, request WHERE (time,id) < (12,8) with the same ordering. This returns (12,7) before (11,6) even if newer rows were inserted.",
      "Include the unique ID in both ordering and cursor. A time-only cursor using less-than would skip (12,7). Mutable sort keys still require a snapshot for a perfectly stable export."
    ],
    "exercise": [
      "Test a changing sort key",
      "The first page ends at price $20. Before page two loads, a $30 product moves to $15 and a previously shown $10 product moves to $25. What goes wrong with ascending price pagination?",
      "The first product moves behind the cursor and can disappear. The second moves ahead and can repeat. A unique tie-breaker solves equal prices only. Use a snapshot for stable exports or document live behavior and deduplicate in a browsing UI."
    ],
    "resources": [
      [
        "CMU • B+ tree indexes",
        "https://www.youtube.com/watch?v=scUtG_6M_lU"
      ],
      [
        "PostgreSQL • Indexes",
        "https://www.postgresql.org/docs/current/indexes.html"
      ],
      [
        "Discord • How Discord stores trillions of messages",
        "https://discord.com/blog/how-discord-stores-trillions-of-messages"
      ]
    ]
  },
  {
    "id": 51,
    "slug": "bloom-filters",
    "title": "Bloom filters",
    "note": "Set several hashed bits per inserted key. A missing bit rules out membership, while a full match requires verification. More inserted keys increase false positives.",
    "q": "Why is clearing a shared bit unsafe on deletion?",
    "lesson": [
      "Work through a false positive",
      "Imagine eight bits. Key A sets 1 and 5, B sets 2 and 5. An absent C hashing to 1 and 2 tests positive. A D hashing to 3 and 5 is definitely absent because bit 3 is clear. Always verify a positive in the underlying store.",
      "Clearing bit 5 to remove A would make B appear absent. Rebuild the filter or use a counting variant whose counters track shared positions and whose deletions correspond to actual insertions."
    ],
    "exercise": [
      "Size a membership filter",
      "For one million keys and a target false-positive probability of 1%, use m = −n ln(p)/(ln 2)² bits and k = (m/n) ln 2 hash functions. Estimate memory and hash count.",
      "The filter needs roughly 9.59 million bits or 1.20 MB, with about seven hash positions per item. Exceeding the estimated population raises the false-positive rate. Track insertions and rebuild or grow before the filter becomes ineffective."
    ],
    "resources": [
      [
        "Mining data streams • Bloom filters",
        "https://www.youtube.com/watch?v=31HK0qLVqVo"
      ],
      [
        "Amazon • Dynamo paper (PDF)",
        "https://www.allthingsdistributed.com/files/amazon-dynamo-sosp2007.pdf"
      ],
      [
        "Redis • Bloom filters",
        "https://redis.io/docs/latest/develop/data-types/probabilistic/bloom-filter/"
      ]
    ]
  },
  {
    "id": 52,
    "slug": "hot-cold-storage-archival",
    "title": "Hot and cold storage, archival",
    "note": "Move infrequently read partitions to cheaper storage. Retain a catalog of locations and define a restore time before moving data.",
    "q": "Can a support agent wait hours for an archived invoice?",
    "lesson": [
      "Design the restore path",
      "Keep 30 days of invoices searchable online and move older PDFs into an archive. The catalog keeps invoice ID, storage location and checksum. A support request creates a retrieval job and the UI reports progress until the restored file is ready.",
      "Only if the service promise allows it. For a two-minute support target, keep commonly requested documents in a faster tier or retain a readable summary online and retrieve originals separately."
    ],
    "exercise": [
      "Price retrieval as well as retention",
      "An archive tier saves $15 per TB-month but charges $0.03 per GB restored. Ignoring requests, how much can you restore monthly per stored TB before the savings disappear?",
      "$15 divided by $0.03 gives 500 GB per stored TB-month. Include minimum retention charges, retrieval delays and temporary staging space. A frequently audited dataset can cost more in an apparently cheaper tier."
    ],
    "resources": [
      [
        "CMU • Database storage",
        "https://www.youtube.com/watch?v=DJ5u5HrbcMk"
      ],
      [
        "Amazon S3 • Object lifecycle",
        "https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lifecycle-mgmt.html"
      ]
    ]
  }
]);
