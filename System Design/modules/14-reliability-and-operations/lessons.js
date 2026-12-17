registerModule(13, [
  {
    "id": 161,
    "slug": "observability-for-distributed-systems",
    "title": "Observability for distributed systems",
    "note": "Metrics show the scale of a problem, traces isolate a slow dependency and logs explain individual failures. Propagate context across asynchronous boundaries.",
    "q": "How do you follow a request from an API call into a background job?",
    "lesson": [
      "Connect a request to background work",
      "A web request responds in 80 ms but the receipt arrives 15 minutes later. The HTTP dashboard looks healthy. Record enqueue time, pickup time and execution duration. A trace link from the consumer to the producer lets you separate a 14-minute queue wait from a one-minute provider call.",
      "Propagate trace context and a job ID in the message. Create a consumer span and log the job ID with each attempt. Use aggregate metrics for latency distributions and avoid one metric series per request ID."
    ],
    "exercise": [
      "Estimate trace volume",
      "A service handles 5,000 requests/s. Each trace contains 12 spans averaging 700 bytes. Estimate raw daily ingestion at full capture and at a 1% head sample. Which incidents could random sampling miss?",
      "Full capture produces 42 MB/s or about 3.63 TB/day. One percent yields about 36.3 GB/day. Rare errors may have no sampled trace. Consider tail sampling for failures and outliers, accounting for memory required before deciding which traces to keep."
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
        "Google SRE • Service level objectives",
        "https://sre.google/sre-book/service-level-objectives/"
      ],
      [
        "Prometheus • Histograms and summaries",
        "https://prometheus.io/docs/practices/histograms/"
      ]
    ]
  },
  {
    "id": 162,
    "slug": "slos-and-error-budgets",
    "title": "SLOs and error budgets",
    "note": "Define a good event and a measurement window. A 99.9% success target permits 1,000 bad events per million eligible requests. Alert on rapid budget consumption.",
    "q": "How much budget remains after 750 failures?",
    "lesson": [
      "Spend an error budget",
      "A 99.9% objective over one million eligible requests yields a 0.1% allowance, or 1,000 bad events. A sustained 1% failure rate consumes budget ten times faster than the target rate. Agree beforehand whether slow successes count as bad events.",
      "250 failures remain, or 25% of the initial budget, for that fixed population. In a rolling window the denominator and expired events change. Recompute from actual good and eligible counts."
    ],
    "exercise": [
      "Convert availability into downtime",
      "For a time-based 99.95% objective over a 30-day month, compute the downtime allowance. Why can a request-based objective give a very different assessment of a five-minute outage?",
      "30 × 24 × 60 × 0.0005 gives 21.6 minutes. A request-based budget weighs failed operations, so a peak-hour interruption can consume much more of it than the same duration at night. Choose the measure that matches the user promise."
    ],
    "resources": [
      [
        "SREcon • Service levels and error budgets",
        "https://www.youtube.com/watch?v=iOoxtpVBQ4I"
      ],
      [
        "Google SRE • Service level objectives",
        "https://sre.google/sre-book/service-level-objectives/"
      ],
      [
        "Prometheus • Histograms and summaries",
        "https://prometheus.io/docs/practices/histograms/"
      ]
    ]
  },
  {
    "id": 163,
    "slug": "incident-response",
    "title": "Incident response",
    "note": "Assign an incident lead, track customer impact and stabilize service with reversible actions. Preserve a timeline for follow-up and test corrective changes.",
    "q": "Which metric proves that customers have recovered?",
    "lesson": [
      "Verify incident recovery",
      "A release increases checkout failures from 0.2% to 8%. Pause rollout, assign one person to coordinate and roll back if compatible. Track confirmations, outstanding orders and payment reconciliation. An error graph can improve simply because users have stopped submitting orders.",
      "Measure successful checkout completions against eligible attempts, confirm normal traffic volume and inspect latency and queued work. Run an end-to-end test and verify that uncertain charges have been reconciled."
    ],
    "exercise": [
      "Establish the incident timeline",
      "Errors start at 14:02, detection occurs at 14:09, rollback begins at 14:13, customers recover at 14:24 and the backlog clears at 14:40. Calculate detection delay, impact duration and the remaining cleanup interval.",
      "Detection took seven minutes. Customer impact lasted 22 minutes. Backlog clearing took another 16 minutes. Record all three milestones and their evidence. A faster rollback does not automatically solve slow detection or inconsistent queued work."
    ],
    "resources": [
      [
        "SREcon • Service levels and error budgets",
        "https://www.youtube.com/watch?v=iOoxtpVBQ4I"
      ],
      [
        "Google SRE • Managing incidents",
        "https://sre.google/sre-book/managing-incidents/"
      ]
    ]
  },
  {
    "id": 164,
    "slug": "deployment-and-migration-safety",
    "title": "Deployment and migration safety",
    "note": "Roll out to a small cohort and compare errors and latency with a control group. Keep data formats compatible while old and new versions coexist.",
    "q": "What would trigger automatic rollback?",
    "lesson": [
      "Compare a canary with a control",
      "Route 5% of similar traffic to a new build. If 30 of 1,000 canary requests fail against two of 1,000 comparable control requests, investigate the observed 3% versus 0.2% failure rates. Check workload composition and absolute impact before expanding.",
      "Set a predefined regression threshold with enough observations and a minimum time window. Stop immediately for serious correctness failures. Roll back only when the previous version can safely read newly written data."
    ],
    "exercise": [
      "Estimate canary sensitivity",
      "A defect independently affects 0.1% of eligible requests. A canary handles 500. Estimate the probability of seeing no defect. How many requests give roughly a 95% chance of observing at least one?",
      "0.999⁵⁰⁰ ≈ 60.6% chance of seeing none. Solve 0.999ⁿ ≤ 0.05 to get about 2,995 requests. This detects at least one occurrence, not a statistically reliable difference against a noisy baseline. Segment by affected functionality."
    ],
    "resources": [
      [
        "SREcon • Service levels and error budgets",
        "https://www.youtube.com/watch?v=iOoxtpVBQ4I"
      ],
      [
        "PostgreSQL • Building indexes concurrently",
        "https://www.postgresql.org/docs/current/sql-createindex.html"
      ],
      [
        "Google SRE • Canary releases",
        "https://sre.google/workbook/canarying-releases/"
      ]
    ]
  },
  {
    "id": 165,
    "slug": "database-migration-safety",
    "title": "Database migration safety",
    "note": "Backfill in small resumable batches with a stable cursor. Watch lock waits, replica lag and application latency and verify counts and sampled records.",
    "q": "How does a backfill avoid overwriting a newer live update?",
    "lesson": [
      "Prevent backfill races",
      "A migration reads customer 42 at revision 10 and derives a normalized name. The user edits the name at revision 11 before the migration writes. A blind update would save a stale normalized value. Make the write conditional on revision 10 and checkpoint completed ranges.",
      "If the revision no longer matches, reread and recompute or let a current dual writer handle it. Make each batch repeatable and run a verification pass after the main scan."
    ],
    "exercise": [
      "Schedule a resumable migration",
      "A table has 120 million rows. A worker updates batches of 2,000 every 250 ms. Estimate the best-case duration and design a restart checkpoint.",
      "The rate is 8,000 rows/s and the job needs 15,000 seconds, or 4 hours 10 minutes. Persist the last committed key for each partition, repeat batches safely and recheck rows inserted or edited during the scan. Include pauses for replication lag."
    ],
    "resources": [
      [
        "SREcon • Service levels and error budgets",
        "https://www.youtube.com/watch?v=iOoxtpVBQ4I"
      ],
      [
        "PostgreSQL • Continuous archiving and recovery",
        "https://www.postgresql.org/docs/current/continuous-archiving.html"
      ],
      [
        "PostgreSQL • Building indexes concurrently",
        "https://www.postgresql.org/docs/current/sql-createindex.html"
      ]
    ]
  },
  {
    "id": 166,
    "slug": "parallel-monolith-read-drain",
    "title": "Parallel monolith read drain",
    "note": "Shadow reads to the replacement service and compare normalized answers. Move traffic gradually while keeping a fallback until mismatches and lag are understood.",
    "q": "How do you prevent shadow requests from doubling side effects?",
    "lesson": [
      "Compare two implementations under load",
      "At 5,000 reads/s, shadowing every request adds 5,000 more reads/s. Start by sampling 1%, which adds 50. Copy only read-only requests, suppress secondary side effects, and compare normalized results outside the customer response path. Record mismatches by cause.",
      "Set an independent concurrency limit, sample traffic and skip shadow work under pressure. Use isolated capacity where possible and watch shared database utilization. Never let a shadow timeout delay the primary response."
    ],
    "exercise": [
      "Classify shadow mismatches",
      "Among 10,000 compared requests, 130 differ. Of those, 100 differ only by generated timestamps and 20 by irrelevant ordering. Calculate the unexplained mismatch rate. When is ignoring ordering dangerous?",
      "Ten remain unexplained, or 0.1% of comparisons. Normalize only fields proven semantically irrelevant. Ordering is significant for ranked recommendations, pagination and financial statements. Track raw and normalized mismatches separately and investigate every correctness-sensitive class."
    ],
    "resources": [
      [
        "SREcon • Service levels and error budgets",
        "https://www.youtube.com/watch?v=iOoxtpVBQ4I"
      ],
      [
        "Google SRE • Handling overload",
        "https://sre.google/sre-book/handling-overload/"
      ],
      [
        "PostgreSQL • Building indexes concurrently",
        "https://www.postgresql.org/docs/current/sql-createindex.html"
      ]
    ]
  },
  {
    "id": 167,
    "slug": "database-backups-and-restore",
    "title": "Backups and restore",
    "note": "Combine snapshots with an uninterrupted log archive for point-in-time recovery. Restore into isolation and verify application invariants on a schedule.",
    "q": "Can you recover to the minute before an accidental deletion?",
    "lesson": [
      "Restore to a chosen instant",
      "A snapshot exists at midnight. An accidental deletion commits at 14:36. Restore the snapshot elsewhere and replay the continuous transaction log up to immediately before the destructive commit. Verify expected rows, constraints and application behavior before planning a cutover.",
      "Yes, if the snapshot is valid and the log chain covers the target. Prefer a precise transaction boundary when available. Reconcile legitimate changes after the target to avoid losing unrelated work."
    ],
    "exercise": [
      "Check a restore chain",
      "A base backup completes at midnight. Continuous logs are present until 03:10, missing until 03:20 and present again through 06:00. Can this chain restore the database to 05:00? What should alert first?",
      "A continuous replay cannot generally skip the gap. Find another valid base after the gap or recover the missing segments. Alert on archive continuity and age of the last verified recovery point rather than the timestamp of the newest uploaded file."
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
      ]
    ]
  },
  {
    "id": 168,
    "slug": "disaster-recovery",
    "title": "Disaster recovery",
    "note": "Set an acceptable data-loss window and recovery duration. Replicate critical state, rehearse traffic cutover and fence old writers before promotion.",
    "q": "How do you prevent both regions accepting conflicting writes?",
    "lesson": [
      "Translate RPO and RTO",
      "A recovery point objective of five minutes permits at most five minutes of lost changes. A recovery time objective of 30 minutes limits disruption. A replica 12 minutes behind cannot meet the first goal. A two-hour restore cannot meet the second even with perfect backups.",
      "Use a single authoritative promotion mechanism. Revoke or fence the old writer before enabling the new one. Route traffic only after validating ownership and data readiness. Test a partial network split as well as a complete outage."
    ],
    "exercise": [
      "Compare estimated and measured recovery",
      "A failover plan requires 4 minutes for detection, 8 for promotion, 6 for routing and 12 for validation. The objective is 25 minutes. Which actions could safely overlap?",
      "Sequential execution takes 30 minutes. Prepare routing and run read-only validation during promotion where feasible, but avoid directing writes before fencing and readiness checks. Rehearse the revised path and measure user recovery rather than assuming parallel tasks save their full duration."
    ],
    "resources": [
      [
        "MIT 6.824 • Introduction to distributed systems",
        "https://www.youtube.com/watch?v=cQP8WApzIQQ"
      ],
      [
        "CMU • Logging and recovery",
        "https://www.youtube.com/watch?v=a5eLzRN8OnA"
      ],
      [
        "PostgreSQL • Continuous archiving and recovery",
        "https://www.postgresql.org/docs/current/continuous-archiving.html"
      ],
      [
        "Google SRE • Managing incidents",
        "https://sre.google/sre-book/managing-incidents/"
      ]
    ]
  },
  {
    "id": 169,
    "slug": "data-retention-and-deletion",
    "title": "Data retention, deletion, and privacy",
    "note": "Map each data category to a retention period and trace copies through indexes, exports and backups. Reapply deletion records after restoring an older snapshot.",
    "q": "How long can a removed account remain in derived data?",
    "lesson": [
      "Trace a deletion through copies",
      "A customer record is removed from the primary database. Search projections, cache entries, exports and backups may retain independent copies. Emit a durable deletion instruction, track acknowledgments and apply it to restored environments before opening them to users.",
      "The answer depends on the retention and deletion policy for each copy. Set measurable deadlines for live projections and separate expiry rules for backups. Audit the slowest path instead of assuming the primary deletion completed everything."
    ],
    "exercise": [
      "Handle restoration of old personal data",
      "A backup predates a deletion request by five days. It must be restored after an incident. Sketch a process that keeps the removed record from reappearing in customer-facing systems.",
      "Restore in isolation, retrieve a protected deletion ledger newer than the backup, reapply deletions and invalidate affected projections before reopening. Verify representative records and record completion evidence. Keep the ledger narrow and govern its own retention."
    ],
    "resources": [
      [
        "Planning data retention and deletion",
        "https://www.youtube.com/watch?v=3mkryEyBV90"
      ],
      [
        "Amazon S3 • Object lifecycle",
        "https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lifecycle-mgmt.html"
      ],
      [
        "OWASP • Authorization guidance",
        "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html"
      ]
    ]
  },
  {
    "id": 170,
    "slug": "security-and-abuse-prevention",
    "title": "Security and abuse prevention",
    "note": "Check authorization for each resource, limit expensive actions and record unusual patterns without logging sensitive payloads. Separate identity checks from permission checks.",
    "q": "Can a signed-in user access another tenant’s record by changing an ID?",
    "lesson": [
      "Enforce ownership at the data boundary",
      "Two organizations both use a local invoice number 42. A handler querying by invoice number alone can return the wrong record. Derive tenant identity from the authenticated context, check the requested action and include tenant scope in the database lookup and cache key.",
      "Changing an identifier must never grant access. Test with two tenants and overlapping IDs, including cached and export paths. Return a controlled denial or missing-resource response without exposing another tenant’s records."
    ],
    "exercise": [
      "Test authorization beyond one endpoint",
      "A document download endpoint correctly checks ownership. The same document also appears in previews, bulk export and notification links. Build a minimal test matrix for two tenants and two roles.",
      "Exercise each path as owner, authorized teammate, unauthorized teammate and unrelated tenant. Repeat after revocation and with warm caches. Verify content, file metadata and download grants are all protected. A correct status code alone may miss a leaked cached body."
    ],
    "resources": [
      [
        "Fixing broken access control",
        "https://www.youtube.com/watch?v=eRpnHU_v76Y"
      ],
      [
        "OWASP • Authorization guidance",
        "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html"
      ]
    ]
  },
  {
    "id": 171,
    "slug": "rate-limiter-placement-and-keys",
    "title": "Rate limiter placement and keys",
    "note": "Apply coarse limits before expensive work and finer quotas once identity is known. Combine network, account and operation keys to avoid penalizing shared connections.",
    "q": "What happens to a whole office behind one address?",
    "lesson": [
      "Avoid punishing a shared network",
      "A school has 600 students sharing one public address. A strict 100-request address quota can block legitimate activity. Use a broad pre-authentication limit to protect resources, then apply account and operation budgets after identity is established. Costly exports can consume more units than reads.",
      "An address-only rule treats the office as one customer. Combine a generous shared ceiling with per-user controls and monitor rejection rates across large networks. Distribute quota state across gateway replicas consistently."
    ],
    "exercise": [
      "Compare bucket and window limits",
      "A token bucket holds 60 requests and refills one token per second. It starts full. How many requests could pass in the first 30 seconds including the endpoint? Compare a strict sliding limit of 60 per minute.",
      "The bucket can spend 60 immediately and another 30 as tokens arrive. A strict 60-in-60-seconds limit permits only 60 over that interval. Use the bucket when bursts are intentional and the sliding rule when an exact window matters."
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
        "Redis • Rate limiting patterns",
        "https://redis.io/learn/howtos/ratelimiting/"
      ]
    ]
  },
  {
    "id": 172,
    "slug": "sliding-window-rate-limiter",
    "title": "Sliding window rate limiter",
    "note": "An exact sliding log removes timestamps outside the window before counting and conditionally adding a request. Perform these steps atomically. Bucketed counters trade precision for space.",
    "q": "How many timestamps must you retain for a high-volume account?",
    "lesson": [
      "Slide a one-minute window",
      "For three requests per 60 seconds, arrivals at seconds 1, 20 and 50 fill the quota. A request at 55 is rejected. At 61, discard timestamps at or before 1 for the window (1,61], so another request can enter. Removal, count and insertion must be atomic.",
      "Keep up to the allowed number of accepted timestamps per active key when rejected attempts do not count. At 10,000 requests per minute that is 10,000 entries. Approximate bucketed counters use less memory."
    ],
    "exercise": [
      "Bound approximation error",
      "The previous minute contains 100 requests and the current minute contains 20. At 15 seconds into the current minute, a weighted counter assumes uniform distribution. Calculate the estimate and the possible exact range.",
      "The estimated rolling count is 100 × 0.75 + 20 = 95. The true count can range from 20 to 120 depending on the location of earlier requests. Use smaller buckets or an exact log when that uncertainty can violate a hard quota."
    ],
    "resources": [
      [
        "Rate limiting • Buckets and sliding windows",
        "https://www.youtube.com/watch?v=fyY_Ni4UlmY"
      ],
      [
        "Redis • Rate limiting patterns",
        "https://redis.io/learn/howtos/ratelimiting/"
      ]
    ]
  },
  {
    "id": 173,
    "slug": "multi-tenant-design",
    "title": "Multi-tenant design",
    "note": "Carry tenant identity through authorization, database keys, queues and cache keys. Enforce per-tenant budgets to contain resource contention.",
    "q": "Could a cache hit return another customer’s data?",
    "lesson": [
      "Carry tenant scope through every layer",
      "A cache entry named invoice:42 is unsafe when two tenants can both own invoice 42. Use tenant:7:invoice:42 and include permission-sensitive dimensions if the response varies by role. Apply the same scope to background jobs, object paths and search filters.",
      "Yes, a cache hit can skip a correctly scoped database query. Authenticate and authorize before returning cached data. Test switching tenants with a warm cache and use separate quotas to isolate noisy neighbors."
    ],
    "exercise": [
      "Contain a noisy tenant",
      "One tenant submits 20,000 reports while 99 others submit one each. A shared FIFO pool processes 100 jobs/s. Estimate the delay for the first small tenant if its job arrives behind the burst. Suggest a fairer scheduler.",
      "The wait can reach 200 seconds before the first small job starts. Separate queues with weighted round-robin or deficit scheduling limit monopolization. Cap per-tenant concurrency and monitor both aggregate throughput and per-tenant oldest age."
    ],
    "resources": [
      [
        "Fixing broken access control",
        "https://www.youtube.com/watch?v=eRpnHU_v76Y"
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
        "OWASP • Authorization guidance",
        "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html"
      ]
    ]
  }
]);
