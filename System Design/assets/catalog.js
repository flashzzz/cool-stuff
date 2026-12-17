const mods=[
  {
    "num": "01",
    "name": "Foundations",
    "items": [
      {
        "slug": "requirements-clarification",
        "id": 0,
        "title": "Requirements clarification"
      },
      {
        "slug": "logical-system-design",
        "id": 1,
        "title": "Logical system design"
      },
      {
        "slug": "non-functional-requirements",
        "id": 2,
        "title": "Non-functional requirements"
      },
      {
        "slug": "system-design-tradeoffs",
        "id": 3,
        "title": "System design tradeoffs"
      },
      {
        "slug": "availability-durability-consistency-cost",
        "id": 4,
        "title": "Availability, durability, consistency, cost"
      },
      {
        "slug": "back-of-the-envelope-capacity-planning",
        "id": 5,
        "title": "Back-of-the-envelope capacity planning"
      },
      {
        "slug": "concurrency-vs-parallelism",
        "id": 6,
        "title": "How a server handles many requests"
      },
      {
        "slug": "horizontal-vs-vertical-scaling",
        "id": 7,
        "title": "Horizontal vs vertical scaling"
      },
      {
        "slug": "monolith-vs-microservices",
        "id": 8,
        "title": "Monolith vs microservices"
      },
      {
        "slug": "repository-pattern",
        "id": 9,
        "title": "Repository pattern"
      },
      {
        "slug": "extensible-data-modeling",
        "id": 10,
        "title": "Extensible data modeling"
      },
      {
        "slug": "cost-aware-architecture",
        "id": 11,
        "title": "Cost-aware architecture"
      },
      {
        "slug": "when-not-to-add-infrastructure",
        "id": 12,
        "title": "When not to add infrastructure"
      }
    ],
    "folder": "01-foundations"
  },
  {
    "num": "02",
    "name": "APIs, services and protocols",
    "items": [
      {
        "slug": "api-design-contracts",
        "id": 13,
        "title": "API design contracts"
      },
      {
        "slug": "service-to-service-communication",
        "id": 14,
        "title": "Service-to-service communication"
      },
      {
        "slug": "http-rest-grpc",
        "id": 15,
        "title": "HTTP, REST, and gRPC"
      },
      {
        "slug": "tcp-vs-udp",
        "id": 16,
        "title": "TCP vs UDP"
      },
      {
        "slug": "api-gateway-vs-load-balancer",
        "id": 17,
        "title": "API gateway vs load balancer"
      },
      {
        "slug": "load-balancers",
        "id": 18,
        "title": "Load balancers"
      },
      {
        "slug": "consistent-hashing-load-balancing",
        "id": 19,
        "title": "Consistent-hashing load balancing"
      },
      {
        "slug": "event-contracts",
        "id": 20,
        "title": "Event contracts"
      },
      {
        "slug": "retries-timeouts-idempotency",
        "id": 21,
        "title": "Retries, timeouts, and idempotency"
      },
      {
        "slug": "batching",
        "id": 22,
        "title": "Batching"
      },
      {
        "slug": "backpressure",
        "id": 23,
        "title": "Backpressure"
      },
      {
        "slug": "tail-latency",
        "id": 24,
        "title": "Tail latency"
      },
      {
        "slug": "load-shedding",
        "id": 25,
        "title": "Load shedding"
      }
    ],
    "folder": "02-apis-services-and-protocols"
  },
  {
    "num": "03",
    "name": "Data modeling and SQL",
    "items": [
      {
        "slug": "relational-database-design",
        "id": 26,
        "title": "Relational database design"
      },
      {
        "slug": "sql-backed-key-value-store",
        "id": 27,
        "title": "Design: a key-value store on SQL"
      },
      {
        "slug": "database-indexing",
        "id": 28,
        "title": "Database indexing"
      },
      {
        "slug": "b-tree",
        "id": 29,
        "title": "B-tree"
      },
      {
        "slug": "query-planning",
        "id": 30,
        "title": "Query planning"
      },
      {
        "slug": "database-locking-and-isolation",
        "id": 31,
        "title": "Database locking and isolation"
      },
      {
        "slug": "mvcc",
        "id": 32,
        "title": "MVCC"
      },
      {
        "slug": "database-wal-and-recovery",
        "id": 33,
        "title": "Database WAL and recovery"
      },
      {
        "slug": "database-ticket-servers",
        "id": 34,
        "title": "Database ticket servers"
      },
      {
        "slug": "relational-database-scaling",
        "id": 35,
        "title": "Relational database scaling"
      },
      {
        "slug": "online-indexing",
        "id": 36,
        "title": "Online indexing"
      },
      {
        "slug": "schema-evolution",
        "id": 37,
        "title": "Schema evolution"
      },
      {
        "slug": "soft-delete",
        "id": 38,
        "title": "Soft delete"
      }
    ],
    "folder": "03-data-modeling-and-sql"
  },
  {
    "num": "04",
    "name": "NoSQL, partitioning and IDs",
    "items": [
      {
        "slug": "nosql-decision-boundaries",
        "id": 39,
        "title": "NoSQL decision boundaries"
      },
      {
        "slug": "document-vs-key-value-stores",
        "id": 40,
        "title": "Document vs key-value stores"
      },
      {
        "slug": "columnar-vs-wide-column-stores",
        "id": 41,
        "title": "Columnar vs wide-column stores"
      },
      {
        "slug": "graph-database-decision-boundary",
        "id": 42,
        "title": "Graph database decision boundary"
      },
      {
        "slug": "sharding-and-partitioning",
        "id": 43,
        "title": "Sharding and partitioning"
      },
      {
        "slug": "hot-partitions",
        "id": 44,
        "title": "Hot partitions"
      },
      {
        "slug": "consistent-hashing",
        "id": 45,
        "title": "Consistent hashing"
      },
      {
        "slug": "distributed-id-generation",
        "id": 46,
        "title": "Distributed ID generation"
      },
      {
        "slug": "uuid-objectid-and-snowflake",
        "id": 47,
        "title": "UUID, ObjectId, and Snowflake"
      },
      {
        "slug": "snowflake-id-design",
        "id": 48,
        "title": "Snowflake ID design"
      },
      {
        "slug": "clock-skew-and-id-ordering",
        "id": 49,
        "title": "Clock skew and ID ordering"
      },
      {
        "slug": "keyset-pagination",
        "id": 50,
        "title": "Keyset pagination"
      },
      {
        "slug": "bloom-filters",
        "id": 51,
        "title": "Bloom filters"
      },
      {
        "slug": "hot-cold-storage-archival",
        "id": 52,
        "title": "Hot and cold storage, archival"
      }
    ],
    "folder": "04-nosql-partitioning-and-ids"
  },
  {
    "num": "05",
    "name": "Caching and fast reads",
    "items": [
      {
        "slug": "caching-layers",
        "id": 53,
        "title": "Caching layers"
      },
      {
        "slug": "distributed-cache-design",
        "id": 54,
        "title": "Distributed cache design"
      },
      {
        "slug": "cache-eviction-policies",
        "id": 55,
        "title": "Cache eviction policies"
      },
      {
        "slug": "ttl-expiration-and-cache-reapers",
        "id": 56,
        "title": "TTL expiration and cache reapers"
      },
      {
        "slug": "cache-concurrency-control",
        "id": 57,
        "title": "Cache concurrency control"
      },
      {
        "slug": "cache-availability-and-database-fallback",
        "id": 58,
        "title": "Cache availability and database fallback"
      }
    ],
    "folder": "05-caching-and-fast-reads"
  },
  {
    "num": "06",
    "name": "Distributed coordination",
    "items": [
      {
        "slug": "distributed-systems-foundations",
        "id": 59,
        "title": "Distributed systems foundations"
      },
      {
        "slug": "consistency-models",
        "id": 60,
        "title": "Consistency models"
      },
      {
        "slug": "replication",
        "id": 61,
        "title": "Replication"
      },
      {
        "slug": "cap-and-pacelc",
        "id": 62,
        "title": "CAP and PACELC"
      },
      {
        "slug": "clocks-and-ordering",
        "id": 63,
        "title": "Clocks and ordering"
      },
      {
        "slug": "consensus",
        "id": 64,
        "title": "Consensus"
      },
      {
        "slug": "leader-election",
        "id": 65,
        "title": "Leader election"
      },
      {
        "slug": "distributed-locks-and-leases",
        "id": 66,
        "title": "Distributed locks and leases"
      },
      {
        "slug": "redis-redlock-and-fencing-tokens",
        "id": 67,
        "title": "Redis Redlock and fencing tokens"
      },
      {
        "slug": "circuit-breakers-and-timeouts",
        "id": 68,
        "title": "Circuit breakers and timeouts"
      },
      {
        "slug": "gossip-protocol",
        "id": 69,
        "title": "Gossip protocol"
      },
      {
        "slug": "metadata-service-and-node-discovery",
        "id": 70,
        "title": "Metadata service and node discovery"
      },
      {
        "slug": "distributed-hash-tables",
        "id": 71,
        "title": "Distributed hash tables"
      }
    ],
    "folder": "06-distributed-coordination"
  },
  {
    "num": "07",
    "name": "Storage engines",
    "items": [
      {
        "slug": "storage-engine-design-constraints",
        "id": 72,
        "title": "Storage engine design constraints"
      },
      {
        "slug": "storage-engine-tradeoffs",
        "id": 73,
        "title": "Storage engine tradeoffs"
      },
      {
        "slug": "file-backed-dictionary-storage-engine",
        "id": 74,
        "title": "A file-backed dictionary"
      },
      {
        "slug": "custom-binary-file-format",
        "id": 75,
        "title": "Custom binary file format"
      },
      {
        "slug": "byte-range-indexed-object-storage",
        "id": 76,
        "title": "Byte-range indexed object storage"
      },
      {
        "slug": "immutable-versioned-data-files",
        "id": 77,
        "title": "Immutable versioned data files"
      },
      {
        "slug": "log-structured-storage",
        "id": 78,
        "title": "Log-structured storage"
      },
      {
        "slug": "bitcask-storage-engine",
        "id": 79,
        "title": "Bitcask storage engine"
      },
      {
        "slug": "lsm-tree-storage-engine",
        "id": 80,
        "title": "LSM-tree storage engine"
      },
      {
        "slug": "memtable-wal-and-sstable",
        "id": 81,
        "title": "Memtable, WAL, and SSTable"
      },
      {
        "slug": "lsm-read-path-bloom-and-sparse-index",
        "id": 82,
        "title": "LSM read path: Bloom filters and sparse index"
      },
      {
        "slug": "compaction-and-amplification",
        "id": 83,
        "title": "Compaction and amplification"
      },
      {
        "slug": "object-storage-vs-database",
        "id": 84,
        "title": "Object storage vs database"
      },
      {
        "slug": "s3-object-storage-architecture",
        "id": 85,
        "title": "S3 object storage architecture"
      },
      {
        "slug": "range-partitioning-vs-consistent-hashing-storage",
        "id": 86,
        "title": "Range partitioning vs consistent hashing for storage"
      },
      {
        "slug": "partition-manager-and-map-table",
        "id": 87,
        "title": "Partition manager and map table"
      },
      {
        "slug": "metadata-db-for-object-storage",
        "id": 88,
        "title": "Metadata database for object storage"
      },
      {
        "slug": "append-only-object-storage-stream-layer",
        "id": 89,
        "title": "Append-only stream layer"
      },
      {
        "slug": "object-storage-durability-and-replication",
        "id": 90,
        "title": "Durability and replication"
      },
      {
        "slug": "end-to-end-checksums",
        "id": 91,
        "title": "End-to-end checksums"
      }
    ],
    "folder": "07-storage-engines"
  },
  {
    "num": "08",
    "name": "Async work and streams",
    "items": [
      {
        "slug": "delegation-and-async-work",
        "id": 92,
        "title": "Delegation and async work"
      },
      {
        "slug": "task-queue-vs-event-stream",
        "id": 93,
        "title": "Task queue vs event stream"
      },
      {
        "slug": "event-bus-for-product-events",
        "id": 94,
        "title": "Event bus for product events"
      },
      {
        "slug": "queue-lag",
        "id": 95,
        "title": "Queue lag"
      },
      {
        "slug": "distributed-task-scheduler",
        "id": 96,
        "title": "Distributed task scheduler"
      },
      {
        "slug": "postgres-skip-locked-work-queue",
        "id": 97,
        "title": "Postgres SKIP LOCKED work queue"
      },
      {
        "slug": "dag-workflow-orchestration",
        "id": 98,
        "title": "DAG workflow orchestration"
      },
      {
        "slug": "rule-engine-trigger-framework",
        "id": 99,
        "title": "Rule engine and trigger framework"
      },
      {
        "slug": "fanout-patterns",
        "id": 100,
        "title": "Fanout patterns"
      },
      {
        "slug": "flash-sale-inventory-locking",
        "id": 101,
        "title": "Flash sale inventory locking"
      }
    ],
    "folder": "08-async-work-and-streams"
  },
  {
    "num": "09",
    "name": "Search and retrieval",
    "items": [
      {
        "slug": "information-retrieval-system-design",
        "id": 102,
        "title": "Information retrieval system design"
      },
      {
        "slug": "inverted-index-and-posting-lists",
        "id": 103,
        "title": "Inverted index and posting lists"
      },
      {
        "slug": "boolean-tiered-search",
        "id": 104,
        "title": "Boolean and tiered search"
      },
      {
        "slug": "tf-idf-relevance-scoring",
        "id": 105,
        "title": "TF-IDF relevance scoring"
      },
      {
        "slug": "bm25-production-ranking",
        "id": 106,
        "title": "BM25 production ranking"
      },
      {
        "slug": "stop-words-and-champion-lists",
        "id": 107,
        "title": "Stop words and champion lists"
      },
      {
        "slug": "query-understanding-pipeline",
        "id": 108,
        "title": "Query understanding pipeline"
      },
      {
        "slug": "search-feedback-and-relevance-signals",
        "id": 109,
        "title": "Search feedback and relevance signals"
      },
      {
        "slug": "search-evaluation-metrics",
        "id": 110,
        "title": "Search evaluation metrics"
      },
      {
        "slug": "search-index-synchronization",
        "id": 111,
        "title": "Search index synchronization"
      },
      {
        "slug": "search-index-sharding",
        "id": 112,
        "title": "Search index sharding"
      },
      {
        "slug": "crawler-and-indexing-pipeline",
        "id": 113,
        "title": "Crawler and indexing pipeline"
      },
      {
        "slug": "vector-search-and-hybrid-retrieval",
        "id": 114,
        "title": "Vector search and hybrid retrieval"
      },
      {
        "slug": "autocomplete-system-design",
        "id": 115,
        "title": "Design: autocomplete"
      },
      {
        "slug": "did-you-mean-and-spell-correction",
        "id": 116,
        "title": "Design: did-you-mean and spell correction"
      },
      {
        "slug": "related-searches",
        "id": 117,
        "title": "Design: related searches"
      },
      {
        "slug": "recent-searches-system-design",
        "id": 118,
        "title": "Design: recent searches"
      }
    ],
    "folder": "09-search-and-retrieval"
  },
  {
    "num": "10",
    "name": "Analytics and sketches",
    "items": [
      {
        "slug": "counting-at-scale",
        "id": 119,
        "title": "Counting at scale"
      },
      {
        "slug": "view-counting-at-scale",
        "id": 120,
        "title": "View counting at scale"
      },
      {
        "slug": "impression-counting-system-design",
        "id": 121,
        "title": "Impression counting"
      },
      {
        "slug": "hyperloglog-cardinality-estimation",
        "id": 122,
        "title": "HyperLogLog cardinality estimation"
      },
      {
        "slug": "mergeable-sketches-for-analytics",
        "id": 123,
        "title": "Mergeable sketches for analytics"
      },
      {
        "slug": "bucketed-time-window-aggregation",
        "id": 124,
        "title": "Bucketed time-window aggregation"
      },
      {
        "slug": "raw-events-vs-derived-analytics",
        "id": 125,
        "title": "Raw events vs derived analytics"
      },
      {
        "slug": "count-min-sketch",
        "id": 126,
        "title": "Count-min sketch"
      },
      {
        "slug": "top-k-heavy-hitters",
        "id": 127,
        "title": "Top-k heavy hitters"
      },
      {
        "slug": "reservoir-sampling",
        "id": 128,
        "title": "Reservoir sampling"
      },
      {
        "slug": "tdigest-quantile-sketch",
        "id": 129,
        "title": "t-digest quantile sketch"
      },
      {
        "slug": "streaming-percentile-analytics",
        "id": 130,
        "title": "Streaming percentile analytics"
      },
      {
        "slug": "live-reactions-high-throughput-design",
        "id": 131,
        "title": "Design: live reactions at high throughput"
      }
    ],
    "folder": "10-analytics-and-sketches"
  },
  {
    "num": "11",
    "name": "Realtime, social and feeds",
    "items": [
      {
        "slug": "realtime-database-and-websocket-scaling",
        "id": 132,
        "title": "Realtime database and WebSocket scaling"
      },
      {
        "slug": "websockets-vs-sse-vs-long-polling",
        "id": 133,
        "title": "WebSockets vs SSE vs long polling"
      },
      {
        "slug": "social-network-database-modeling",
        "id": 134,
        "title": "Social network database modeling"
      },
      {
        "slug": "social-graph-follows-and-flockdb",
        "id": 135,
        "title": "Social graph: follows and FlockDB"
      },
      {
        "slug": "feed-generation-push-pull-hybrid",
        "id": 136,
        "title": "Feed generation: push, pull, hybrid"
      },
      {
        "slug": "newly-unread-indicator",
        "id": 137,
        "title": "Design: a newly-unread indicator"
      },
      {
        "slug": "hashtag-extraction-and-tag-store",
        "id": 138,
        "title": "Hashtag extraction and tag store"
      },
      {
        "slug": "reaction-modeling",
        "id": 139,
        "title": "Reaction modeling"
      },
      {
        "slug": "photo-tagging-coordinate-model",
        "id": 140,
        "title": "Design: photo tagging coordinates"
      },
      {
        "slug": "live-commentary-system-design",
        "id": 141,
        "title": "Design: live commentary"
      }
    ],
    "folder": "11-realtime-social-and-feeds"
  },
  {
    "num": "12",
    "name": "Geo, matching and recs",
    "items": [
      {
        "slug": "nearby-geospatial-search-system-design",
        "id": 142,
        "title": "Nearby geospatial search"
      },
      {
        "slug": "geohash-prefix-spatial-index",
        "id": 143,
        "title": "Geohash prefix spatial index"
      },
      {
        "slug": "geospatial-grid-systems-h3-s2-geohash",
        "id": 144,
        "title": "Grid systems: H3, S2, geohash"
      },
      {
        "slug": "redis-geo-spatial-hot-path",
        "id": 145,
        "title": "Redis GEO hot path"
      },
      {
        "slug": "geofencing-point-in-polygon",
        "id": 146,
        "title": "Geofencing: point in polygon"
      },
      {
        "slug": "ray-casting-point-in-polygon",
        "id": 147,
        "title": "Ray casting point in polygon"
      },
      {
        "slug": "seen-filtering-bloom-vs-exact-sets",
        "id": 148,
        "title": "Seen filtering: Bloom vs exact sets"
      },
      {
        "slug": "matching-and-recommendation-algorithms",
        "id": 149,
        "title": "Matching and recommendation algorithms"
      }
    ],
    "folder": "12-geo-matching-and-recs"
  },
  {
    "num": "13",
    "name": "Media, files and CDN",
    "items": [
      {
        "slug": "direct-to-object-storage-upload",
        "id": 150,
        "title": "Direct-to-object-storage upload"
      },
      {
        "slug": "image-cdn-and-resizing",
        "id": 151,
        "title": "Image CDN and resizing"
      },
      {
        "slug": "gravatar-style-avatar-service",
        "id": 152,
        "title": "An avatar service"
      },
      {
        "slug": "video-upload-signed-url-multipart",
        "id": 153,
        "title": "Video upload: signed URLs and multipart"
      },
      {
        "slug": "video-transcoding-pipeline",
        "id": 154,
        "title": "Video transcoding pipeline"
      },
      {
        "slug": "adaptive-bitrate-and-cdn-decider",
        "id": 155,
        "title": "Adaptive bitrate and the CDN decider"
      },
      {
        "slug": "signed-urls-drm-and-video-security",
        "id": 156,
        "title": "Signed URLs, DRM, and video security"
      },
      {
        "slug": "live-streaming-webrtc-and-latency",
        "id": 157,
        "title": "Live streaming, WebRTC, and latency"
      },
      {
        "slug": "remote-file-sync-design",
        "id": 158,
        "title": "Remote file sync design"
      },
      {
        "slug": "fixed-block-chunking-and-content-addressing",
        "id": 159,
        "title": "Fixed-block chunking and content addressing"
      },
      {
        "slug": "blocklist-versioned-file-metadata",
        "id": 160,
        "title": "Blocklist versioned file metadata"
      }
    ],
    "folder": "13-media-files-and-cdn"
  },
  {
    "num": "14",
    "name": "Reliability and operations",
    "items": [
      {
        "slug": "observability-for-distributed-systems",
        "id": 161,
        "title": "Observability for distributed systems"
      },
      {
        "slug": "slos-and-error-budgets",
        "id": 162,
        "title": "SLOs and error budgets"
      },
      {
        "slug": "incident-response",
        "id": 163,
        "title": "Incident response"
      },
      {
        "slug": "deployment-and-migration-safety",
        "id": 164,
        "title": "Deployment and migration safety"
      },
      {
        "slug": "database-migration-safety",
        "id": 165,
        "title": "Database migration safety"
      },
      {
        "slug": "parallel-monolith-read-drain",
        "id": 166,
        "title": "Parallel monolith read drain"
      },
      {
        "slug": "database-backups-and-restore",
        "id": 167,
        "title": "Backups and restore"
      },
      {
        "slug": "disaster-recovery",
        "id": 168,
        "title": "Disaster recovery"
      },
      {
        "slug": "data-retention-and-deletion",
        "id": 169,
        "title": "Data retention, deletion, and privacy"
      },
      {
        "slug": "security-and-abuse-prevention",
        "id": 170,
        "title": "Security and abuse prevention"
      },
      {
        "slug": "rate-limiter-placement-and-keys",
        "id": 171,
        "title": "Rate limiter placement and keys"
      },
      {
        "slug": "sliding-window-rate-limiter",
        "id": 172,
        "title": "Sliding window rate limiter"
      },
      {
        "slug": "multi-tenant-design",
        "id": 173,
        "title": "Multi-tenant design"
      }
    ],
    "folder": "14-reliability-and-operations"
  },
  {
    "num": "15",
    "name": "Service and data designs",
    "items": [
      {
        "slug": "url-shortener-system-design",
        "id": 174,
        "title": "Design: a URL shortener, one machine"
      },
      {
        "slug": "rate-limiting-and-abuse-prevention-case-study",
        "id": 175,
        "title": "Design: rate limiting and abuse prevention"
      },
      {
        "slug": "url-shortener-at-scale",
        "id": 176,
        "title": "Design: a URL shortener at scale"
      },
      {
        "slug": "ecommerce-product-listing-system-design",
        "id": 177,
        "title": "Design: a product listing"
      },
      {
        "slug": "collaborative-editing-system-design",
        "id": 178,
        "title": "Design: a collaborative editor"
      },
      {
        "slug": "object-store-system-design",
        "id": 179,
        "title": "Design: an object store (S3)"
      },
      {
        "slug": "partitioned-log-system-design",
        "id": 180,
        "title": "Design: a Kafka-style log"
      }
    ],
    "folder": "15-service-and-data-designs"
  },
  {
    "num": "16",
    "name": "Product designs",
    "items": [
      {
        "slug": "notification-system-design",
        "id": 181,
        "title": "Design: a notification system"
      },
      {
        "slug": "ticket-booking-system-design",
        "id": 182,
        "title": "Design: a ticket booking system"
      },
      {
        "slug": "payment-system-design",
        "id": 183,
        "title": "Design: a payment system"
      },
      {
        "slug": "search-engine-system-design",
        "id": 184,
        "title": "Design: a search service"
      },
      {
        "slug": "recommendation-system-design",
        "id": 185,
        "title": "Design: a recommendation system"
      },
      {
        "slug": "chat-and-messaging-system-design",
        "id": 186,
        "title": "Design: chat and messaging"
      },
      {
        "slug": "social-feed-system-design-case-study",
        "id": 187,
        "title": "Design: a social feed"
      },
      {
        "slug": "geospatial-nearby-search-case-study",
        "id": 188,
        "title": "Design: nearby search"
      }
    ],
    "folder": "16-product-designs"
  },
  {
    "num": "17",
    "name": "Media and operations designs",
    "items": [
      {
        "slug": "ride-matching-system-design",
        "id": 189,
        "title": "Design: ride matching"
      },
      {
        "slug": "video-platform-system-design",
        "id": 190,
        "title": "Design: a video platform"
      },
      {
        "slug": "file-sync-system-design",
        "id": 191,
        "title": "Design: a file sync service"
      },
      {
        "slug": "observability-slo-case-study",
        "id": 192,
        "title": "Design: observability and SLOs"
      },
      {
        "slug": "zero-downtime-database-migration-case-study",
        "id": 193,
        "title": "Design: a database migration"
      },
      {
        "slug": "interview-design-instagram",
        "id": 194,
        "title": "Design: a photo-sharing interview"
      }
    ],
    "folder": "17-media-and-operations-designs"
  },
  {
    "num": "18",
    "name": "Engineering case studies",
    "items": [
      {
        "slug": "case-instagram-early-architecture",
        "id": 195,
        "title": "Case: Instagram's first architecture"
      },
      {
        "slug": "case-stripe-idempotency-keys",
        "id": 196,
        "title": "Case: Stripe's idempotency keys"
      },
      {
        "slug": "case-discord-message-storage",
        "id": 197,
        "title": "Case: how Discord stores trillions of messages"
      },
      {
        "slug": "case-amazon-dynamo",
        "id": 198,
        "title": "Case: Amazon Dynamo, the paper"
      },
      {
        "slug": "case-gitlab-database-incident",
        "id": 199,
        "title": "Case: GitLab’s database incident"
      }
    ],
    "folder": "18-engineering-case-studies"
  }
]