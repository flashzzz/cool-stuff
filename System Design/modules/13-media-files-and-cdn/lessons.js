registerModule(12, [
  {
    "id": 150,
    "slug": "direct-to-object-storage-upload",
    "title": "Direct-to-object-storage upload",
    "note": "Authorize an object key and issue a short-lived upload capability. Verify ownership, size and checksum server-side before marking the file ready.",
    "q": "How do you remove uploads that never receive a completion request?",
    "lesson": [
      "Give the browser a narrow upload grant",
      "The API authenticates a user and records a pending upload under a fresh object key. It grants temporary write access to that key. The browser sends bytes directly to storage. A finalization step verifies the resulting object and makes it available. This saves a second trip through application servers.",
      "Set a lifecycle policy for unfinished multipart sessions and periodically reconcile pending records against actual objects. Before cleanup, check for completed uploads whose callbacks were lost and give active transfers a grace period."
    ],
    "exercise": [
      "Prevent upload replacement after approval",
      "A client uploads data, passes a content check and then reuses the same still-valid upload grant to replace the object. How can the service guarantee that readers receive only the checked version?",
      "Bind approval to an immutable storage version or copy the verified bytes to a protected final key. Readers must resolve that exact version. Restrict the upload permission to staging, enforce size constraints and make finalization conditional on the expected digest."
    ],
    "resources": [
      [
        "Video streaming and adaptive bitrates",
        "https://www.youtube.com/watch?v=ESyCoNYFy5U"
      ],
      [
        "Scaling Instagram with Mike Krieger",
        "https://www.youtube.com/watch?v=OThmcAHzJk0"
      ],
      [
        "Amazon S3 • Object lifecycle",
        "https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lifecycle-mgmt.html"
      ],
      [
        "Amazon S3 • Multipart upload workflow",
        "https://docs.aws.amazon.com/AmazonS3/latest/userguide/mpuoverview.html"
      ]
    ]
  },
  {
    "id": 151,
    "slug": "image-cdn-and-resizing",
    "title": "Image CDN and resizing",
    "note": "Normalize resize parameters and cache variants by source version, dimensions and format. Restrict allowable sizes to bound processing and cache growth.",
    "q": "How many variants can ten widths and three formats create?",
    "lesson": [
      "Control image variants",
      "A 4,000-pixel original may be displayed in a 320-pixel card. A resizing service maps a requested width to an allowed size, generates the derivative on a cache miss and stores it under a key containing source version, dimensions, fit and output format.",
      "Ten widths and three formats produce up to 30 variants per source before considering crops or pixel densities. Letting clients choose arbitrary widths can create thousands of expensive cold transformations."
    ],
    "exercise": [
      "Calculate variant storage",
      "A catalog holds 200,000 originals. Each of 12 resized variants averages 80 KB. Compare eager generation with an on-demand strategy where only 30% of variants are ever requested.",
      "Eager generation uses 192 GB of derivative storage. Generating only requested variants uses roughly 57.6 GB before eviction and metadata. The first viewer pays transformation latency. Precompute common sizes and coalesce misses on rarer variants."
    ],
    "resources": [
      [
        "Scaling Instagram with Mike Krieger",
        "https://www.youtube.com/watch?v=OThmcAHzJk0"
      ],
      [
        "MDN • HTTP reference",
        "https://developer.mozilla.org/en-US/docs/Web/HTTP"
      ],
      [
        "MDN • Image sizing and cropping",
        "https://developer.mozilla.org/en-US/docs/Web/CSS/object-fit"
      ]
    ]
  },
  {
    "id": 152,
    "slug": "gravatar-style-avatar-service",
    "title": "An avatar service",
    "note": "Map a normalized identity to a stable avatar key and cache several sizes. A predictable email hash can reveal membership, so use opaque IDs when privacy matters.",
    "q": "How would a changed avatar reach previously cached clients?",
    "lesson": [
      "Refresh an avatar consistently",
      "A profile response includes an avatar URL ending in /v8/96.webp. The user uploads a replacement. After the new file is verified, change the profile pointer to v9. Existing caches can keep v8 safely as long as continued access is permitted.",
      "New profile reads receive the new URL and miss the old cache entry. Refresh cached profile metadata too. For sensitive removals, revoke access and purge previous versions instead of relying on natural expiry."
    ],
    "exercise": [
      "Separate identity from representation",
      "A user changes their login email but wants to keep the same avatar. A former address may later belong to another user. Describe a stable URL scheme and a privacy-preserving default.",
      "Use an opaque account ID, avatar generation and permitted size in the path. Resolve email to account only inside the service. Provide a generic default where discovery would expose membership. Profile changes should update the generation without reassigning historical identity."
    ],
    "resources": [
      [
        "Redis and MongoDB • Cache-aside pattern",
        "https://www.youtube.com/watch?v=AJhTduDOVCs"
      ],
      [
        "MDN • HTTP reference",
        "https://developer.mozilla.org/en-US/docs/Web/HTTP"
      ],
      [
        "AWS Builders’ Library • Caching challenges",
        "https://aws.amazon.com/builders-library/caching-challenges-and-strategies/"
      ]
    ]
  },
  {
    "id": 153,
    "slug": "video-upload-signed-url-multipart",
    "title": "Video upload: signed URLs and multipart",
    "note": "Initiate one upload session and authorize numbered parts. Retry failed parts independently, verify the final list and expire abandoned sessions.",
    "q": "How does a browser resume a large transfer after restarting?",
    "lesson": [
      "Resume a multipart upload",
      "A 1 GiB video divided into 16 MiB chunks has 64 parts. If the connection fails after 60 complete parts, the client can reuse those receipts. The server must associate the session with the user and the intended file so two files cannot be spliced accidentally.",
      "Recover the upload ID, compare the storage service’s part list with local checksums, renew expired grants and resend only missing or invalid parts. Finalize with the complete ordered part list."
    ],
    "exercise": [
      "Choose multipart concurrency",
      "A 2 GiB upload uses 32 MiB parts. The client keeps four full part buffers and double-buffers each active transfer. Estimate the part count and peak payload memory. How could a phone use less?",
      "There are 64 parts. Four transfers with two buffers each consume 256 MiB before overhead. Reduce concurrency, stream slices or choose smaller supported parts. Persist completed part receipts so lower-memory clients can safely resume after interruption."
    ],
    "resources": [
      [
        "Checksums and error detection",
        "https://www.youtube.com/watch?v=CxjrrWt9CLU"
      ],
      [
        "Video streaming and adaptive bitrates",
        "https://www.youtube.com/watch?v=ESyCoNYFy5U"
      ],
      [
        "Amazon S3 • Multipart upload workflow",
        "https://docs.aws.amazon.com/AmazonS3/latest/userguide/mpuoverview.html"
      ],
      [
        "Amazon S3 • Checking object integrity",
        "https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html"
      ]
    ]
  },
  {
    "id": 154,
    "slug": "video-transcoding-pipeline",
    "title": "Video transcoding pipeline",
    "note": "Probe the original, enqueue rendition jobs and align segment boundaries. Publish the playback manifest only when its referenced segments are ready.",
    "q": "Can playback begin while the highest resolution is still encoding?",
    "lesson": [
      "Build a playable subset",
      "Encode 360p, 720p and 1080p as separate jobs. Use aligned keyframes so players can switch renditions at segment boundaries. A coordinator validates the generated segments and publishes a master playlist with only the ready variants. Failed jobs can retry independently.",
      "Yes. Publish the verified lower-resolution versions first and update the master playlist as higher resolutions finish. Never list a rendition whose referenced media is unavailable. Some clients may need to reload the playlist."
    ],
    "exercise": [
      "Find the encoding bottleneck",
      "Three rendition jobs for a ten-minute video require 4, 8 and 15 worker-minutes. You have two identical workers and jobs cannot be split. Find the shortest schedule and time to a first playable result.",
      "Start the 15-minute job on one worker and run the four-minute then eight-minute jobs on the other. All finish in 15 minutes, the lower bound set by the longest job. The first variant is ready after four minutes plus packaging and publication."
    ],
    "resources": [
      [
        "Video streaming and adaptive bitrates",
        "https://www.youtube.com/watch?v=ESyCoNYFy5U"
      ],
      [
        "HTTP Live Streaming • Adaptive bitrate streaming",
        "https://www.youtube.com/watch?v=6JTV4PwisoQ"
      ],
      [
        "Apache Airflow • DAGs and task dependencies",
        "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/dags.html"
      ],
      [
        "Apple • HTTP Live Streaming",
        "https://developer.apple.com/streaming/"
      ]
    ]
  },
  {
    "id": 155,
    "slug": "adaptive-bitrate-and-cdn-decider",
    "title": "Adaptive bitrate and the CDN decider",
    "note": "The player picks a rendition from recent throughput and buffer depth. Shorter segments react faster but create more requests. Cache popular segments near viewers.",
    "q": "Why might choosing the measured peak bandwidth cause rebuffering?",
    "lesson": [
      "Calculate buffer depletion",
      "A four-second segment at 6 Mb/s contains 24 megabits. On a 4 Mb/s link it takes six seconds to download. During that interval playback consumes six seconds and replenishes only four, shrinking the buffer by two seconds per segment. Switching down early prevents a stall.",
      "A recent peak may be transient. Throughput can fall during the next segment and request overhead consumes time. Choose a safety margin, track buffer occupancy and avoid oscillating between qualities."
    ],
    "exercise": [
      "Choose a safe quality switch",
      "Available bitrates are 1, 2.5, 4 and 6 Mb/s. Recent measured throughput is 5 Mb/s. A player budgets 75% of that rate. Pick a rendition and compute download time for a four-second segment at the measured rate.",
      "The budget is 3.75 Mb/s so the player selects 2.5 Mb/s. A segment contains 10 megabits and takes about two seconds to download. The buffer gains about two seconds, ignoring overhead. Require sustained headroom before moving up."
    ],
    "resources": [
      [
        "Video streaming and adaptive bitrates",
        "https://www.youtube.com/watch?v=ESyCoNYFy5U"
      ],
      [
        "HTTP Live Streaming • Adaptive bitrate streaming",
        "https://www.youtube.com/watch?v=6JTV4PwisoQ"
      ],
      [
        "Apple • HTTP Live Streaming",
        "https://developer.apple.com/streaming/"
      ]
    ]
  },
  {
    "id": 156,
    "slug": "signed-urls-drm-and-video-security",
    "title": "Signed URLs, DRM, and video security",
    "note": "Signed URLs limit access to a resource for a time. DRM encrypts media and gates playback keys through a license service. Plan for key rotation and renewal.",
    "q": "What happens when a viewing session outlasts its signed URL?",
    "lesson": [
      "Separate delivery access and playback rights",
      "A signed media URL grants access until its expiry. An encrypted stream also needs a usable decryption license. A viewer may still have buffered bytes when the delivery URL expires, yet the next segment request can fail. License expiry can independently stop decryption.",
      "Refresh short-lived grants while the user remains entitled, allowing for clock skew and network delay. Renew licenses through the player’s supported flow. If access is revoked, stop granting new access and follow the license policy."
    ],
    "exercise": [
      "Compute a renewal margin",
      "A playback grant expires at 12:30:00. Token refresh may take eight seconds, clock skew can consume five seconds and one retry needs ten seconds. Find the latest planned refresh time and consider revocation.",
      "Reserve at least 23 seconds and start by 12:29:37, earlier if scheduling is uncertain. Reevaluate entitlement on refresh. Shorter grants limit stale access but increase renewal traffic and sensitivity to authentication outages."
    ],
    "resources": [
      [
        "Video streaming and adaptive bitrates",
        "https://www.youtube.com/watch?v=ESyCoNYFy5U"
      ],
      [
        "HTTP Live Streaming • Adaptive bitrate streaming",
        "https://www.youtube.com/watch?v=6JTV4PwisoQ"
      ],
      [
        "Amazon S3 • Presigned URLs",
        "https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-presigned-url.html"
      ],
      [
        "Apple • HTTP Live Streaming",
        "https://developer.apple.com/streaming/"
      ]
    ]
  },
  {
    "id": 157,
    "slug": "live-streaming-webrtc-and-latency",
    "title": "Live streaming, WebRTC, and latency",
    "note": "WebRTC supports low-delay interactive media. A forwarding server can route streams to participants while a segmented CDN path serves a large passive audience.",
    "q": "Which audience needs subsecond feedback?",
    "lesson": [
      "Allocate a latency budget",
      "An interactive call spends 40 ms capturing and encoding, 80 ms in transit and 60 ms buffering and decoding. That totals 180 ms one way. A segmented broadcast may wait for seconds of media before playback but can serve many viewers from cached copies.",
      "Presenters and participants who interrupt or respond in conversation need the shortest delay. Passive viewers can often tolerate a larger buffer. Route the stage through an interactive path and package a broadcast for the audience."
    ],
    "exercise": [
      "Estimate a broadcast fan-out",
      "A presenter sends 2 Mb/s video to 40 viewers. Compare direct peer uploads with sending one stream to a forwarding server. Which part of the system now carries the multiplied bandwidth?",
      "Direct distribution needs roughly 80 Mb/s of presenter upload. A forwarding server accepts about 2 Mb/s from the presenter and sends about 80 Mb/s to viewers, before overhead or quality adaptation. Capacity planning moves to server egress and regional placement."
    ],
    "resources": [
      [
        "WebSockets • Handshake and use cases",
        "https://www.youtube.com/watch?v=2Nt-ZrNP22A"
      ],
      [
        "Video streaming and adaptive bitrates",
        "https://www.youtube.com/watch?v=ESyCoNYFy5U"
      ],
      [
        "Apple • HTTP Live Streaming",
        "https://developer.apple.com/streaming/"
      ],
      [
        "WebRTC • Peer connections",
        "https://webrtc.org/getting-started/peer-connections"
      ]
    ]
  },
  {
    "id": 158,
    "slug": "remote-file-sync-design",
    "title": "Remote file sync design",
    "note": "Track a remote change cursor and the last shared file version. Upload local changes conditionally and preserve both versions when concurrent edits conflict.",
    "q": "How do offline clients learn about remote deletions?",
    "lesson": [
      "Propagate an offline delete",
      "Both devices know file F at revision 7. A deletes it while B is offline and edits its local copy. The server records a deletion at revision 8. B reconnects with an edit based on 7. A blind upload would bring back a file the user deleted.",
      "Send deletion markers in the incremental change stream. Detect the stale base version and preserve unsynced edits as a conflict copy if appropriate. Devices older than retained history must reconcile against a fresh inventory."
    ],
    "exercise": [
      "Resolve rename versus edit",
      "Two offline devices start from file ID F, name draft and version 4. A renames it final. B edits content under the old name. Explain when an automatic merge is safe.",
      "If identity is stable and the operations affect independent fields, retain A’s name and B’s content after checking both base versions. A name collision, concurrent content change or deletion requires explicit conflict handling. Do not create a second file just because paths differ."
    ],
    "resources": [
      [
        "System design • Dropbox and file synchronization",
        "https://www.youtube.com/watch?v=WpLOOULIoPM"
      ],
      [
        "Automerge • Conflict handling",
        "https://automerge.org/docs/reference/documents/conflicts/"
      ],
      [
        "Restic • Chunks, snapshots and content addressing",
        "https://restic.readthedocs.io/en/stable/100_references.html"
      ]
    ]
  },
  {
    "id": 159,
    "slug": "fixed-block-chunking-and-content-addressing",
    "title": "Fixed-block chunking and content addressing",
    "note": "Split files into fixed blocks, hash each block and transfer missing hashes. An insertion at the beginning shifts every later boundary and limits reuse.",
    "q": "When would content-defined chunking save bandwidth?",
    "lesson": [
      "Compare fixed and content-defined blocks",
      "Split ABCDEFGH into ABCD and EFGH. Insert X at the beginning. Fixed four-byte boundaries now yield XABC, DEFG and H. Every block hash changes even though eight bytes are unchanged. A rolling fingerprint can find boundaries based on nearby content and resynchronize.",
      "Content-defined boundaries help when insertions or deletions shift large unchanged regions, as in edited archives. Fixed blocks remain simpler for in-place page updates. Variable chunking costs more CPU and needs size limits."
    ],
    "exercise": [
      "Estimate deduplication savings",
      "A 100 MiB file uses 25 equal chunks. Ten later versions replace one distinct chunk each. How much payload storage is required if every changed chunk is unique and all unchanged chunks are reused?",
      "Store the original 100 MiB plus ten new four-MiB chunks, for 140 MiB. Eleven independent full copies would take 1,100 MiB. Manifests, indexes and redundancy consume additional space. Global deduplication also requires careful tenant isolation."
    ],
    "resources": [
      [
        "System design • Dropbox and file synchronization",
        "https://www.youtube.com/watch?v=WpLOOULIoPM"
      ],
      [
        "Amazon S3 • Checking object integrity",
        "https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html"
      ],
      [
        "Restic • Chunks, snapshots and content addressing",
        "https://restic.readthedocs.io/en/stable/100_references.html"
      ]
    ]
  },
  {
    "id": 160,
    "slug": "blocklist-versioned-file-metadata",
    "title": "Blocklist versioned file metadata",
    "note": "Represent a version by an ordered list of immutable block IDs. Publish a new list atomically and retain blocks reachable from older snapshots.",
    "q": "Can deleting the current file free blocks used by another version?",
    "lesson": [
      "Trace block reachability",
      "Version one references [A,B,C]. Version two references [A,D,C]. Another file references [B,E]. Removing version one does not free B because the other file still needs it. Removing version two may free D if no snapshot or in-progress write depends on it.",
      "Never reclaim a block while any live manifest references it. Use reliable reference counts or mark reachable blocks from retained manifests. Account for concurrent uploads during the collection cycle."
    ],
    "exercise": [
      "Protect a version during garbage collection",
      "A collector scans all published manifests at noon. A writer uploads a new block at 12:01 and publishes its manifest at 12:03. The collector sweeps at 12:04. Why is the block at risk?",
      "The block was absent from the original mark set. Sweep only blocks older than a safe generation boundary and protect pending writer sessions. Coordinate references to older previously unmarked blocks using a write barrier or rescan before reclamation."
    ],
    "resources": [
      [
        "System design • Dropbox and file synchronization",
        "https://www.youtube.com/watch?v=WpLOOULIoPM"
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
        "Restic • Chunks, snapshots and content addressing",
        "https://restic.readthedocs.io/en/stable/100_references.html"
      ]
    ]
  }
]);
