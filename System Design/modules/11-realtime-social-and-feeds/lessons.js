registerModule(10, [
  {
    "id": 132,
    "slug": "realtime-database-and-websocket-scaling",
    "title": "Realtime database and WebSocket scaling",
    "note": "Gateways hold sockets and subscribe to channels for connected users. Retain an ordered change log so a reconnect can request missing events.",
    "q": "How does a client recover when its cursor predates the retained log?",
    "lesson": [
      "Resume a disconnected socket",
      "A client has received room event 410. On reconnect it requests events after 410. If storage still has 411 onward, replay and transition to live delivery using a consistent boundary. Deduplicate events that arrive through both paths.",
      "If retention begins at 450, fetch a fresh snapshot labeled with its sequence and then replay newer changes. Buffer incoming events while loading the snapshot to avoid a second gap."
    ],
    "exercise": [
      "Estimate socket capacity",
      "Each gateway has 4 GiB reserved for connection state. Each socket uses 32 KiB. Estimate the theoretical maximum and a planning limit at 60% occupancy. What can invalidate this estimate?",
      "Theoretical capacity is 131,072 sockets. Sixty percent permits about 78,643. Kernel buffers, TLS state, per-subscription metadata, file descriptors and outbound traffic can dominate. Load-test reconnect storms as well as steady connections."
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
        "Automerge • Conflict handling",
        "https://automerge.org/docs/reference/documents/conflicts/"
      ]
    ]
  },
  {
    "id": 133,
    "slug": "websockets-vs-sse-vs-long-polling",
    "title": "WebSockets vs SSE vs long polling",
    "note": "WebSockets support bidirectional messages. Server-sent events stream text from server to browser. Long polling renews an HTTP request after each response.",
    "q": "Which transport suits a mostly passive score display?",
    "lesson": [
      "Choose a channel for a scoreboard",
      "A match produces a few updates per minute. Short polling every second makes thousands of empty requests. Long polling waits until a change or timeout. Server-sent events keep one HTTP response open and carry event IDs. WebSockets also support frequent client messages.",
      "Server-sent events fit a mostly one-way text feed. Use ordinary requests for occasional user actions and implement replay for reconnects. Choose WebSockets if frequent bidirectional interaction becomes essential."
    ],
    "exercise": [
      "Estimate idle polling overhead",
      "A scoreboard has 120,000 viewers. Compare a poll every three seconds with long polling that expires every 30 seconds when no scores change. Ignore reconnect overhead.",
      "Short polling generates about 40,000 requests/s and idle long polling about 4,000. Long polling still holds many open requests and synchronized updates can wake all clients. Jitter reconnects and budget for open connection memory."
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
        "MDN • Server-sent events",
        "https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events/Using_server-sent_events"
      ]
    ]
  },
  {
    "id": 134,
    "slug": "social-network-database-modeling",
    "title": "Social network database modeling",
    "note": "Store users, posts and relationships separately. Index posts by author and time and enforce visibility when serving materialized timelines.",
    "q": "How do you hide previously delivered posts after a block?",
    "lesson": [
      "Enforce visibility on a materialized feed",
      "A timeline stores references to posts from followed authors. Alice blocks Bob after a post ID has reached Bob’s inbox. An asynchronous delete may take minutes. A read that trusts only the inbox can expose blocked content during that interval.",
      "Check current visibility and block rules before returning the post or granting media access. Remove stale inbox references in the background and invalidate affected caches. A cached ID is never an authorization decision."
    ],
    "exercise": [
      "Handle a private account transition",
      "A creator switches from public to private. Feed entries, image caches and previously issued media links already exist. Classify what can be revoked immediately and what may remain available.",
      "Gate new reads using authoritative visibility and stop issuing old-style links. Evict shared cached responses where possible. Outstanding signed grants may survive until expiry without an additional revocation check. Files already downloaded cannot be recalled by changing a database field."
    ],
    "resources": [
      [
        "Relational database design",
        "https://www.youtube.com/watch?v=9X7CpysEjEw"
      ],
      [
        "Scaling Instagram with Mike Krieger",
        "https://www.youtube.com/watch?v=OThmcAHzJk0"
      ],
      [
        "PostgreSQL • Constraints and data integrity",
        "https://www.postgresql.org/docs/current/ddl-constraints.html"
      ],
      [
        "Neo4j • Graph database concepts",
        "https://neo4j.com/docs/getting-started/appendix/graphdb-concepts/"
      ]
    ]
  },
  {
    "id": 135,
    "slug": "social-graph-follows-and-flockdb",
    "title": "Social graph: follows and FlockDB",
    "note": "Represent a follow as a directed edge. Maintain outgoing and incoming adjacency indexes for following and follower queries, with reconciliation for partial updates.",
    "q": "Which index becomes hot when a celebrity joins?",
    "lesson": [
      "Store both directions of an edge",
      "When user 12 follows 83, insert 83 into following[12] and 12 into followers[83]. The first answers “whom do I follow?” The second powers audience discovery. A durable edge change can update the reverse index asynchronously if temporary lag is allowed.",
      "The celebrity’s incoming followers list receives many writes. Partition it by follower hash or a bounded range. Listing then merges several partitions, so use cursors rather than fetching the full list."
    ],
    "exercise": [
      "Repair a reverse index",
      "A follows B at version 8 and unfollows at 9. The reverse-index worker sees version 9 then version 8. Prevent an obsolete follow from returning and describe a reconciliation pass.",
      "Retain a versioned removal marker and reject events older than the latest edge state. Compare sampled reverse entries against the authoritative forward edge and repair mismatches. Delay marker collection until old updates can no longer reappear."
    ],
    "resources": [
      [
        "Consistent hashing explained",
        "https://www.youtube.com/watch?v=zaRkONvyGr8"
      ],
      [
        "Scaling Instagram with Mike Krieger",
        "https://www.youtube.com/watch?v=OThmcAHzJk0"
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
    "id": 136,
    "slug": "feed-generation-push-pull-hybrid",
    "title": "Feed generation: push, pull, hybrid",
    "note": "Push ordinary posts into active readers’ inboxes and fetch high-fanout authors at read time. Merge by a stable order and deduplicate post IDs.",
    "q": "What happens to older posts when a creator changes delivery strategy?",
    "lesson": [
      "Change delivery strategies safely",
      "A creator crosses a fan-out threshold at post 900. Inbox copies exist for earlier posts. Later posts should come from the author stream. Store a transition cursor and query overlapping ranges during migration. Merge by stable post ID and sort key.",
      "Keep old references until the feed window expires or backfill the replacement path. A hard switch with no boundary can create gaps. Overlapping reads plus deduplication make a gradual transition safe."
    ],
    "exercise": [
      "Estimate feed read amplification",
      "An active reader follows 500 ordinary authors and 20 high-volume authors. The first group pushes into one inbox. The rest are pulled individually. Calculate the logical reads and reduce the network round trips.",
      "One inbox plus 20 author streams gives 21 logical reads before post hydration. Batch keys by storage shard, fetch streams in parallel with a bounded deadline and merge sorted references. One RPC may hide several storage reads, so measure both."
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
        "Neo4j • Graph database concepts",
        "https://neo4j.com/docs/getting-started/appendix/graphdb-concepts/"
      ],
      [
        "Apache Kafka • Log design and delivery semantics",
        "https://kafka.apache.org/41/design/design/"
      ]
    ]
  },
  {
    "id": 137,
    "slug": "newly-unread-indicator",
    "title": "Design: a newly-unread indicator",
    "note": "Keep a last-read sequence per user and conversation. Compare it with the newest eligible message and advance the cursor monotonically across devices.",
    "q": "Can an older device accidentally mark a newer message unread?",
    "lesson": [
      "Update a read cursor",
      "A laptop marks messages through 120 read. A disconnected phone later submits 95. Storing the last arriving value would turn 25 messages unread again. Use an atomic maximum of stored and submitted sequence for each user and conversation.",
      "The old phone cannot move a monotonic cursor backwards. An intentional “mark unread” action needs a separate marker or explicit versioned operation. Also exclude messages the user cannot see."
    ],
    "exercise": [
      "Distinguish an indicator from an exact count",
      "The latest sequence is 110 and the reader reached 100. Two messages were deleted and three are hidden. Assuming all ten sequence positions originally contained messages and the exclusions are distinct, how many unread messages remain?",
      "Five eligible messages remain. Subtracting sequence numbers alone gives ten. A Boolean indicator needs only evidence of one eligible newer item. Exact counts require visibility-aware indexing or scanning, especially when permissions can change."
    ],
    "resources": [
      [
        "Lamport • Time, clocks and ordering",
        "https://www.youtube.com/watch?v=nfRouGH0oMg"
      ],
      [
        "How Kafka works • Apache Kafka fundamentals",
        "https://www.youtube.com/watch?v=jY02MB-sz8I"
      ],
      [
        "Lamport • Time, clocks and event ordering (PDF)",
        "https://lamport.azurewebsites.net/pubs/time-clocks.pdf"
      ],
      [
        "Automerge • Conflict handling",
        "https://automerge.org/docs/reference/documents/conflicts/"
      ]
    ]
  },
  {
    "id": 138,
    "slug": "hashtag-extraction-and-tag-store",
    "title": "Hashtag extraction and tag store",
    "note": "Normalize Unicode and case while preserving the display spelling. Update the tag-to-post index by diffing old and new tags on edits.",
    "q": "How should a deleted private post disappear from a tag page?",
    "lesson": [
      "Maintain a tag index",
      "A post changes from #Travel #Food to #Travel #Music. Normalize tags, compute the set difference, remove Food, add Music and leave Travel untouched. Attach the post version to each change so a delayed edit cannot reverse a newer deletion.",
      "Send a versioned tombstone to the index and filter by current visibility at read time. Track propagation to cached tag pages and rebuild stale index entries from the authoritative post store."
    ],
    "exercise": [
      "Prevent Unicode duplicates",
      "Two users type café, one with a composed final character and another with a base letter plus combining accent. Plan a tag storage key and a display rule. Is lowercasing enough?",
      "Use a documented Unicode normalization step such as NFC and a consistent case policy for the lookup key. Keep the chosen display spelling separately. Lowercasing alone does not unify canonical representations. Test combining marks and language-specific case behavior."
    ],
    "resources": [
      [
        "How Kafka works • Apache Kafka fundamentals",
        "https://www.youtube.com/watch?v=jY02MB-sz8I"
      ],
      [
        "Building a search engine with Python and Elasticsearch • PyCon",
        "https://www.youtube.com/watch?v=6_P_h2bDwYs"
      ],
      [
        "Elastic • Full-text queries",
        "https://www.elastic.co/docs/reference/query-languages/query-dsl/full-text-queries"
      ],
      [
        "Unicode • Normalization forms",
        "https://unicode.org/reports/tr15/"
      ]
    ]
  },
  {
    "id": 139,
    "slug": "reaction-modeling",
    "title": "Reaction modeling",
    "note": "Use a unique key for the actor and target if only one reaction is allowed. Process a change of emoji as one state transition and update derived totals.",
    "q": "What should two repeated requests to like the same post do?",
    "lesson": [
      "Change an emoji exactly once",
      "A user changes a heart to a smile. Read the old reaction under a transaction, replace it and emit one versioned transition. A projection subtracts one heart and adds one smile. A retry that finds the desired state already set should emit no extra increment.",
      "A request meaning “set like” should leave one like. A toggle endpoint could undo the first action on retry. Use an explicit desired state and a unique user-target pair."
    ],
    "exercise": [
      "Reconcile reactions after a replay",
      "A projection receives like at version 1, heart at version 2 and a replay of version 1. Describe how to maintain both the user state and aggregate counts correctly.",
      "Apply each newer state against the stored prior reaction. At version 2 decrement like and increment heart in one atomic update. Ignore the old replay. If events are missing, rebuild from authoritative current reactions or use a full-state transition with version checks."
    ],
    "resources": [
      [
        "CMU • Multi-version concurrency control",
        "https://www.youtube.com/watch?v=ht8Tx6DWn_E"
      ],
      [
        "How Kafka works • Apache Kafka fundamentals",
        "https://www.youtube.com/watch?v=jY02MB-sz8I"
      ],
      [
        "PostgreSQL • Constraints and data integrity",
        "https://www.postgresql.org/docs/current/ddl-constraints.html"
      ]
    ]
  },
  {
    "id": 140,
    "slug": "photo-tagging-coordinate-model",
    "title": "Design: photo tagging coordinates",
    "note": "Store coordinates as fractions of the oriented original image. Apply the crop and scale transforms at display time.",
    "q": "Where does a tag at x equal to 0.75 land on a 400-pixel uncropped photo?",
    "lesson": [
      "Transform image coordinates",
      "A tag at pixel (1500,500) in a 2000 × 1000 image becomes (0.75,0.5). On a 400 × 200 display multiply each fraction by the rendered dimension. If cropping starts at x=1000 and spans 1000 original pixels, the local x becomes (1500−1000)/1000.",
      "It lands at x=300 pixels on the uncropped image. With the example crop it moves to x=200 on a 400-pixel display. Hide a tag that falls outside the visible crop."
    ],
    "exercise": [
      "Include letterboxing in image math",
      "A 1,600 × 900 image is fitted without cropping inside an 800 × 600 box and centered. Locate normalized point (0.25,0.8) in the box.",
      "The rendered image is 800 × 450 with 75 pixels of padding above and below. The point appears at x = 200 and y = 75 + 360 = 435. Reverse the transform when storing clicks and reject clicks in the padding."
    ],
    "resources": [
      [
        "Scaling Instagram with Mike Krieger",
        "https://www.youtube.com/watch?v=OThmcAHzJk0"
      ],
      [
        "MDN • Image sizing and cropping",
        "https://developer.mozilla.org/en-US/docs/Web/CSS/object-fit"
      ]
    ]
  },
  {
    "id": 141,
    "slug": "live-commentary-system-design",
    "title": "Design: live commentary",
    "note": "Assign a sequence within each match and broadcast changes to subscribed gateways. Send corrections against stable event IDs and replay gaps on reconnect.",
    "q": "How do clients display a score correction without duplicating a goal?",
    "lesson": [
      "Correct a live event",
      "Event G9 at stream sequence 80 adds a goal. A review at sequence 84 overturns it. Broadcast a new message referencing G9 and carrying the corrected state. The stream sequence answers “what changed next?” while the event ID answers “which play changed?”",
      "Replace or invalidate G9 in the local event map and derive the score from the corrected state. Ignore duplicate revisions. If sequence numbers skip, replay missing messages or refresh the scoreboard."
    ],
    "exercise": [
      "Handle two clocks on a live feed",
      "A sports event occurred at match minute 42 but was entered after an event at minute 44. Which ordering should the replay log use and which should the match timeline display?",
      "Keep a monotonically assigned stream position for delivery and reconnection. Store match time separately for display. Insert late events into their correct visual position using a stable tie-breaker. A user who already saw minute 44 still receives the late correction."
    ],
    "resources": [
      [
        "How Kafka works • Apache Kafka fundamentals",
        "https://www.youtube.com/watch?v=jY02MB-sz8I"
      ],
      [
        "WebSockets • Handshake and use cases",
        "https://www.youtube.com/watch?v=2Nt-ZrNP22A"
      ],
      [
        "MDN • WebSockets",
        "https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API"
      ],
      [
        "Apache Kafka • Log design and delivery semantics",
        "https://kafka.apache.org/41/design/design/"
      ]
    ]
  }
]);
