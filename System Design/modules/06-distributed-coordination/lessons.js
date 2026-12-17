registerModule(5, [
  {
    "id": 59,
    "slug": "distributed-systems-foundations",
    "title": "Distributed systems foundations",
    "note": "A missing reply can mean a lost message, a slow peer or a crashed process. Design each transition so a caller can recover from an unknown outcome.",
    "q": "How can a client discover whether its timed-out write committed?",
    "lesson": [
      "Resolve an ambiguous outcome",
      "A client sends transfer T7. The server records it, then crashes before replying. To the client this looks identical to a lost request. Save a durable record of T7 with its effect and expose a status lookup. A retry with a different ID could transfer money twice.",
      "Query T7 from a sufficiently current source. If the outcome remains unknown, retry with T7 under a uniqueness constraint. A stale replica reporting “missing” is insufficient proof that nothing happened."
    ],
    "exercise": [
      "Separate safety from liveness",
      "A transfer coordinator refuses all writes whenever one replica becomes unreachable. Identify a safety property it may preserve and a liveness property it can lose. Can a retry timer alone fix the problem?",
      "A carefully implemented stop can preserve a single history of balances while preventing valid transfers from completing. Timers cannot distinguish a crashed peer from an isolated live one. A majority protocol can continue on the side with enough votes, subject to its timing assumptions."
    ],
    "resources": [
      [
        "MIT 6.824 • Introduction to distributed systems",
        "https://www.youtube.com/watch?v=cQP8WApzIQQ"
      ],
      [
        "MIT 6.824 • Fault tolerance with Raft",
        "https://www.youtube.com/watch?v=64Zp3tzNbpE"
      ],
      [
        "AWS Builders’ Library • Timeouts, retries and jitter",
        "https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/"
      ],
      [
        "Amazon • Dynamo paper (PDF)",
        "https://www.allthingsdistributed.com/files/amazon-dynamo-sosp2007.pdf"
      ]
    ]
  },
  {
    "id": 60,
    "slug": "consistency-models",
    "title": "Consistency models",
    "note": "Linearizability makes operations appear atomic in real-time order. Session guarantees can instead ensure that one client sees its own writes while replicas converge.",
    "q": "Which guarantee is enough for an edited profile?",
    "lesson": [
      "Choose a read guarantee",
      "Alice edits a profile in London, then reads from a lagging replica. Read-your-writes guarantees Alice sees her edit, while Bob may briefly see the older name. A session token carrying the last commit position can make the next replica wait or redirect.",
      "Read-your-writes is usually enough for the editor. If a change revokes access, stale reads have different consequences. Require an appropriately current authorization check before serving protected content."
    ],
    "exercise": [
      "Test monotonic reads",
      "A user sees version 18 in one region and version 16 after switching regions. No writes occurred in this session. Which guarantee was violated? Would read-your-writes alone prevent it?",
      "Monotonic reads prevent moving backward through versions already observed. Read-your-writes only constrains previously submitted writes. Carry a minimum observed version with the session and wait, reroute or disclose unavailability if the new region is too far behind."
    ],
    "resources": [
      [
        "Lamport • Time, clocks and ordering",
        "https://www.youtube.com/watch?v=nfRouGH0oMg"
      ],
      [
        "MIT 6.824 • Introduction to distributed systems",
        "https://www.youtube.com/watch?v=cQP8WApzIQQ"
      ],
      [
        "Amazon • Dynamo paper (PDF)",
        "https://www.allthingsdistributed.com/files/amazon-dynamo-sosp2007.pdf"
      ],
      [
        "Raft • Consensus paper (PDF)",
        "https://raft.github.io/raft.pdf"
      ]
    ]
  },
  {
    "id": 61,
    "slug": "replication",
    "title": "Replication",
    "note": "A leader can ship its log to followers. Waiting for acknowledgments increases write latency while asynchronous followers may lose recent commits during failover.",
    "q": "Which replicas are eligible to take over after an acknowledged write?",
    "lesson": [
      "Decide what “saved” means",
      "A primary writes log entry 82 locally. Follower B has 82 on disk and C has 80. If the primary fails, promoting C could lose 81 and 82. Receiving a message, persisting it and applying it to queryable state are separate milestones.",
      "Choose a candidate that contains all required committed entries and satisfies the protocol’s election rules. Fence the old primary before accepting new writes. An asynchronous acknowledgment policy may leave no surviving complete copy."
    ],
    "exercise": [
      "Compare acknowledgment policies",
      "A local write completes in 4 ms. Two remote acknowledgments arrive 25 and 90 ms after dispatch. All operations start together. Compare the best-case completion times for local-only, majority and all-three acknowledgments.",
      "The three policies complete at 4, 25 and 90 ms respectively, assuming these are durable acknowledgments and ignoring other protocol costs. With one remote replica down, an all-three policy blocks while a majority may still commit."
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
        "Amazon • Dynamo paper (PDF)",
        "https://www.allthingsdistributed.com/files/amazon-dynamo-sosp2007.pdf"
      ],
      [
        "PostgreSQL • Continuous archiving and recovery",
        "https://www.postgresql.org/docs/current/continuous-archiving.html"
      ]
    ]
  },
  {
    "id": 62,
    "slug": "cap-and-pacelc",
    "title": "CAP and PACELC",
    "note": "During a network partition, CAP highlights the conflict between linearizable access and answering every request on reachable nodes. PACELC also considers latency versus consistency during healthy operation.",
    "q": "Should both isolated regions accept a withdrawal against the same balance?",
    "lesson": [
      "Reason through a split",
      "Two regions each see a balance of $100. Their link fails. If both independently approve an $80 withdrawal, the account ends at −$60. A single authority or majority decision prevents this but some requests must wait or fail. Even healthy remote coordination adds latency.",
      "Only if each region already owns a safe spending allowance. For example, two $50 regional budgets preserve the total but neither can grant $80 alone. Otherwise require coordination for withdrawals."
    ],
    "exercise": [
      "Distinguish a stale read from a partition",
      "A healthy network carries updates from the leader every 500 ms. A reader misses a just-created post. Someone says “CAP made us do it.” Diagnose the choice and propose a narrower fix.",
      "The freshness delay comes from normal asynchronous replication. No partition is required. A session can read from the leader or wait for an applied position while unrelated readers keep lower-latency local reads. PACELC helps describe the healthy-path choice."
    ],
    "resources": [
      [
        "MIT 6.824 • Introduction to distributed systems",
        "https://www.youtube.com/watch?v=cQP8WApzIQQ"
      ],
      [
        "MIT 6.824 • Fault tolerance with Raft",
        "https://www.youtube.com/watch?v=64Zp3tzNbpE"
      ],
      [
        "Amazon • Dynamo paper (PDF)",
        "https://www.allthingsdistributed.com/files/amazon-dynamo-sosp2007.pdf"
      ],
      [
        "Raft • Consensus paper (PDF)",
        "https://raft.github.io/raft.pdf"
      ]
    ]
  },
  {
    "id": 63,
    "slug": "clocks-and-ordering",
    "title": "Clocks and ordering",
    "note": "Lamport clocks preserve causal order by advancing on local events and received timestamps. A larger counter alone cannot prove causation. Vector clocks can identify concurrency.",
    "q": "How would you distinguish two independent offline edits?",
    "lesson": [
      "Trace logical clocks",
      "A sends a message at logical time 4. B’s local counter is 7. On receipt B records max(7,4)+1 = 8. This orders the send before the receive. Independent events could have the same numeric relationship. Vector clocks instead keep a component for each writer.",
      "Compare vectors component by component. Versions [2,1] and [1,2] each have one larger component, so neither dominates. They represent concurrent edits and require a merge or explicit conflict resolution."
    ],
    "exercise": [
      "Merge vector clocks",
      "Two replicas have versions [3,1,2] and [2,4,2]. Compare them, combine their histories and advance the third replica for a new reconciliation write.",
      "Neither vector dominates the other. Component-wise maximum gives [3,4,2]. After the third writer increments its own counter, the result is [3,4,3]. Both earlier histories are represented. The vector does not decide which application values to keep."
    ],
    "resources": [
      [
        "Lamport • Time, clocks and ordering",
        "https://www.youtube.com/watch?v=nfRouGH0oMg"
      ],
      [
        "MIT 6.824 • Introduction to distributed systems",
        "https://www.youtube.com/watch?v=cQP8WApzIQQ"
      ],
      [
        "Amazon • Dynamo paper (PDF)",
        "https://www.allthingsdistributed.com/files/amazon-dynamo-sosp2007.pdf"
      ],
      [
        "Lamport • Time, clocks and event ordering (PDF)",
        "https://lamport.azurewebsites.net/pubs/time-clocks.pdf"
      ]
    ]
  },
  {
    "id": 64,
    "slug": "consensus",
    "title": "Consensus",
    "note": "Consensus lets replicas agree on a sequence of decisions. In a five-member majority protocol a quorum of three intersects every other quorum.",
    "q": "Can two isolated pairs commit conflicting log entries?",
    "lesson": [
      "Find the quorum intersection",
      "In a group A–E, one majority is A,B,C and another is C,D,E. Both include C. Protocol rules about terms, votes and log freshness make this overlap preserve prior decisions. Overlap alone is insufficient if members can forget or contradict their votes.",
      "No. Two members cannot form a three-member majority. A split of 2 + 2 + 1 stops progress until enough members reconnect, protecting the committed history."
    ],
    "exercise": [
      "Budget failures in two zones",
      "Place five voters across two zones as three and two. Can the cluster survive the loss of either zone? Propose a layout that survives any single zone outage.",
      "A quorum requires three. Losing the three-voter zone leaves only two, so the original layout is asymmetric. A 2–2–1 layout across three independent zones retains at least three after any one zone fails. Check latency as well as survivability."
    ],
    "resources": [
      [
        "MIT 6.824 • Fault tolerance with Raft",
        "https://www.youtube.com/watch?v=64Zp3tzNbpE"
      ],
      [
        "MIT 6.824 • Raft, part two",
        "https://www.youtube.com/watch?v=4r8Mz3MMivY"
      ],
      [
        "Raft • Consensus paper (PDF)",
        "https://raft.github.io/raft.pdf"
      ]
    ]
  },
  {
    "id": 65,
    "slug": "leader-election",
    "title": "Leader election",
    "note": "Candidates seek votes in a numbered term. Random election timers reduce repeated ties. A former leader must step down when it learns of a higher term.",
    "q": "What happens to writes on the minority side of a split?",
    "lesson": [
      "Follow an election",
      "A leader in a five-member cluster becomes isolated with one follower. The remaining three elect a leader for the next term. The old leader may still receive requests but cannot commit new majority-backed entries. On reconnection it learns the higher term.",
      "The minority cannot acknowledge new writes as committed. Uncommitted entries may be overwritten when logs converge. Clients should retry uncertain operations using the same request identifier."
    ],
    "exercise": [
      "Tune failure detection",
      "Heartbeats normally arrive every 100 ms but a loaded node sometimes pauses for 400 ms. Predict the effect of a 250 ms election timeout. What would you measure before adjusting it?",
      "Healthy nodes may trigger repeated elections during pauses. Measure network tails, scheduler stalls and leader disk latency. Spread randomized election timeouts above routine delays while balancing the added failover time. Alert on repeated term changes."
    ],
    "resources": [
      [
        "MIT 6.824 • Fault tolerance with Raft",
        "https://www.youtube.com/watch?v=64Zp3tzNbpE"
      ],
      [
        "MIT 6.824 • Raft, part two",
        "https://www.youtube.com/watch?v=4r8Mz3MMivY"
      ],
      [
        "Raft • Consensus paper (PDF)",
        "https://raft.github.io/raft.pdf"
      ]
    ]
  },
  {
    "id": 66,
    "slug": "distributed-locks-and-leases",
    "title": "Distributed locks and leases",
    "note": "A lease expires so another worker can take over after a crash. A paused holder can resume after expiry and still attempt a write.",
    "q": "How can storage reject the old holder’s late write?",
    "lesson": [
      "Fence a paused worker",
      "Worker A obtains lease 14 and pauses during a long garbage collection. Worker B receives lease 15 and writes a newer result. A wakes and tries to save its old computation. Checking the clock before writing still leaves a gap between check and use.",
      "Have the storage system atomically compare a fencing token with its highest accepted token. Reject 14 after accepting 15. Ensure every write path enforces the same rule."
    ],
    "exercise": [
      "Test a lease without a clock assumption",
      "Worker A validates its lease, then stalls for 30 seconds before a write. Worker B acquires a lease during the stall. Is a second local time check immediately before the write sufficient?",
      "No. A pause can still happen after the check, or the network can delay the request. Move the ownership condition into the resource’s atomic update. Use an authoritative lease epoch or an expected record generation that changes on takeover."
    ],
    "resources": [
      [
        "MIT 6.824 • Fault tolerance with Raft",
        "https://www.youtube.com/watch?v=64Zp3tzNbpE"
      ],
      [
        "MIT 6.824 • Raft, part two",
        "https://www.youtube.com/watch?v=4r8Mz3MMivY"
      ],
      [
        "PostgreSQL • Transaction isolation",
        "https://www.postgresql.org/docs/current/transaction-iso.html"
      ],
      [
        "Martin Kleppmann • Distributed locking and fencing",
        "https://martin.kleppmann.com/2016/02/08/how-to-do-distributed-locking.html"
      ]
    ]
  },
  {
    "id": 67,
    "slug": "redis-redlock-and-fencing-tokens",
    "title": "Redis Redlock and fencing tokens",
    "note": "A lock acquired across independent Redis nodes depends on timing assumptions. Use an increasing token from a reliable sequencer and have the resource reject older tokens.",
    "q": "Which component must compare tokens for fencing to work?",
    "lesson": [
      "Compare ownership and ordering",
      "A random lock value helps a worker delete only the lock it acquired. Randomness does not establish whether its work is newer than another worker’s. An increasing fencing token supplies that order. A timed lock alone cannot prevent delayed network requests from arriving late.",
      "The database, file service or other target of the side effect must enforce the token atomically. If it cannot, use a conditional version update or serialize effects through a component that can enforce ordering."
    ],
    "exercise": [
      "Detect a subtle fencing gap",
      "The store last accepted token 7. A lease service grants token 8 but its holder has not yet touched the store. A delayed write tagged 7 arrives. Can a highest-seen-token comparison alone reject it?",
      "The store still sees 7 as current. Basic fencing orders operations once a newer token has reached the resource. If takeover must revoke old access immediately, register the new epoch at the resource as part of ownership transfer before declaring takeover complete."
    ],
    "resources": [
      [
        "MIT 6.824 • Fault tolerance with Raft",
        "https://www.youtube.com/watch?v=64Zp3tzNbpE"
      ],
      [
        "Martin Kleppmann • Distributed locking and fencing",
        "https://martin.kleppmann.com/2016/02/08/how-to-do-distributed-locking.html"
      ]
    ]
  },
  {
    "id": 68,
    "slug": "circuit-breakers-and-timeouts",
    "title": "Circuit breakers and timeouts",
    "note": "Track recent failures and open the circuit to fail quickly. Allow a limited number of recovery probes after a cooldown and bound every call with a timeout.",
    "q": "How do you avoid flooding a recovering dependency?",
    "lesson": [
      "Open and close a circuit",
      "Suppose a dependency normally takes 20 ms but starts timing out at two seconds. At 500 requests/s about 1,000 calls can accumulate. After enough failures, open the circuit and return a fallback immediately. After a cooldown allow a small half-open sample.",
      "Limit concurrent probes and spread their timing across instances. Close gradually after successful probes. If a probe fails, reopen the circuit instead of letting the entire waiting workload through."
    ],
    "exercise": [
      "Control the half-open phase",
      "One hundred API replicas each allow five recovery probes at the same instant. The recovering service sustains 50 concurrent requests. Estimate the overload and redesign the transition.",
      "Five hundred probes are ten times the safe concurrency. Randomize probe times, limit outstanding tests and use shared admission control where appropriate. Raise the normal allowance gradually and reopen on renewed errors. Count probes separately from customer calls."
    ],
    "resources": [
      [
        "Layer 4 and layer 7 balancing with HAProxy",
        "https://www.youtube.com/watch?v=aKMLgFVxZYk"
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
    "id": 69,
    "slug": "gossip-protocol",
    "title": "Gossip protocol",
    "note": "Each peer periodically exchanges membership information with a few others. Updates spread without a central broadcaster but peers temporarily disagree.",
    "q": "Should a single missed heartbeat permanently remove a member?",
    "lesson": [
      "Treat suspicion as evidence",
      "A misses B’s heartbeat. Before marking B unavailable, A asks two other peers to probe B. If they can reach it, the problem may be A’s network path. Disseminate membership revisions so an old suspicion does not overwrite a newer healthy announcement.",
      "No. A single timeout may reflect congestion or a pause. Use suspicion periods and corroboration. Make irreversible ownership changes through a stronger configuration protocol when conflicting owners could corrupt data."
    ],
    "exercise": [
      "Estimate gossip convergence",
      "One informed node tells one new peer per round and every informed node repeats the process. What is the best possible number of rounds to reach 1,024 nodes? Why does actual propagation take longer?",
      "The ideal informed population doubles, reaching 1,024 after ten rounds. Duplicate contacts, failed messages and uneven connectivity slow the final phase. Exchange version summaries periodically so peers can repair missed membership changes."
    ],
    "resources": [
      [
        "MIT 6.824 • Introduction to distributed systems",
        "https://www.youtube.com/watch?v=cQP8WApzIQQ"
      ],
      [
        "Amazon • Dynamo paper (PDF)",
        "https://www.allthingsdistributed.com/files/amazon-dynamo-sosp2007.pdf"
      ]
    ]
  },
  {
    "id": 70,
    "slug": "metadata-service-and-node-discovery",
    "title": "Metadata service and node discovery",
    "note": "Publish endpoints and ownership in a versioned directory. Clients watch changes and refresh a stale view when a server rejects an obsolete route.",
    "q": "What should a client do if it misses several watch updates?",
    "lesson": [
      "Recover a stale directory",
      "A client caches map revision 27. A range moves in revision 28 while its watch is disconnected. The old server rejects the obsolete ownership epoch. The client reloads the directory, discovers revision 29 and retries against the new owner.",
      "Resume the watch from the last applied revision if history is retained. Otherwise fetch a consistent snapshot and restart watching from its revision. Keep retry counts bounded during repeated moves."
    ],
    "exercise": [
      "Avoid a discovery stampede",
      "Ten thousand clients restart and request the service map every five seconds on exactly the same boundary. Compare average and peak demand. Give a fallback that preserves correctness for writes.",
      "The average is 2,000 refreshes/s but the burst can be 10,000 near-simultaneous requests. Add random offsets, local caching and incremental watches. Validate ownership epochs on writes so a cached map can fail safely during a move."
    ],
    "resources": [
      [
        "MIT 6.824 • Introduction to distributed systems",
        "https://www.youtube.com/watch?v=cQP8WApzIQQ"
      ],
      [
        "MIT 6.824 • Fault tolerance with Raft",
        "https://www.youtube.com/watch?v=64Zp3tzNbpE"
      ],
      [
        "NGINX • HTTP load balancing",
        "https://docs.nginx.com/nginx/admin-guide/load-balancer/http-load-balancer/"
      ],
      [
        "Raft • Consensus paper (PDF)",
        "https://raft.github.io/raft.pdf"
      ]
    ]
  },
  {
    "id": 71,
    "slug": "distributed-hash-tables",
    "title": "Distributed hash tables",
    "note": "A distributed hash table assigns keys to peers and routes lookups through partial routing tables. Redundant neighbors keep lookups moving during churn.",
    "q": "Where should a lookup go if the next peer fails?",
    "lesson": [
      "Route without a complete map",
      "In a 16-position ring, peers sit at 1, 4, 8 and 12. A lookup for 11 belongs at 12. Peer 1 may jump to 8 using a routing hint, then ask for its successor. Longer jumps reduce hops while successor lists support recovery.",
      "Try the next live routing entry that makes progress or fall back to a known successor. Refresh failed hints and bound hops. A reachable neighbor still needs the correct replica to answer the data request."
    ],
    "exercise": [
      "Guard against routing loops",
      "A stale routing table sends a lookup from A to B and B back to A. Design a termination rule and a repair path that avoids incorrectly declaring a missing key.",
      "Track visited peers or require strictly decreasing distance toward the target in the overlay’s routing metric. Impose a hop budget and try a known successor or fresh bootstrap route. Exhausting routes signals a lookup failure, not proof of absence."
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
      ]
    ]
  }
]);
