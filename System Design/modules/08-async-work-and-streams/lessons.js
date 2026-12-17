registerModule(7, [
  {
    "id": 92,
    "slug": "delegation-and-async-work",
    "title": "Delegation and async work",
    "note": "Record a durable job before returning an acceptance response. Give the caller a status ID and workers a safe way to retry interrupted work.",
    "q": "What if the worker finishes but crashes before acknowledging the job?",
    "lesson": [
      "Make a worker crash harmless",
      "An export API inserts job 81 and returns an ID. A worker leases the job, writes the file under a deterministic job-specific key and records the result. Only then does it acknowledge delivery. The queue may redeliver if the worker vanishes.",
      "The next worker checks job 81 and its output. If already committed, acknowledge without repeating work. Otherwise resume or safely regenerate. External side effects need their own idempotency support."
    ],
    "exercise": [
      "Design cancellation for background jobs",
      "A user cancels a large export as the worker uploads its result. Define a rule for whether the download becomes available. What should a repeated cancellation return?",
      "Use one conditional transition from running to completed or canceled. If cancellation wins, never publish the uploaded file and schedule cleanup. If completion wins, report the completed state and offer deletion separately. Repeating cancellation should expose the same final result."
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
    "id": 93,
    "slug": "task-queue-vs-event-stream",
    "title": "Task queue vs event stream",
    "note": "A work queue assigns a task to a worker. A retained stream lets independent consumer groups replay the same history at different speeds.",
    "q": "Can a new analytics consumer rebuild last week’s totals?",
    "lesson": [
      "Distinguish assignment from replay",
      "A resize queue gives each photo to one available worker. A retained photo stream lets moderation and analytics consume the same upload independently. Each consumer group advances its own offset. Deleting old log segments sets a hard limit on replay.",
      "Yes if the events are retained and the consumer can start from the desired offset. With a destructive queue, completed jobs are gone. Maintain an archive when retention is shorter than the rebuild window."
    ],
    "exercise": [
      "Plan replay capacity",
      "A paused consumer must replay six million events. New events arrive at 2,000/s and it processes 5,000/s. How long before it reaches live traffic, and what retention risk should you check?",
      "The spare 3,000 events/s clear the backlog in 2,000 seconds, about 33 minutes. Compare the oldest unread offset against the earliest retained offset throughout recovery. If the log has already expired, rebuild from a snapshot and replay later events."
    ],
    "resources": [
      [
        "How Kafka works • Apache Kafka fundamentals",
        "https://www.youtube.com/watch?v=jY02MB-sz8I"
      ],
      [
        "Apache Kafka • Partitions explained",
        "https://www.youtube.com/watch?v=ffg3czD26A0"
      ],
      [
        "Apache Kafka • Log design and delivery semantics",
        "https://kafka.apache.org/41/design/design/"
      ]
    ]
  },
  {
    "id": 94,
    "slug": "event-bus-for-product-events",
    "title": "Event bus for product events",
    "note": "Write a business change and an outbox entry in the same transaction. A relay publishes pending entries and subscribers deduplicate by event ID.",
    "q": "What if the relay crashes after publishing but before marking an entry sent?",
    "lesson": [
      "Close the dual-write gap",
      "Saving an order and then publishing an event leaves a crash window between the actions. Publishing first can announce an order that never commits. Store both the order and the event in one local transaction. The relay retries unpublished rows.",
      "The event may be delivered twice. A subscriber can insert its event ID into a processed table in the same transaction as its business change. A duplicate then becomes a no-op."
    ],
    "exercise": [
      "Avoid order inversion in the outbox",
      "Two relays publish an order’s Shipped event before its Created event. Each event ID is unique. Why does deduplication fail to fix this? Design a repair strategy.",
      "Distinct events can still arrive in the wrong order. Give each order a monotonic revision, route it through a stable partition and enforce ordering at publication or consumption. A missing revision can trigger a source lookup or temporary buffer."
    ],
    "resources": [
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
    "id": 95,
    "slug": "queue-lag",
    "title": "Queue lag",
    "note": "Measure backlog and the age of the oldest waiting job. At 120 arrivals and 150 completions per second, 900 waiting jobs take about 30 seconds to drain.",
    "q": "What happens to drain time if arrivals rise to 150?",
    "lesson": [
      "Estimate recovery time",
      "A backlog drains at completion rate minus arrival rate. At 150 completed and 120 arriving per second, spare capacity is 30. Dividing 900 by 30 gives 30 seconds. If jobs differ in cost, use estimated worker-seconds and oldest age alongside counts.",
      "At 150 arrivals there is no spare capacity. The queue cannot shrink on average. Add workers only if the downstream dependency can absorb the extra work, or temporarily reduce intake."
    ],
    "exercise": [
      "Detect starvation among short jobs",
      "A queue completes 1,000 short requests per minute while several large jobs wait two hours. Which dashboard could look healthy? How would you prevent indefinite waiting?",
      "Throughput and median wait can stay healthy. Track oldest age and tail waiting time per class and tenant. Reserve capacity for large work or increase priority gradually with waiting time. Break long jobs into resumable chunks when safe."
    ],
    "resources": [
      [
        "How Kafka works • Apache Kafka fundamentals",
        "https://www.youtube.com/watch?v=jY02MB-sz8I"
      ],
      [
        "Apache Kafka • Partitions explained",
        "https://www.youtube.com/watch?v=ffg3czD26A0"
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
    "id": 96,
    "slug": "distributed-task-scheduler",
    "title": "Distributed task scheduler",
    "note": "Index tasks by next execution time. Workers lease due tasks and identify each run by schedule and planned time to suppress duplicates.",
    "q": "Should a missed hourly run be replayed after a long outage?",
    "lesson": [
      "Define missed-run semantics",
      "A scheduler goes offline from 09:55 to 12:05. An hourly task missed 10:00, 11:00 and 12:00. A report may need all three intervals. A cache refresh needs only the current state. Persist each intended run time rather than inferring it from the actual start.",
      "Choose a catch-up policy per job. Replay bounded batches for billing intervals, coalesce redundant refreshes and skip obsolete notifications. A unique schedule ID plus planned timestamp prevents duplicate creation."
    ],
    "exercise": [
      "Handle a local-time schedule",
      "A report must run at 01:30 local time each day. A clock change repeats 01:30. Decide whether it should run twice and derive an appropriate deduplication key.",
      "For one report per business day use schedule ID, configured time zone and local date. Define which occurrence runs and what to do when the intended time is skipped. For elapsed intervals, schedule against absolute instants and identify each instant separately."
    ],
    "resources": [
      [
        "How Kafka works • Apache Kafka fundamentals",
        "https://www.youtube.com/watch?v=jY02MB-sz8I"
      ],
      [
        "Martin Kleppmann • Distributed locking and fencing",
        "https://martin.kleppmann.com/2016/02/08/how-to-do-distributed-locking.html"
      ],
      [
        "PostgreSQL • SELECT and SKIP LOCKED",
        "https://www.postgresql.org/docs/current/sql-select.html"
      ]
    ]
  },
  {
    "id": 97,
    "slug": "postgres-skip-locked-work-queue",
    "title": "Postgres SKIP LOCKED work queue",
    "note": "Claim a small ordered batch with FOR UPDATE SKIP LOCKED, record a lease and commit quickly. Perform expensive work outside the transaction.",
    "q": "How does another worker reclaim a job after its lease expires?",
    "lesson": [
      "Claim work without blocking peers",
      "Worker A locks the earliest pending row. Worker B uses SELECT ... FOR UPDATE SKIP LOCKED LIMIT 1 in a short transaction and takes another eligible row. Each worker records a lease deadline and claim generation before committing. Processing happens after releasing database locks.",
      "A later worker atomically claims an expired lease and advances its generation. Completion must match that generation so a delayed first worker cannot overwrite the new result. Watch for old jobs repeatedly skipped."
    ],
    "exercise": [
      "Prevent a poisoned job from taking over",
      "A malformed record fails immediately and is continually selected as the oldest available task. Propose a retry policy that protects the rest of the queue.",
      "Classify permanent validation failures and quarantine them with a diagnostic. For transient failures, record attempt count and a future eligibility time with backoff. Move exhausted tasks to a review queue. Preserve the operation ID during safe replay."
    ],
    "resources": [
      [
        "CMU • Multi-version concurrency control",
        "https://www.youtube.com/watch?v=ht8Tx6DWn_E"
      ],
      [
        "PostgreSQL • Transaction isolation",
        "https://www.postgresql.org/docs/current/transaction-iso.html"
      ],
      [
        "PostgreSQL • SELECT and SKIP LOCKED",
        "https://www.postgresql.org/docs/current/sql-select.html"
      ]
    ]
  },
  {
    "id": 98,
    "slug": "dag-workflow-orchestration",
    "title": "DAG workflow orchestration",
    "note": "Represent dependencies as a directed acyclic graph. A step becomes runnable after its required predecessors succeed. Persist outputs for selective retries.",
    "q": "Which steps must rerun if only the final export fails?",
    "lesson": [
      "Retry a branch of a workflow",
      "An analytics job extracts records, then runs cleaning and validation, then publishes an export. Save immutable run-specific outputs for the successful steps. A failed publish can reuse those outputs if its inputs, parameters and code version remain valid.",
      "Retry the export and any dependent steps. If failure revealed bad input, invalidate the affected upstream results and rerun their descendants. Avoid recomputing unrelated successful branches."
    ],
    "exercise": [
      "Find the critical path",
      "Task A takes four minutes. B and C depend on A and take seven and three minutes. D requires B and C and takes two minutes. Compute total time with enough workers. Which optimization helps most?",
      "The critical path A → B → D takes 13 minutes. Reducing C alone cannot shorten it until other timing changes. A single worker would need 16 minutes. Separate dependency delay from resource queueing when analyzing a slow production run."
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
        "Apache Airflow • DAGs and task dependencies",
        "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/dags.html"
      ]
    ]
  },
  {
    "id": 99,
    "slug": "rule-engine-trigger-framework",
    "title": "Rule engine and trigger framework",
    "note": "Evaluate versioned rules against a named event and record the actions produced. Limit recursion when one action emits another matching event.",
    "q": "How could a replay use the same rule version as the original event?",
    "lesson": [
      "Make decisions reproducible",
      "An order for $120 qualifies under rule v3 with a $100 threshold. The threshold becomes $150 in v4. Reprocessing the same order under current rules would reverse the decision. Store the original input, rule version and emitted action IDs.",
      "Load the immutable v3 rules and the original evaluation context. Keep replay in audit mode or deduplicate actions so reproducing the decision does not send the customer another coupon."
    ],
    "exercise": [
      "Stop a trigger loop",
      "Rule A adds a customer tag after a purchase. Rule B emits an account update after a tag change. Rule C reacts to account updates by applying the same tag. How can the system terminate safely?",
      "Publish a change only when state actually changes. Record causal event IDs and enforce idempotent actions. Add a depth limit and quarantine repeated cycles for diagnosis. Reapplying an existing tag should produce no further event."
    ],
    "resources": [
      [
        "How Kafka works • Apache Kafka fundamentals",
        "https://www.youtube.com/watch?v=jY02MB-sz8I"
      ],
      [
        "Apache Airflow • DAGs and task dependencies",
        "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/dags.html"
      ]
    ]
  },
  {
    "id": 100,
    "slug": "fanout-patterns",
    "title": "Fanout patterns",
    "note": "Push materializes a copy per recipient at write time. Pull assembles results at read time. A hybrid handles large audiences separately.",
    "q": "What is the write cost of one post to a million inboxes?",
    "lesson": [
      "Estimate fan-out cost",
      "A publisher has one million followers and posts every minute. Copying an eight-byte post ID creates at least 8 MB of raw references per post, excluding recipient IDs, indexes and replication. A queue smooths bursts but does not reduce total work.",
      "One million logical writes per post, about 16,667 per second averaged over a minute. Pull recent posts for high-fanout accounts or materialize only for recently active readers."
    ],
    "exercise": [
      "Size a fan-out pipeline",
      "A post has 2.4 million recipients. Forty workers can each persist 1,500 inbox entries/s. Estimate minimum completion time. What if followers expect to see the post in five seconds?",
      "Aggregate throughput is 60,000 writes/s, so fan-out alone takes 40 seconds. Five seconds requires 480,000 writes/s before overhead. Use read-time merging for this publisher or prioritize active readers and explicitly accept delayed delivery for others."
    ],
    "resources": [
      [
        "How Kafka works • Apache Kafka fundamentals",
        "https://www.youtube.com/watch?v=jY02MB-sz8I"
      ],
      [
        "Apache Kafka • Partitions explained",
        "https://www.youtube.com/watch?v=ffg3czD26A0"
      ],
      [
        "Apache Kafka • Log design and delivery semantics",
        "https://kafka.apache.org/41/design/design/"
      ]
    ]
  },
  {
    "id": 101,
    "slug": "flash-sale-inventory-locking",
    "title": "Flash sale inventory locking",
    "note": "Reserve stock with an atomic conditional decrement while quantity is positive. Give each hold an expiry and make confirmation and release mutually exclusive.",
    "q": "How do you handle a payment arriving just after the hold expires?",
    "lesson": [
      "Resolve a sale at the deadline",
      "With one unit left, run UPDATE stock SET qty=qty-1 WHERE sku=:sku AND qty>0 and create the hold in the same transaction. Expiry changes held to released and restores quantity once. Confirmation can succeed only for the matching valid hold.",
      "If expiry already won, never silently take another buyer’s unit. Reconcile payment and void or refund according to its state. If allowed, offer a new reservation and explain the outcome."
    ],
    "exercise": [
      "Reconcile stock after retries",
      "A sale starts with 100 units. There are 63 completed purchases, 12 active holds and five expired holds whose release jobs have not run. How many units should be available? Why might the database currently show fewer?",
      "After releasing expired holds, 25 units remain. A stored counter may still show 20. Reconcile against the durable reservation ledger, applying each release once. Do not add five blindly if concurrent release workers may already have updated the counter."
    ],
    "resources": [
      [
        "CMU • Multi-version concurrency control",
        "https://www.youtube.com/watch?v=ht8Tx6DWn_E"
      ],
      [
        "PostgreSQL • Transaction isolation",
        "https://www.postgresql.org/docs/current/transaction-iso.html"
      ],
      [
        "PostgreSQL • SELECT and SKIP LOCKED",
        "https://www.postgresql.org/docs/current/sql-select.html"
      ]
    ]
  }
]);
