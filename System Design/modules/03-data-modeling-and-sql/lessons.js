registerModule(2, [
  {
    "id": 26,
    "slug": "relational-database-design",
    "title": "Relational database design",
    "note": "Model entities and relationships around invariants. Use a unique constraint on the pair of event and seat IDs to prevent duplicate assignments.",
    "q": "Which fields belong on the order line to preserve historical prices?",
    "lesson": [
      "Preserve a purchase as history",
      "Separate customers, orders, order lines and products. An order line references a product but also records the agreed quantity and unit price. If a price changes tomorrow, joining only to the live catalog would change yesterday’s invoice. Use foreign keys to prevent dangling references.",
      "Capture the purchased SKU, description if needed for invoices, unit price, currency, quantity, applied discount and tax amounts. Keep the product link for navigation while using the captured values for the receipt."
    ],
    "exercise": [
      "Model a partial shipment",
      "An order contains three mugs. Two ship today and one tomorrow. Sketch a schema that records each shipment without duplicating the purchase or changing the historical price.",
      "Keep quantity and price on the order line. Add shipment and shipment_line records referencing that line with quantities two and one. Serialize updates to enforce that the sum shipped never exceeds the quantity ordered. A simple per-row positive constraint cannot enforce the cross-row total."
    ],
    "resources": [
      [
        "Relational database design",
        "https://www.youtube.com/watch?v=9X7CpysEjEw"
      ],
      [
        "CMU • B+ tree indexes",
        "https://www.youtube.com/watch?v=scUtG_6M_lU"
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
    "id": 27,
    "slug": "sql-backed-key-value-store",
    "title": "Design: a key-value store on SQL",
    "note": "Use a primary key for lookup and an atomic upsert for writes. Add a revision column to support conditional replacement.",
    "q": "What should a client do when the stored revision has changed?",
    "lesson": [
      "Implement compare-and-set",
      "Read key cart:7 at revision 12. Two devices edit it. Each submits UPDATE kv SET value=:v, rev=rev+1 WHERE id=:k AND rev=12. The first update advances to 13 and the second matches zero rows. This is optimistic concurrency control.",
      "Fetch revision 13 and merge independent edits or ask the user to resolve conflicts. Blindly resubmitting the old value against revision 13 defeats the protection."
    ],
    "exercise": [
      "Prevent an ABA conflict",
      "A key is created at revision 1, deleted and recreated at revision 1. A disconnected writer still holds the first revision. Explain why a conditional update can incorrectly succeed.",
      "The numeric revision repeats while the logical record changes. Include a unique creation generation in the condition, maintain monotonically increasing tombstone revisions or use an opaque token that is never reused. Test a delayed update spanning deletion and recreation."
    ],
    "resources": [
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
    "id": 28,
    "slug": "database-indexing",
    "title": "Database indexing",
    "note": "An index trades space and extra writes for a cheaper access path. For a tenant timeline, order keys by tenant then timestamp.",
    "q": "Can that same index efficiently answer a global time query?",
    "lesson": [
      "Predict which rows are adjacent",
      "An index on (tenant, created_at, id) stores each tenant’s records together in time order. A query for one tenant can seek to its latest entry and stop after 20 rows. Extra indexes each need maintenance when affected fields change.",
      "Global timestamps are scattered among tenant ranges. A time-leading index is usually better for global scans. Compare execution plans and query frequency before paying for both."
    ],
    "exercise": [
      "Design a covering index",
      "The query selects id and total for one customer’s last 20 paid orders. Compare an index on status alone with a composite index. Which columns determine the search range and which are only returned?",
      "Use customer and status as equality keys, then creation time and ID for deterministic ordering. Include total as a payload column where supported. A partial index restricted to paid orders can shrink the structure. Index-only scans may still require visibility checks."
    ],
    "resources": [
      [
        "CMU • B+ tree indexes",
        "https://www.youtube.com/watch?v=scUtG_6M_lU"
      ],
      [
        "CMU • Query planning and cost models",
        "https://www.youtube.com/watch?v=L8UUBH_ADRs"
      ],
      [
        "PostgreSQL • Indexes",
        "https://www.postgresql.org/docs/current/indexes.html"
      ],
      [
        "PostgreSQL • Reading execution plans",
        "https://www.postgresql.org/docs/current/using-explain.html"
      ]
    ]
  },
  {
    "id": 29,
    "slug": "b-tree",
    "title": "B-tree",
    "note": "A balanced tree uses sorted separator keys to narrow the search at each level. Full nodes split and propagate a separator upward.",
    "q": "Why do wide nodes reduce page reads for a large table?",
    "lesson": [
      "Count page visits",
      "Suppose an internal page points to 100 children and each leaf contains 100 keys. A three-level tree can address roughly a million keys. A search follows root, internal page and leaf. In a B+ tree linked leaves then support sequential range scans.",
      "A large branching factor reduces height, so fewer dependent page reads reach a key. Very large pages also transfer extra bytes on a miss. Cache upper levels and benchmark with actual key widths."
    ],
    "exercise": [
      "Calculate fan-out from bytes",
      "An 8,192-byte internal page reserves 192 bytes. A simplified entry has a 24-byte key and eight-byte pointer. Estimate entries per page and the number of leaves for a million keys if leaves have the same capacity and are 80% full.",
      "8,000/32 gives 250 entries. At 200 entries per leaf, a million keys need 5,000 leaves. At full internal capacity about 20 parent pages fit beneath one root. Real layouts include slot tables and variable-length keys, so verify page density."
    ],
    "resources": [
      [
        "CMU • B+ tree indexes",
        "https://www.youtube.com/watch?v=scUtG_6M_lU"
      ],
      [
        "PostgreSQL • Indexes",
        "https://www.postgresql.org/docs/current/indexes.html"
      ]
    ]
  },
  {
    "id": 30,
    "slug": "query-planning",
    "title": "Query planning",
    "note": "The optimizer estimates row counts and compares access costs. Compare estimated and actual rows to find stale statistics or skew.",
    "q": "Why might a scan beat an index when most rows match?",
    "lesson": [
      "Read an execution plan",
      "A table has a million rows and 90% are active. An estimate of 100 active rows may lead the planner to choose index lookups. If the actual count is 900,000, fetching scattered table pages dominates. Check row estimates, loops and buffer reads before changing the query.",
      "A sequential scan reads pages in a predictable order and can touch each once. An index path adds index traversal and potentially repeated heap visits. A covering index can change the comparison."
    ],
    "exercise": [
      "Identify a bad cardinality estimate",
      "A nested loop expects 20 outer rows but receives 20,000. Each inner lookup takes 0.2 ms. Estimate the difference in inner lookup time and propose a diagnostic.",
      "The estimated lookup work is 4 ms versus roughly 4 seconds in a serial execution. Compare actual rows and loop counts to the plan. Update statistics and inspect correlated filter columns before forcing a different join algorithm."
    ],
    "resources": [
      [
        "CMU • Query planning and cost models",
        "https://www.youtube.com/watch?v=L8UUBH_ADRs"
      ],
      [
        "PostgreSQL • Reading execution plans",
        "https://www.postgresql.org/docs/current/using-explain.html"
      ]
    ]
  },
  {
    "id": 31,
    "slug": "database-locking-and-isolation",
    "title": "Database locking and isolation",
    "note": "Isolation controls what concurrent transactions can observe. Lock contested rows in a consistent order and be prepared to retry a deadlock victim.",
    "q": "How would two opposite transfers acquire account locks?",
    "lesson": [
      "Break a deadlock cycle",
      "Transfer A locks account 3 then waits for account 8. Transfer B locks 8 and waits for 3. Neither can finish. A database can abort one transaction. Retrying just the final statement could omit earlier debits, so restart the whole transaction safely.",
      "Acquire both accounts in ascending ID order regardless of transfer direction. Lock 3 first and then 8. Check funds and apply both balance changes within the same transaction."
    ],
    "exercise": [
      "Reproduce write skew",
      "Two doctors must never both go off call. Under snapshot isolation each sees the other available, then updates a different row. Both commit. Explain why row-level conflict detection missed the violation.",
      "The writes concern different rows, but the invariant spans both. Serialize through a shared shift record or use serializable transactions with retry handling. Test concurrent requests against the same shift and assert at least one remains on duty."
    ],
    "resources": [
      [
        "CMU • Multi-version concurrency control",
        "https://www.youtube.com/watch?v=ht8Tx6DWn_E"
      ],
      [
        "PostgreSQL • Transaction isolation",
        "https://www.postgresql.org/docs/current/transaction-iso.html"
      ]
    ]
  },
  {
    "id": 32,
    "slug": "mvcc",
    "title": "MVCC",
    "note": "MVCC keeps versions so readers can see a snapshot while writers create newer rows. Long snapshots delay cleanup of old versions.",
    "q": "Why might a long reporting query increase storage pressure?",
    "lesson": [
      "Read yesterday’s version",
      "A report starts with a snapshot that sees balance 40. A writer commits balance 55. Under snapshot isolation the report continues to see 40 while a new reader can see 55. The engine tracks visibility and retains the older value until no relevant snapshot needs it.",
      "An old snapshot can pin many superseded row versions. Updates then consume additional pages and scans may process more dead data. Track oldest transaction age and end abandoned transactions."
    ],
    "exercise": [
      "Budget retained versions",
      "An old report holds a snapshot for 20 minutes. Updates replace 2,000 rows/s and each retained old version consumes roughly 250 bytes. Estimate extra space before page overhead.",
      "That is 1,200 × 2,000 × 250 = 600 MB if all those versions remain pinned. Check the oldest relevant snapshot and cleanup progress. A dedicated reporting replica can isolate workload but introduces freshness and replication considerations."
    ],
    "resources": [
      [
        "CMU • Multi-version concurrency control",
        "https://www.youtube.com/watch?v=ht8Tx6DWn_E"
      ],
      [
        "PostgreSQL • Transaction isolation",
        "https://www.postgresql.org/docs/current/transaction-iso.html"
      ]
    ]
  },
  {
    "id": 33,
    "slug": "database-wal-and-recovery",
    "title": "Database WAL and recovery",
    "note": "Write recovery records to durable storage before flushing modified data pages. After a crash, replay the log from a checkpoint according to the engine’s recovery rules.",
    "q": "What can be recovered if the log is durable but the data page is old?",
    "lesson": [
      "Recover a committed update",
      "A transaction changes a cached page and flushes its log record and commit marker. Power fails before the page reaches disk. Recovery uses the recorded change to rebuild the missing page state. Engines use log positions to avoid applying an already reflected change twice.",
      "Committed changes covered by durable log records can be redone from a valid checkpoint. Incomplete transactions must be undone or kept invisible according to the storage engine. A missing log segment can break recovery."
    ],
    "exercise": [
      "Estimate replay time",
      "A checkpoint is followed by 12 GB of durable log. Replay averages 150 MB/s and startup adds 30 seconds. What recovery time should you expect? What cost comes with more frequent checkpoints?",
      "Using decimal units, replay takes about 80 seconds, bringing startup to 110 seconds. More frequent checkpoints can shorten the replay span but increase foreground I/O interference. Measure actual replay on recovery hardware."
    ],
    "resources": [
      [
        "CMU • Logging and recovery",
        "https://www.youtube.com/watch?v=a5eLzRN8OnA"
      ],
      [
        "PostgreSQL • Continuous archiving and recovery",
        "https://www.postgresql.org/docs/current/continuous-archiving.html"
      ]
    ]
  },
  {
    "id": 34,
    "slug": "database-ticket-servers",
    "title": "Database ticket servers",
    "note": "A central sequence hands out unique numbers. Reserving ranges reduces round trips but a crashed client may leave gaps.",
    "q": "Does the product need consecutive numbers or only unique ones?",
    "lesson": [
      "Lease a range of numbers",
      "Service A reserves 1–1000 while service B reserves 1001–2000. Each can now issue numbers locally. A crash after A issues 120 leaves 880 unused. Durable range allocation prevents those values being handed out by a second allocator.",
      "Usually uniqueness is sufficient for internal keys. A strictly consecutive ledger needs serialized assignment tied to committed entries and explicit treatment of cancellations. Do not promise gap-free ordering from a cached sequence."
    ],
    "exercise": [
      "Bound the waste from ID allocation",
      "Twelve service instances each reserve 500 identifiers. Every instance crashes after issuing its first ID. How many IDs become unused? What happens if you reduce ranges to 50?",
      "Unused IDs fall from 12 × 499 = 5,988 to 12 × 49 = 588. Smaller ranges increase allocator calls about tenfold for continuous demand. Pick the range size from allocator throughput and tolerance for gaps."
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
        "PostgreSQL • Sequence functions",
        "https://www.postgresql.org/docs/current/functions-sequence.html"
      ]
    ]
  },
  {
    "id": 35,
    "slug": "relational-database-scaling",
    "title": "Relational database scaling",
    "note": "Tune expensive queries first. Read replicas offload stale-tolerant traffic while partitioning can distribute writes across independent machines.",
    "q": "Where should a user read immediately after updating their profile?",
    "lesson": [
      "Route reads deliberately",
      "An order service processes 10,000 reads/s and 500 writes/s. Moving 80% of reads to followers leaves 2,000 reads/s on the primary. Followers still replay writes and can lag. Split reads by whether the caller must observe its own newest change.",
      "Use the primary or a follower known to have applied at least the commit position returned by the edit. A fixed delay only guesses when replication has caught up."
    ],
    "exercise": [
      "Estimate replica catch-up",
      "A follower trails by 9 GB. It can replay 100 MB/s while the leader generates another 70 MB/s. How long before it is current? What if generation increases to 110 MB/s?",
      "Net progress is 30 MB/s, so 9,000 MB needs 300 seconds. At 110 MB/s the backlog grows by 10 MB/s. Delay routing freshness-sensitive reads there until the replica has applied the required position."
    ],
    "resources": [
      [
        "Capacity planning • Back-of-the-envelope estimates",
        "https://www.youtube.com/watch?v=UC5xf8FbdJc"
      ],
      [
        "CMU • Query planning and cost models",
        "https://www.youtube.com/watch?v=L8UUBH_ADRs"
      ],
      [
        "Google SRE • Service level objectives",
        "https://sre.google/sre-book/service-level-objectives/"
      ],
      [
        "PostgreSQL • Reading execution plans",
        "https://www.postgresql.org/docs/current/using-explain.html"
      ]
    ]
  },
  {
    "id": 36,
    "slug": "online-indexing",
    "title": "Online indexing",
    "note": "An online build scans existing rows while tracking concurrent changes. Budget extra disk and monitor replication lag and final lock acquisition.",
    "q": "What would make you pause an index build during peak traffic?",
    "lesson": [
      "Build under live traffic",
      "Imagine building a 60 GB index on a busy table. The scan competes for I/O, temporary files occupy space and ongoing updates need reconciliation. Online algorithms vary, but a final metadata or locking step may still block other work. Define limits before starting.",
      "Pause or cancel safely if replica lag exceeds the recovery target, free disk approaches the reserve or lock queues grow. Check engine-specific cleanup rules before restarting a failed build."
    ],
    "exercise": [
      "Budget disk for a migration",
      "A build needs a 70 GB index, 25 GB of temporary space and 15 GB of additional retained logs. The volume has 120 GB free and operations require a 20 GB reserve. Should the build start?",
      "Peak additional use is 110 GB, leaving only 10 GB. Free at least another 10 GB before accounting for uncertainty and normal growth. Monitor temporary files and replication slots throughout the build."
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
        "PostgreSQL • Building indexes concurrently",
        "https://www.postgresql.org/docs/current/sql-createindex.html"
      ]
    ]
  },
  {
    "id": 37,
    "slug": "schema-evolution",
    "title": "Schema evolution",
    "note": "Expand the schema, deploy compatible readers and writers, backfill old rows, then retire obsolete fields after the rollback window.",
    "q": "Can the previous application version still read a newly written row?",
    "lesson": [
      "Rename a column without downtime",
      "To replace name with display_name, first add the nullable new column. Make all writers maintain both, backfill missing values, compare them, then read the new value with fallback. Keep old writes working until all old readers and rollback builds are gone.",
      "Yes, only while the original column is populated and retains its semantics. Removing it in the same release that switches readers makes rollback unsafe."
    ],
    "exercise": [
      "Plan rollback after a schema split",
      "A single full_name becomes first_name and last_name. Some names have one word or several family names. How can both the old and new applications remain useful during the change?",
      "Keep the original display name and treat the new fields as optional structured input. Avoid guessing irreversible splits. Deploy readers that understand either representation and preserve a usable old display value until rollback is no longer required."
    ],
    "resources": [
      [
        "Relational database design",
        "https://www.youtube.com/watch?v=9X7CpysEjEw"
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
        "Protocol Buffers • Updating a message type",
        "https://protobuf.dev/programming-guides/proto3/"
      ]
    ]
  },
  {
    "id": 38,
    "slug": "soft-delete",
    "title": "Soft delete",
    "note": "A deletion timestamp supports recovery. Exclude deleted rows from normal reads and define when to purge data and release unique names.",
    "q": "Should restoring an account be allowed after its name is reused?",
    "lesson": [
      "Handle restoration conflicts",
      "A user deletes the account “river.” A partial unique index can enforce unique names among active records only. Another user may now claim river. Restoring the old record by clearing deleted_at would violate the index and must be handled explicitly.",
      "Either reserve names during a recovery period or restore under a newly chosen available name. Keep identity tied to an immutable account ID so old messages never attach to the new owner."
    ],
    "exercise": [
      "Make soft deletion transitive",
      "A project is archived, but a background worker still sends reminders for its tasks. Trace the paths that can expose deleted data and decide what happens when the project is restored.",
      "Filter reads and search results by parent state, block new task mutations and recheck eligibility before dispatching reminders. Record the deletion generation so obsolete jobs cannot fire after restoration. Rebuild schedules from current policy when restoring."
    ],
    "resources": [
      [
        "Relational database design",
        "https://www.youtube.com/watch?v=9X7CpysEjEw"
      ],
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
  }
]);
