registerModule(6, [
  {
    "id": 72,
    "slug": "storage-engine-design-constraints",
    "title": "Storage engine design constraints",
    "note": "Characterize key size, value size, update frequency, scan length and crash guarantees before choosing a layout. Estimate whether the index fits in RAM.",
    "q": "What changes when keys alone exceed memory?",
    "lesson": [
      "Size the index before the engine",
      "One billion keys at 24 bytes each need 24 GB for key bytes alone. Add an eight-byte offset and eight bytes of bookkeeping and the estimate reaches 40 GB before allocator overhead. A 32 GB machine cannot hold this full directory comfortably.",
      "Use a disk-resident tree, a sparse in-memory index over sorted blocks or more partitions. Measure how many extra page reads each choice costs on cold and warm lookups."
    ],
    "exercise": [
      "Convert a workload into IOPS",
      "A service performs 30,000 point lookups/s. Eighty percent hit memory. Each miss requires two random page reads. Estimate the minimum read IOPS and a reason the estimate could be low.",
      "6,000 misses/s × 2 reads = 12,000 read IOPS. Compaction, background scans, writes and cache churn compete for the same device. Benchmark mixed workloads with a dataset larger than memory and inspect p99 latency at the target rate."
    ],
    "resources": [
      [
        "Capacity planning • Back-of-the-envelope estimates",
        "https://www.youtube.com/watch?v=UC5xf8FbdJc"
      ],
      [
        "CMU • Database storage",
        "https://www.youtube.com/watch?v=DJ5u5HrbcMk"
      ],
      [
        "AWS • Making architecture decisions",
        "https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html"
      ],
      [
        "Apache Parquet • Columnar file layout",
        "https://parquet.apache.org/docs/file-format/"
      ]
    ]
  },
  {
    "id": 73,
    "slug": "storage-engine-tradeoffs",
    "title": "Storage engine tradeoffs",
    "note": "Page-oriented trees update bounded regions and support ordered reads. Log-structured engines buffer writes and later merge sorted files, consuming background bandwidth.",
    "q": "Which cost dominates under sustained random updates?",
    "lesson": [
      "Compare write costs",
      "Changing 100 bytes inside an 8 KB page can require writing an entire dirty page later. A log-structured design buffers many changes into sorted sequential files. Later merges rewrite surviving values. Both designs may also maintain a recovery log.",
      "Measure actual bytes written per client byte and tail latency during sustained load. Log-structured writes often help random ingestion until compaction falls behind. A short empty-database benchmark can miss that cost."
    ],
    "exercise": [
      "Account for multiple amplification factors",
      "A storage engine writes 600 GB for 100 GB of client updates, reads 16 KB for each 2 KB lookup and uses 150 GB for 100 GB of live data. Calculate three different amplification ratios.",
      "Write amplification is 6, read amplification by bytes is 8 and space amplification is 1.5. Improving one can worsen another. More aggressive compaction may lower read and space costs while raising total writes."
    ],
    "resources": [
      [
        "CMU • B+ tree indexes",
        "https://www.youtube.com/watch?v=scUtG_6M_lU"
      ],
      [
        "CMU • Database storage",
        "https://www.youtube.com/watch?v=DJ5u5HrbcMk"
      ],
      [
        "Apache Parquet • Columnar file layout",
        "https://parquet.apache.org/docs/file-format/"
      ],
      [
        "LevelDB • Files, logs and compaction",
        "https://github.com/google/leveldb/blob/main/doc/impl.md"
      ]
    ]
  },
  {
    "id": 74,
    "slug": "file-backed-dictionary-storage-engine",
    "title": "A file-backed dictionary",
    "note": "Append length-prefixed key and value records to a file. Keep the latest offset per key in memory and rebuild it by scanning after restart.",
    "q": "How would you recognize a partially written final record?",
    "lesson": [
      "Build a tiny key-value file",
      "Append record A=red at offset 0, then A=blue at offset 20. Update the in-memory pointer for A to 20. A restart scans from the beginning and the newest valid record wins. Deletion appends a marker so replay does not resurrect red.",
      "Store explicit lengths and a checksum. A short final record or invalid tail checksum signals a possible torn write. Recover the verified prefix under the engine’s crash rules and investigate corruption occurring in the middle."
    ],
    "exercise": [
      "Build a restart accelerator",
      "A 500 GB append-only file takes too long to scan after a restart. Design a checkpoint that still allows recovery after a crash halfway through writing the checkpoint.",
      "Write a new key-to-offset snapshot with a log position and checksum. Persist it before atomically publishing the pointer. Keep the previous checkpoint until the replacement is durable. On startup load the newest valid checkpoint and replay only records beyond its boundary."
    ],
    "resources": [
      [
        "Checksums and error detection",
        "https://www.youtube.com/watch?v=CxjrrWt9CLU"
      ],
      [
        "CMU • Logging and recovery",
        "https://www.youtube.com/watch?v=a5eLzRN8OnA"
      ],
      [
        "LevelDB • Files, logs and compaction",
        "https://github.com/google/leveldb/blob/main/doc/impl.md"
      ],
      [
        "Bitcask • Log-structured key-value storage (PDF)",
        "https://riak.com/assets/bitcask-intro.pdf"
      ]
    ]
  },
  {
    "id": 75,
    "slug": "custom-binary-file-format",
    "title": "Custom binary file format",
    "note": "Start with a magic number and version. Specify byte order, lengths and a checksum. Validate lengths against file boundaries before allocating a buffer.",
    "q": "How can an old reader skip an unfamiliar field?",
    "lesson": [
      "Parse a record safely",
      "A simple format uses four magic bytes, one version byte, a four-byte payload length, payload bytes and a checksum. With a 20-byte payload that totals 33 bytes for a four-byte checksum. Reject lengths beyond the remaining file or configured maximum.",
      "A stable framing header with a trusted length lets readers advance to the next record. Skip only optional unknown fields. Reject incompatible mandatory versions rather than silently misinterpreting data."
    ],
    "exercise": [
      "Diagnose a byte-order mismatch",
      "A record’s four length bytes are 00 00 01 00 in hexadecimal. Interpret them as big-endian and little-endian. Why should a decoder check both maximum length and remaining file size?",
      "Big-endian gives 256. Little-endian gives 65,536. The wrong interpretation can run into following records or request excessive memory. Enforce the format’s declared order and reject lengths exceeding either the format limit or available bytes."
    ],
    "resources": [
      [
        "Checksums and error detection",
        "https://www.youtube.com/watch?v=CxjrrWt9CLU"
      ],
      [
        "CMU • Database storage",
        "https://www.youtube.com/watch?v=DJ5u5HrbcMk"
      ],
      [
        "Protocol Buffers • Updating a message type",
        "https://protobuf.dev/programming-guides/proto3/"
      ],
      [
        "LevelDB • Files, logs and compaction",
        "https://github.com/google/leveldb/blob/main/doc/impl.md"
      ]
    ]
  },
  {
    "id": 76,
    "slug": "byte-range-indexed-object-storage",
    "title": "Byte-range indexed object storage",
    "note": "Pack small records into larger objects and index each record by object version, offset and length. Fetch only the required byte range.",
    "q": "Why must the index name a specific object version?",
    "lesson": [
      "Fetch a slice of a large object",
      "A pack file contains 1,000 thumbnails. The directory says image 42 starts at byte 8,192 and occupies 600 bytes. An inclusive range request uses bytes 8192–8791. Validate the returned length and checksum before decoding.",
      "A repacked object may place another image at offset 8,192. Bind the range to an immutable object name or a specific version, then publish updated offsets together."
    ],
    "exercise": [
      "Coalesce adjacent ranges",
      "An object holds records at offsets 100–199 and 230–329 inclusive. Compare two requests with a single request. When does fetching the gap make sense?",
      "Separate reads transfer 200 bytes total. A combined range of 100–329 transfers 230, adding 30 bytes but saving one request. Coalesce when the avoided fixed request cost outweighs the extra bytes and both records share access rights and version."
    ],
    "resources": [
      [
        "CMU • Database storage",
        "https://www.youtube.com/watch?v=DJ5u5HrbcMk"
      ],
      [
        "MDN • HTTP reference",
        "https://developer.mozilla.org/en-US/docs/Web/HTTP"
      ],
      [
        "LevelDB • Files, logs and compaction",
        "https://github.com/google/leveldb/blob/main/doc/impl.md"
      ]
    ]
  },
  {
    "id": 77,
    "slug": "immutable-versioned-data-files",
    "title": "Immutable versioned data files",
    "note": "Write new files under fresh names and atomically publish a manifest. Existing readers can keep using the old manifest until they finish.",
    "q": "When can a garbage collector delete a previous version?",
    "lesson": [
      "Publish one consistent snapshot",
      "A reader opens manifest M1 naming files A and B. A writer creates C and publishes M2 naming A and C. A new reader sees M2 while the old reader can finish using B. If the writer crashes before publication, C is unreferenced.",
      "Delete B only after no retained snapshot, in-flight reader or recovery policy needs M1. A generation watermark or reader lease can establish safety. An arbitrary short delay provides weaker guarantees."
    ],
    "exercise": [
      "Detect a lost manifest update",
      "Two writers read manifest 12. One adds file C while the other adds D. Both publish a replacement derived from 12. How can the second publication accidentally remove C?",
      "A blind pointer overwrite discards the first writer’s change. Publish only if the current manifest is still 12. On conflict reload the winning manifest, reconcile changes and retry against its generation. Keep abandoned files eligible for later collection."
    ],
    "resources": [
      [
        "CMU • Multi-version concurrency control",
        "https://www.youtube.com/watch?v=ht8Tx6DWn_E"
      ],
      [
        "CMU • Database storage",
        "https://www.youtube.com/watch?v=DJ5u5HrbcMk"
      ],
      [
        "LevelDB • Files, logs and compaction",
        "https://github.com/google/leveldb/blob/main/doc/impl.md"
      ],
      [
        "Amazon S3 • Multipart upload workflow",
        "https://docs.aws.amazon.com/AmazonS3/latest/userguide/mpuoverview.html"
      ]
    ]
  },
  {
    "id": 78,
    "slug": "log-structured-storage",
    "title": "Log-structured storage",
    "note": "Append updates sequentially and record deletes as tombstones. A cleaner copies live records out of fragmented segments before reclaiming them.",
    "q": "How much copying does cleaning a nearly full live segment require?",
    "lesson": [
      "Clean a segment",
      "A 100 MB segment has 90 MB of live values. Cleaning it copies 90 MB to recover just 10 MB. Another segment with 20 MB live recovers 80 MB for only 20 MB of copying. Track obsolete bytes to choose candidates.",
      "The first segment copies nine bytes per byte freed. Prefer segments with fewer live records, while reserving enough free space for the cleaner to make progress."
    ],
    "exercise": [
      "Decide when to remove a tombstone",
      "An old segment contains key X with value 9. A newer segment contains a deletion for X. A cleaner processes only the newer segment and drops the tombstone. Predict the next lookup.",
      "The obsolete value can become visible again. Retain the marker until all sources containing a shadowed earlier value are covered, including relevant replicas or snapshots. Test recovery after compacting segments in multiple orders."
    ],
    "resources": [
      [
        "CMU • Logging and recovery",
        "https://www.youtube.com/watch?v=a5eLzRN8OnA"
      ],
      [
        "CMU • Database storage",
        "https://www.youtube.com/watch?v=DJ5u5HrbcMk"
      ],
      [
        "LevelDB • Files, logs and compaction",
        "https://github.com/google/leveldb/blob/main/doc/impl.md"
      ],
      [
        "Bitcask • Log-structured key-value storage (PDF)",
        "https://riak.com/assets/bitcask-intro.pdf"
      ]
    ]
  },
  {
    "id": 79,
    "slug": "bitcask-storage-engine",
    "title": "Bitcask storage engine",
    "note": "Bitcask maps every key to a file location in an in-memory directory. Reads seek directly to the newest record and merges discard stale copies.",
    "q": "Which resource runs out first with billions of tiny values?",
    "lesson": [
      "Trace a Bitcask lookup",
      "A directory entry stores a file ID, offset and value length. A write appends the record, then changes the directory pointer. Reads use that pointer for a single data lookup. During merging, update a pointer only if it still references the record being copied.",
      "RAM for the key directory becomes the constraint when keys are numerous even if values are tiny. With 50 bytes per entry, 500 million keys already consume roughly 25 GB."
    ],
    "exercise": [
      "Make a concurrent merge safe",
      "A merger copies X from file 1 to file 5. Before it updates the key directory, a writer stores a newer X in file 6. Describe the conditional operation that prevents the merge from losing the new write.",
      "Change the pointer to file 5 only if it still equals the old file 1 location and record version. A failed comparison leaves file 6 authoritative. Retire file 1 only after active readers no longer hold references to it."
    ],
    "resources": [
      [
        "CMU • Database storage",
        "https://www.youtube.com/watch?v=DJ5u5HrbcMk"
      ],
      [
        "LevelDB • Files, logs and compaction",
        "https://github.com/google/leveldb/blob/main/doc/impl.md"
      ],
      [
        "Bitcask • Log-structured key-value storage (PDF)",
        "https://riak.com/assets/bitcask-intro.pdf"
      ]
    ]
  },
  {
    "id": 80,
    "slug": "lsm-tree-storage-engine",
    "title": "LSM-tree storage engine",
    "note": "An LSM tree accumulates updates in memory, flushes sorted runs and merges them in the background. Reads may need to consult several runs.",
    "q": "How does a compaction backlog affect lookup latency?",
    "lesson": [
      "Follow a key across levels",
      "Key X appears with sequence 90 in memory, 72 in a recent file and 30 in an older level. A current read needs 90. A snapshot at 75 may need 72. Compaction can remove old versions only after accounting for active snapshots and deeper files.",
      "More overlapping runs mean more filters and possible disk probes for a single key. Background merging also competes for I/O. Monitor pending compaction bytes and the number of overlapping recent files."
    ],
    "exercise": [
      "Compare leveling and tiering",
      "Two workloads share a disk. One ingests logs with few reads. The other serves many negative point lookups. Explain which workload is more sensitive to overlapping sorted runs.",
      "Negative lookups may inspect every plausible run before concluding absence. Leveling limits overlap at the cost of more rewriting. Tiering can reduce write work by merging several runs together, but retains more candidates. Benchmark steady-state ingestion and miss latency."
    ],
    "resources": [
      [
        "CMU • Database storage",
        "https://www.youtube.com/watch?v=DJ5u5HrbcMk"
      ],
      [
        "Apache Parquet • Columnar file layout",
        "https://parquet.apache.org/docs/file-format/"
      ],
      [
        "LevelDB • Files, logs and compaction",
        "https://github.com/google/leveldb/blob/main/doc/impl.md"
      ]
    ]
  },
  {
    "id": 81,
    "slug": "memtable-wal-and-sstable",
    "title": "Memtable, WAL, and SSTable",
    "note": "A write-ahead log protects recent changes in the memtable. After a sorted table and its manifest are durable, covered log records can be retired.",
    "q": "Which records must be replayed after a crash during flush?",
    "lesson": [
      "Crash during a flush",
      "A durable log covers writes 101–150. The engine writes those records into a sorted file but crashes before publishing the new manifest. Recovery trusts the last valid manifest, treats the unpublished file as incomplete work and reconstructs missing changes from the log.",
      "Replay durable entries newer than the published recovery boundary, honoring sequence numbers to avoid duplicate effects. Do not retire the log simply because a new file exists."
    ],
    "exercise": [
      "Calculate a flush backlog",
      "Memtables are 64 MB each. Incoming writes total 32 MB/s while flush throughput is 24 MB/s. How often is a table filled, and how fast does pending memory grow?",
      "A new table fills every two seconds. Pending work grows at 8 MB/s, equivalent to one extra 64 MB table every eight seconds. More buffers postpone a stall but cannot sustain the workload without faster flushing or lower intake."
    ],
    "resources": [
      [
        "CMU • Logging and recovery",
        "https://www.youtube.com/watch?v=a5eLzRN8OnA"
      ],
      [
        "CMU • Database storage",
        "https://www.youtube.com/watch?v=DJ5u5HrbcMk"
      ],
      [
        "PostgreSQL • Continuous archiving and recovery",
        "https://www.postgresql.org/docs/current/continuous-archiving.html"
      ],
      [
        "LevelDB • Files, logs and compaction",
        "https://github.com/google/leveldb/blob/main/doc/impl.md"
      ]
    ]
  },
  {
    "id": 82,
    "slug": "lsm-read-path-bloom-and-sparse-index",
    "title": "LSM read path: Bloom filters and sparse index",
    "note": "Check memory, then use file bounds and Bloom filters to skip unlikely runs. A sparse index locates the data block to search inside each candidate.",
    "q": "Why can a negative lookup still require disk reads?",
    "lesson": [
      "Eliminate unnecessary reads",
      "A query for dog can skip a file spanning apple through cat. Another file spanning deer through fox has a Bloom filter. If it reports possible membership, a sparse index narrows the search to one compressed block that must be inspected.",
      "A false positive can direct the search to an absent key. With ten relevant files and a 1% false-positive probability per filter, expect roughly 0.1 false candidate blocks per absent query before cache effects."
    ],
    "exercise": [
      "Estimate miss cost across files",
      "An absent key overlaps 20 runs. Each filter has a 2% false-positive probability. Estimate expected candidate blocks and, assuming independence, the chance of at least one false positive.",
      "The expected number is 20 × 0.02 = 0.4. The probability of one or more is 1 − 0.98²⁰ ≈ 33.2%. A filter cache miss or correlated hashes change the observed latency, so record actual block reads too."
    ],
    "resources": [
      [
        "CMU • B+ tree indexes",
        "https://www.youtube.com/watch?v=scUtG_6M_lU"
      ],
      [
        "Mining data streams • Bloom filters",
        "https://www.youtube.com/watch?v=31HK0qLVqVo"
      ],
      [
        "Redis • Bloom filters",
        "https://redis.io/docs/latest/develop/data-types/probabilistic/bloom-filter/"
      ],
      [
        "LevelDB • Files, logs and compaction",
        "https://github.com/google/leveldb/blob/main/doc/impl.md"
      ]
    ]
  },
  {
    "id": 83,
    "slug": "compaction-and-amplification",
    "title": "Compaction and amplification",
    "note": "Compaction rewrites data to reduce overlapping files and reclaim space. Writing 5 GB internally for 1 GB of incoming data gives a write amplification of five.",
    "q": "How would throttling merges change temporary disk usage?",
    "lesson": [
      "Account for background writes",
      "A device sustains 500 MB/s of writes. If each client byte creates five physical write bytes, the idealized client ceiling is 100 MB/s before reserving room for other traffic. Bursts can hide the limit until pending files accumulate.",
      "Throttling reduces immediate interference with foreground requests but leaves obsolete files and overlapping runs longer. Reserve disk headroom and slow intake if the merge backlog grows continuously."
    ],
    "exercise": [
      "Budget for a compaction burst",
      "A merge consumes 300 GB of input and writes 220 GB of output. Old files remain until the replacement manifest is committed. If the volume has 180 GB free, can it finish in one pass?",
      "It lacks at least 40 GB even before temporary data and ongoing writes. Split the merge into smaller independent ranges where safe or add capacity. Reserve enough space to finish and publish each range before reclaiming its old files."
    ],
    "resources": [
      [
        "CMU • Database storage",
        "https://www.youtube.com/watch?v=DJ5u5HrbcMk"
      ],
      [
        "LevelDB • Files, logs and compaction",
        "https://github.com/google/leveldb/blob/main/doc/impl.md"
      ]
    ]
  },
  {
    "id": 84,
    "slug": "object-storage-vs-database",
    "title": "Object storage vs database",
    "note": "Object stores suit large immutable payloads. A database handles transactions and indexed metadata. Store an object reference with the application record.",
    "q": "How do you clean up a successful upload whose database transaction failed?",
    "lesson": [
      "Coordinate metadata and bytes",
      "Create a pending photo record and an upload target. After the bytes arrive, verify their size and digest and transition the record to ready. Readers return only ready objects. The database and object store do not share one atomic commit.",
      "Track unfinished uploads and sweep objects older than a grace period after checking for live references. Make finalization retryable so a lost response does not cause a valid photo to be discarded."
    ],
    "exercise": [
      "Design a consistent download",
      "A client reads metadata while another client overwrites the same logical object. Show how the first client could download bytes that disagree with the checksum it just received.",
      "A mutable object URL can now return the replacement. Return a version-bound location and digest from one metadata snapshot. Download that immutable version or use a conditional request that fails if the representation changed. Keep old data until active downloads finish."
    ],
    "resources": [
      [
        "CMU • Database storage",
        "https://www.youtube.com/watch?v=DJ5u5HrbcMk"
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
    "id": 85,
    "slug": "s3-object-storage-architecture",
    "title": "S3 object storage architecture",
    "note": "Separate bucket and key lookup from byte placement. A metadata entry points to immutable pieces distributed across failure domains.",
    "q": "At what point should a newly uploaded object become visible?",
    "lesson": [
      "Design an object write",
      "Imagine a store requiring durable copies in two independent zones before publication. The upload layer splits a file, verifies each piece and collects storage receipts. It then conditionally publishes a manifest for the key. Readers consult that manifest to locate pieces.",
      "Expose the new version only after the promised durability threshold and metadata commit succeed. During an overwrite, serve the previous complete version until the new manifest is visible."
    ],
    "exercise": [
      "Model the small-object problem",
      "One billion thumbnails average 4 KB and require 400 bytes of metadata each. Estimate total payload and metadata size. Why might metadata handling dominate latency?",
      "Payload is roughly 4 TB and metadata 400 GB in decimal units. Each tiny request still requires authentication, routing and metadata lookup. Packing objects can reduce operation counts but introduces offset tracking and more complex garbage collection."
    ],
    "resources": [
      [
        "CMU • Database storage",
        "https://www.youtube.com/watch?v=DJ5u5HrbcMk"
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
    "id": 86,
    "slug": "range-partitioning-vs-consistent-hashing-storage",
    "title": "Range partitioning vs consistent hashing for storage",
    "note": "Range partitions keep neighboring names together for listing. Hash placement distributes unrelated requests but may require merging results from many nodes.",
    "q": "What happens when every new key begins with today’s date?",
    "lesson": [
      "Choose a physical layout",
      "Prefixes such as 2026/12/18/ make ordered daily listing easy. If one server owns the newest range it receives almost every write. Hashing a suffix across 16 buckets spreads traffic but listing now merges 16 ordered results.",
      "A date-leading range partition can concentrate writes on the last range. Split active prefixes dynamically or add a bounded hash bucket and budget for the listing merge."
    ],
    "exercise": [
      "Estimate listing fan-out",
      "Daily logs are distributed across 32 hash prefixes. Return the newest 100 objects globally. How many candidate entries are sufficient if each bucket is sorted by the same immutable timestamp and ID?",
      "At most 100 from each bucket, or 3,200 entries, suffice because an item outside a bucket’s local top 100 cannot be in the global top 100. A heap merge with paged reads can fetch fewer. Preserve cursor position per bucket."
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
        "Amazon S3 • Multipart upload workflow",
        "https://docs.aws.amazon.com/AmazonS3/latest/userguide/mpuoverview.html"
      ]
    ]
  },
  {
    "id": 87,
    "slug": "partition-manager-and-map-table",
    "title": "Partition manager and map table",
    "note": "A manager tracks key ranges and owners in a versioned map. Copy data, catch up writes and publish the new mapping before retiring the old owner.",
    "q": "What does a server return to a client using an obsolete map?",
    "lesson": [
      "Move a live range",
      "Range R belongs to A at epoch 7. Copy a snapshot to B, replay changes that arrived during copying, then fence A and publish B at epoch 8. Keep the switchover point explicit so there is never an interval with two authoritative writers.",
      "Reject the stale epoch and supply a route refresh hint. The caller reloads the map and retries with the same operation ID. Forwarding is possible if loops and duplicated effects are prevented."
    ],
    "exercise": [
      "Size the handoff window",
      "A 20 GB range copies at 100 MB/s while receiving 10 MB/s of updates. Estimate the update backlog after the snapshot copy and the extra time to catch up at 50 MB/s while writes continue.",
      "The snapshot takes 200 seconds and accumulates 2 GB of changes. Net replay speed is 40 MB/s, so catch-up takes another 50 seconds. Fence writes at the final boundary and verify the last applied sequence before promoting the target."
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
        "Discord • How Discord stores trillions of messages",
        "https://discord.com/blog/how-discord-stores-trillions-of-messages"
      ],
      [
        "Raft • Consensus paper (PDF)",
        "https://raft.github.io/raft.pdf"
      ]
    ]
  },
  {
    "id": 88,
    "slug": "metadata-db-for-object-storage",
    "title": "Metadata database for object storage",
    "note": "Index objects by bucket and key for ordered listings. Store size, version and the location of the data manifest together so readers resolve a coherent version.",
    "q": "How do simultaneous overwrites choose a winner?",
    "lesson": [
      "Resolve concurrent overwrites",
      "Two writers read object revision 9 and upload different payloads. Each attempts to replace the manifest only if the revision remains 9. One creates revision 10. The other sees a mismatch and can preserve its payload as a separate version or retry after review.",
      "An atomic conditional metadata write chooses the winner. If unconditional overwrites are allowed, define an authoritative serialization order. Client wall-clock timestamps are unreliable arbiters."
    ],
    "exercise": [
      "Keep listings stable across renames",
      "A bucket listing uses a cursor after key M. A client renames key Z to A before page two. Decide whether the listing should show A and how to implement a stable export.",
      "Live keyset pagination can miss A because it now sorts before the cursor. A reproducible export needs a pinned snapshot or versioned listing index. Specify whether rename is atomic or a copy followed by deletion so clients know which transient states are possible."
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
        "Amazon S3 • Multipart upload workflow",
        "https://docs.aws.amazon.com/AmazonS3/latest/userguide/mpuoverview.html"
      ]
    ]
  },
  {
    "id": 89,
    "slug": "append-only-object-storage-stream-layer",
    "title": "Append-only stream layer",
    "note": "Group small object writes into append-only segments. Seal a segment before background replication or coding and retain offsets for direct reads.",
    "q": "How do you recover the valid end of an unsealed segment?",
    "lesson": [
      "Recover an open segment",
      "Writers append framed records with sequence, length and checksum. Periodically persist a checkpoint offset. A crash can leave a complete prefix and half a record. Sealed segments are immutable so only the open tail typically needs inspection.",
      "Scan from the last verified checkpoint to the last complete valid frame. Compare against committed metadata and replicas before repairing an incomplete tail. Never discard acknowledged data simply because a local copy is short."
    ],
    "exercise": [
      "Estimate append throughput",
      "A synchronous flush takes 4 ms. Compare one record per flush with groups of 40 records. Assume one serial writer and ignore transfer time. Name the latency tradeoff.",
      "One record per flush caps throughput near 250 records/s. Forty per flush raises the theoretical rate to 10,000 records/s. Waiting to fill a group adds delay at low load, so use a maximum wait and acknowledge only after the promised persistence point."
    ],
    "resources": [
      [
        "CMU • Logging and recovery",
        "https://www.youtube.com/watch?v=a5eLzRN8OnA"
      ],
      [
        "CMU • Database storage",
        "https://www.youtube.com/watch?v=DJ5u5HrbcMk"
      ],
      [
        "LevelDB • Files, logs and compaction",
        "https://github.com/google/leveldb/blob/main/doc/impl.md"
      ],
      [
        "Amazon S3 • Multipart upload workflow",
        "https://docs.aws.amazon.com/AmazonS3/latest/userguide/mpuoverview.html"
      ]
    ]
  },
  {
    "id": 90,
    "slug": "object-storage-durability-and-replication",
    "title": "Durability and replication",
    "note": "Place redundant copies or coded fragments across independent failure domains. Monitor time spent below the target redundancy while failures are repaired.",
    "q": "Would three disks in one rack protect against a rack outage?",
    "lesson": [
      "Separate failure domains",
      "Suppose three disks hold a copy but all use one rack’s power supply. The chance of an individual disk failure may be small while the rack remains a common point of failure. Place copies according to the outages the service promises to survive.",
      "No. Put copies on separate racks or zones, track under-replicated pieces and rebuild onto independent capacity. Test that the metadata and routing services survive the same outage."
    ],
    "exercise": [
      "Compare three copies with erasure coding",
      "A dataset holds 600 TB. Compare triple replication to a scheme storing six data and three parity fragments per stripe. What extra recovery cost can the space-efficient choice impose?",
      "Triple replication uses 1,800 TB. The coded layout uses 900 TB before overhead. Restoring a missing fragment may require reading several surviving fragments and computing a replacement. Plan repair bandwidth and check that fragment placement survives the intended failures."
    ],
    "resources": [
      [
        "MIT 6.824 • Introduction to distributed systems",
        "https://www.youtube.com/watch?v=cQP8WApzIQQ"
      ],
      [
        "Amazon • Dynamo paper (PDF)",
        "https://www.allthingsdistributed.com/files/amazon-dynamo-sosp2007.pdf"
      ],
      [
        "Amazon S3 • Object lifecycle",
        "https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lifecycle-mgmt.html"
      ]
    ]
  },
  {
    "id": 91,
    "slug": "end-to-end-checksums",
    "title": "End-to-end checksums",
    "note": "Compute a digest before transfer and verify it after storage and retrieval. Periodic scrubbing catches damage to rarely read blocks.",
    "q": "Which trusted copy can repair a checksum mismatch?",
    "lesson": [
      "Locate silent corruption",
      "Compute a digest before upload and keep it in protected metadata. Months later a scrubber finds a different digest for replica A. Re-reading from that disk can reproduce the same bad bytes. Verify replica B against the original digest before repairing A.",
      "Use a replica or reconstructed fragment set that matches the independently stored digest. If no copy matches, flag the object for recovery. A checksum detects damage but contains too little information to recreate the missing bytes."
    ],
    "exercise": [
      "Compute a scrub schedule",
      "A store contains 90 TB and must verify every byte every 30 days. Estimate the average read rate. If background work is allowed only eight hours daily, what throughput is required during those hours?",
      "Read 3 TB per day, about 34.7 MB/s continuously in decimal units. Restricting reads to one third of the day requires about 104.2 MB/s. Add capacity for retries, checksum computation and repairs. Track the oldest unscreened object."
    ],
    "resources": [
      [
        "Checksums and error detection",
        "https://www.youtube.com/watch?v=CxjrrWt9CLU"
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
  }
]);
