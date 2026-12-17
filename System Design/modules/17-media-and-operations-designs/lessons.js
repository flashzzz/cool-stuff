registerModule(16, [
  {
    "id": 189,
    "slug": "ride-matching-system-design",
    "title": "Design: ride matching",
    "note": "Refresh available driver positions, shortlist by distance and rerank by road travel time. Reserve a driver with a conditional state change before sending an offer.",
    "q": "Can two dispatchers assign the same driver at once?",
    "lesson": [
      "Dispatch a ride",
      "Drivers send position updates with sequence and timestamp. Filter stale drivers and shortlist nearby vehicles. A routing service estimates pickup time for the best candidates. Create a short-lived offer with a unique token and atomically change available to offered. Acceptance must match the token and the rider’s open request. A rejected or expired offer triggers another search.",
      "Only one dispatcher can successfully claim the same available driver if the state change is conditional and authoritative. Also prevent two drivers from committing the same trip. Recheck both sides when confirming and release any losing reservation."
    ],
    "exercise": [
      "Resolve late ride acceptance",
      "Driver A receives offer 81. It expires and driver B receives 82. A’s acceptance reaches the service after B accepts. What invariant prevents two drivers from being dispatched?",
      "A trip can have at most one active confirmed assignment. The acceptance transaction must compare the current offer ID, expiry, trip state and driver state. Reject A’s obsolete token, release any leftover hold and notify A of the current outcome."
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
        "PostgreSQL • Transaction isolation",
        "https://www.postgresql.org/docs/current/transaction-iso.html"
      ],
      [
        "Uber H3 • Spatial indexing",
        "https://h3geo.org/docs/"
      ]
    ]
  },
  {
    "id": 190,
    "slug": "video-platform-system-design",
    "title": "Design: a video platform",
    "note": "Upload parts directly to storage, encode multiple resolutions and publish a manifest. Deliver segments through a CDN and measure startup delay and rebuffering by region.",
    "q": "What should viewers see if one rendition fails?",
    "lesson": [
      "Design video upload and playback",
      "Accept resumable uploads into object storage and enqueue encoding jobs for several resolutions. Package aligned segments, validate manifests and distribute through a CDN. A one-hour stream at 4 Mb/s transfers about 1.8 GB per viewer before overhead. Edge hit rate and bitrate selection therefore drive cost. Measure player startup, stalls and playback errors separately from server response time.",
      "Publish only verified variants. A failed 1080p job should leave 360p and 720p playable. Retry the failed job independently and add it to a later manifest. If all encodes fail, keep the video in an explicit processing-error state."
    ],
    "exercise": [
      "Estimate delivery bandwidth",
      "A live event has 80,000 viewers watching an average of 3 Mb/s. Calculate edge egress and origin egress if 98% of bytes are served from cache. What could cause a temporary origin spike?",
      "Total egress is 240 Gb/s, with roughly 4.8 Gb/s reaching origin under the assumed byte-hit ratio. Newly published segments, regional cold caches or personalized cache keys can cause correlated misses. Coalesce fills and monitor byte-hit ratio by rendition."
    ],
    "resources": [
      [
        "Capacity planning • Back-of-the-envelope estimates",
        "https://www.youtube.com/watch?v=UC5xf8FbdJc"
      ],
      [
        "Video streaming and adaptive bitrates",
        "https://www.youtube.com/watch?v=ESyCoNYFy5U"
      ],
      [
        "Apple • HTTP Live Streaming",
        "https://developer.apple.com/streaming/"
      ]
    ]
  },
  {
    "id": 191,
    "slug": "file-sync-system-design",
    "title": "Design: a file sync service",
    "note": "Use content hashes to transfer changed blocks and a versioned manifest to commit each file. Stream metadata changes to devices and preserve conflicts from offline edits.",
    "q": "Can a rename complete without re-uploading the file?",
    "lesson": [
      "Design cross-device file sync",
      "A desktop splits a 100 MiB file into 25 four-MiB blocks. An edit entirely inside block eight can require only one new block. Upload missing blocks first, then commit a new ordered manifest conditional on the previous file version. Devices consume a change log and download only missing content. Preserve local conflicts before replacing files.",
      "Yes. Give a file a permanent ID and store its parent folder and name separately from the content manifest. A rename changes only metadata. Check for name collisions and authorization in the destination folder."
    ],
    "exercise": [
      "Plan a conflict-safe restore",
      "A laptop restores an old folder snapshot while a phone creates a new file in the same directory. Should the restore delete the new file? Specify behavior for two restore modes.",
      "A merge restore can add historical versions while preserving newer unrelated files. An exact replacement must preview deletions, bind the request to the observed directory generation and preserve recovery information. Reject or reconfirm when concurrent edits change that generation."
    ],
    "resources": [
      [
        "System design • Dropbox and file synchronization",
        "https://www.youtube.com/watch?v=WpLOOULIoPM"
      ],
      [
        "PostgreSQL • Constraints and data integrity",
        "https://www.postgresql.org/docs/current/ddl-constraints.html"
      ],
      [
        "Automerge • Conflict handling",
        "https://automerge.org/docs/reference/documents/conflicts/"
      ]
    ]
  },
  {
    "id": 192,
    "slug": "observability-slo-case-study",
    "title": "Design: observability and SLOs",
    "note": "For checkout, measure successful completions within a latency threshold. Compare short and long budget-burn windows and use traces to distinguish payment delays from database waits.",
    "q": "Which alert should page an engineer during a five-minute spike?",
    "lesson": [
      "Define a checkout reliability goal",
      "Suppose the goal is 99.9% of eligible checkouts confirmed within two seconds over 30 days. Count a slow success as bad once. A 2% bad-event rate consumes the allowed fraction at 20 times the normal rate. Compare a short window with a longer one so a recovered spike does not keep paging. Trace from client submission through inventory and the payment provider.",
      "Page for sustained rapid budget loss visible in both windows, or for severe immediate customer impact. Route modest slow burns to follow-up work. A single noisy CPU sample without user impact is primarily diagnostic."
    ],
    "exercise": [
      "Detect a hidden regional outage",
      "A region serves 0.5% of traffic and fails every checkout for ten minutes. Other regions have no failures. Calculate overall success during the interval and explain why aggregate monitoring alone is risky.",
      "Global success is 99.5% during the incident, even though that region is completely unavailable. Over a longer window the aggregate effect can look even smaller. Pair global budget monitoring with regional success checks, synthetic journeys and traffic-drop detection."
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
    "id": 193,
    "slug": "zero-downtime-database-migration-case-study",
    "title": "Design: a database migration",
    "note": "Copy a consistent snapshot and stream subsequent changes from its log position. Compare reads, drain lag and switch the writer with a rollback plan for new writes.",
    "q": "How will the old store receive changes after cutover if rollback is needed?",
    "lesson": [
      "Move a database without losing writes",
      "Start change capture at a position consistent with the source snapshot. Copy rows in chunks and apply later changes in order, including deletes. Check counts and sampled values, then shadow representative reads. At cutover drain in-flight writes, fence the old writer and wait for the target to apply the final position before routing new writes. Measure the brief handoff delay.",
      "Establish reverse change capture with loop prevention or retain a durable write journal for replay. Without a tested way to return new writes, switching the connection string back can lose data. Define the point after which forward repair is safer."
    ],
    "exercise": [
      "Validate a live cutover",
      "A source accepts 4,000 updates/s. The target applies 5,000/s and trails by 300,000 updates. Estimate time to catch up. At promotion, how can you demonstrate that the final acknowledged source write reached the target?",
      "The net 1,000 updates/s clears the gap in five minutes if rates hold. Fence the source, record its final durable log position and wait for target application through that position. Check representative rows and ensure the old writer cannot accept new traffic."
    ],
    "resources": [
      [
        "CMU • Multi-version concurrency control",
        "https://www.youtube.com/watch?v=ht8Tx6DWn_E"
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
    "id": 194,
    "slug": "interview-design-instagram",
    "title": "Design: a photo-sharing interview",
    "note": "Separate photo bytes from post metadata. Upload to object storage, create derivatives in workers and distribute post IDs to timelines. Serve images through an edge cache.",
    "q": "How would a private account change media delivery?",
    "lesson": [
      "Walk through a photo-sharing interview",
      "Scope the first version to posting photos, following users and reading a feed. At one million daily uploads averaging 3 MB, originals add 3 TB per day before variants. Store images separately from users, posts and follow edges. Generate thumbnails in workers, publish ready posts and deliver images through a CDN. Explain where a failed upload remains pending and why a celebrity feed needs a different read strategy.",
      "Authorize the requesting viewer before issuing access to private media. Use private origins and short-lived grants, avoid shared public URLs and consider revocation delay. Recheck access when hydrating cached feed references."
    ],
    "exercise": [
      "Defend the design in an interview",
      "A photo account suddenly attracts ten million followers. It publishes one post every ten minutes. Estimate average reference writes per second for pure fan-out and describe a path that still gives followers a fresh first page.",
      "Ten million divided by 600 is about 16,667 writes/s on average with a large immediate burst. Keep a short cached author stream and merge it with ordinary inboxes during reads. Recheck privacy and deletion state when resolving the post, including cached references."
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
        "Amazon S3 • Presigned URLs",
        "https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-presigned-url.html"
      ]
    ]
  }
]);
