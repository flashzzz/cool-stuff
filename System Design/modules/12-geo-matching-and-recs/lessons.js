registerModule(11, [
  {
    "id": 142,
    "slug": "nearby-geospatial-search-system-design",
    "title": "Nearby geospatial search",
    "note": "Cover a search radius with spatial cells, fetch candidate points and filter by actual distance. Expand the cover until enough results are found or the radius limit is reached.",
    "q": "Why can the nearest shop live in a neighboring cell?",
    "lesson": [
      "Search beyond cell borders",
      "A shopper stands five meters from a cell edge. The closest store in that cell is 800 meters away while a store across the edge is 20 meters away. Cover the search circle with every intersecting cell and calculate exact distances for returned candidates.",
      "Cell membership is a coarse spatial grouping. Nearby points can fall on opposite sides of any boundary. For nearest-k search, expand until unexplored cells cannot contain a closer eligible result."
    ],
    "exercise": [
      "Avoid a false nearest result",
      "The closest candidate found is 600 m away. Every point outside the searched region is at least 450 m away. Can the search stop? What condition proves a nearest-three result?",
      "Continue because an unsearched point could be closer. For three results, first find three eligible candidates. Stop once a valid lower bound on distance to all remaining regions exceeds the third candidate’s distance, accounting for any tie policy."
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
        "Uber H3 • Spatial indexing",
        "https://h3geo.org/docs/"
      ],
      [
        "Redis • GEOSEARCH",
        "https://redis.io/docs/latest/commands/geosearch/"
      ]
    ]
  },
  {
    "id": 143,
    "slug": "geohash-prefix-spatial-index",
    "title": "Geohash prefix spatial index",
    "note": "Geohash encodes successive spatial subdivisions as a prefix. Longer prefixes narrow the area but an adjacent point may have a different prefix.",
    "q": "Which neighboring cells must a boundary query inspect?",
    "lesson": [
      "Use a geohash as a candidate key",
      "A prefix identifies a rectangular area. Adding characters subdivides it. A point near the northeast corner can have close neighbors in the north, east and northeast cells. At high latitudes the physical width of a longitude interval also shrinks.",
      "Include every cell intersecting the search area. A center cell plus eight neighbors works only when their combined area covers the radius. For larger radii, walk additional rings or use a coarser cover."
    ],
    "exercise": [
      "Handle the international date line",
      "A point at longitude 179.99° and another at −179.99° lie near the equator. Compute their short longitudinal separation. Explain why an ordinary minimum-to-maximum box is misleading.",
      "They are 0.02° apart across the wrap, about 2.2 km at the equator. A naive interval spans 359.98°. Split a crossing query into two longitude intervals, merge results and compute final spherical distances."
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
        "Uber H3 • Spatial indexing",
        "https://h3geo.org/docs/"
      ],
      [
        "Redis • GEOSEARCH",
        "https://redis.io/docs/latest/commands/geosearch/"
      ]
    ]
  },
  {
    "id": 144,
    "slug": "geospatial-grid-systems-h3-s2-geohash",
    "title": "Grid systems: H3, S2, geohash",
    "note": "H3 uses mostly hexagonal cells, S2 projects hierarchical cells onto a sphere and geohash uses latitude-longitude rectangles. Choose resolution from density and query radius.",
    "q": "Would the same resolution work in a city center and a rural area?",
    "lesson": [
      "Balance cell count and candidate count",
      "At 1,000 drivers per square kilometer, a one-square-kilometer cell may return 1,000 candidates. A cell one tenth that area returns about 100 at uniform density but requires more cell lookups for the same radius. Measure both query overhead and exact distance checks.",
      "Dense cities often need finer cells to limit candidates. Rural areas may benefit from larger cells to reduce empty lookups. Adaptive resolution requires consistent coverage when neighboring regions use different levels."
    ],
    "exercise": [
      "Choose a cell resolution experimentally",
      "A coarse covering reads 12 cells and examines 8,000 points. A finer covering reads 90 cells and examines 1,100 points. A cell costs 0.2 ms and an exact check costs 0.005 ms. Compare serial costs.",
      "Coarse costs 2.4 + 40 = 42.4 ms. Fine costs 18 + 5.5 = 23.5 ms. Batch access and parallelism can change the result. Repeat on dense and sparse samples before adopting a global resolution."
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
        "Uber H3 • Spatial indexing",
        "https://h3geo.org/docs/"
      ]
    ]
  },
  {
    "id": 145,
    "slug": "redis-geo-spatial-hot-path",
    "title": "Redis GEO hot path",
    "note": "Maintain recent positions in a geographic index and query nearby candidates in memory. Store last-seen times separately and exclude stale locations.",
    "q": "Can a disconnected driver remain in the result set?",
    "lesson": [
      "Remove stale locations",
      "A driver’s last position arrived at 10:00:00. At 10:01:00 a nearby search still finds it because the geographic index stores coordinates independently of availability. Store a timestamp and monotonically increasing update sequence with each driver state.",
      "Yes. Filter positions older than a chosen freshness window, clean up inactive members and recheck availability when assigning. Reject outdated position packets that would otherwise move the driver backwards."
    ],
    "exercise": [
      "Protect against delayed GPS packets",
      "Driver D sends position A at sequence 77 and B at 78. The index receives B first. Later an old connection restarts at sequence 1. Specify how to order these messages.",
      "Accept position 78 and reject 77. Use a server-issued session epoch plus per-session sequence so reconnects can start a new sequence without allowing an obsolete connection to overwrite the current position. Expire availability independently."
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
        "Uber H3 • Spatial indexing",
        "https://h3geo.org/docs/"
      ],
      [
        "Redis • GEOSEARCH",
        "https://redis.io/docs/latest/commands/geosearch/"
      ]
    ]
  },
  {
    "id": 146,
    "slug": "geofencing-point-in-polygon",
    "title": "Geofencing: point in polygon",
    "note": "Use bounding boxes to discard distant polygons before testing exact membership. Define how holes, shared edges and GPS jitter affect entry events.",
    "q": "How do you prevent repeated notifications near a boundary?",
    "lesson": [
      "Suppress boundary jitter",
      "A location fix alternates a few meters inside and outside a delivery zone. Exact geometry produces repeated enter and exit events. Keep a state per device and zone. Require several consistent samples or a minimum dwell time before announcing a change.",
      "Use hysteresis, for example require movement clearly inside before entering and clearly outside before exiting. Incorporate location uncertainty. Longer dwell times reduce noise but delay genuine notifications."
    ],
    "exercise": [
      "Test a polygon with a hole",
      "A delivery area includes a city boundary but excludes a lake. A customer is inside the outer ring and also inside the lake ring. Another is exactly on the shoreline. Define the expected results.",
      "Exclude the point inside the hole. Boundary membership requires a documented rule. Strict containment and boundary-inclusive coverage differ on ring edges. Use the same predicate in eligibility, pricing and customer-facing maps."
    ],
    "resources": [
      [
        "Uber Engineering • Hierarchical hexagons in depth",
        "https://www.youtube.com/watch?v=UILoSqvIM2w"
      ],
      [
        "Uber H3 • Spatial indexing",
        "https://h3geo.org/docs/"
      ],
      [
        "PostGIS • Point and polygon containment",
        "https://postgis.net/docs/ST_Contains.html"
      ]
    ]
  },
  {
    "id": 147,
    "slug": "ray-casting-point-in-polygon",
    "title": "Ray casting point in polygon",
    "note": "Cast a ray from the point and count polygon edge crossings. An odd count indicates the interior of a simple polygon. Treat vertices consistently and check boundary points separately.",
    "q": "What happens if the ray passes exactly through a vertex?",
    "lesson": [
      "Count polygon intersections",
      "For a horizontal ray to the right, consider edges whose endpoints lie on opposite sides of the query height. Use a strict greater-than comparison on both endpoints and test whether the interpolated crossing lies to the right. Handle points on an edge before parity testing.",
      "A half-open endpoint rule counts a true crossing once and a tangent zero or twice. Counting both incident edges indiscriminately can flip the result. Horizontal edges need a separate boundary check."
    ],
    "exercise": [
      "Work a parity example",
      "A ray from a point intersects a concave polygon to its right at x = 3, 7 and 9. Compare a query at x = 2 with one at x = 5 on the same horizontal line. Assume no boundary touches.",
      "At x = 2 all three crossings are ahead, giving odd parity and an interior point. At x = 5 only two remain, giving exterior parity. Explicitly test points on edges before applying the count."
    ],
    "resources": [
      [
        "Uber Engineering • Hierarchical hexagons in depth",
        "https://www.youtube.com/watch?v=UILoSqvIM2w"
      ],
      [
        "Uber H3 • Spatial indexing",
        "https://h3geo.org/docs/"
      ],
      [
        "PostGIS • Point and polygon containment",
        "https://postgis.net/docs/ST_Contains.html"
      ]
    ]
  },
  {
    "id": 148,
    "slug": "seen-filtering-bloom-vs-exact-sets",
    "title": "Seen filtering: Bloom vs exact sets",
    "note": "An exact set records every seen ID. A Bloom filter uses less memory but can mistakenly suppress unseen items. Confirm positives when omissions are costly.",
    "q": "Which is worse for this feed, a repeated item or a missed one?",
    "lesson": [
      "Quantify false exclusions",
      "A feed tests 10,000 genuinely unseen candidates against a filter with a 1% false-positive rate. Expect about 100 unseen candidates to be suppressed. That may be acceptable for abundant entertainment content but problematic for mandatory announcements.",
      "For plentiful recommendations a few omissions may be cheaper than obvious repeats. For required notices or scarce matches, verify positives against an exact set. Measure lost coverage as well as duplicate rate."
    ],
    "exercise": [
      "Quantify stacked filter errors",
      "A recommendation service checks seven independent daily Bloom filters, each with a 1% false-positive rate. What is the chance a new item appears present in at least one? How would you target 1% total?",
      "The chance is 1 − 0.99⁷ ≈ 6.79%. For a combined 1% target each independent filter needs roughly 0.1435% or better. A union bound of 1% divided by seven is conservative even without independence."
    ],
    "resources": [
      [
        "Mining data streams • Bloom filters",
        "https://www.youtube.com/watch?v=31HK0qLVqVo"
      ],
      [
        "Redis • Bloom filters",
        "https://redis.io/docs/latest/develop/data-types/probabilistic/bloom-filter/"
      ],
      [
        "Redis • Probabilistic data structures",
        "https://redis.io/docs/latest/develop/data-types/probabilistic/"
      ]
    ]
  },
  {
    "id": 149,
    "slug": "matching-and-recommendation-algorithms",
    "title": "Matching and recommendation algorithms",
    "note": "Generate a small candidate pool, remove ineligible pairs and rank by predicted utility. Two-sided matching must also account for capacity and competing assignments.",
    "q": "How would maximizing immediate matches affect future waiting times?",
    "lesson": [
      "Compare greedy and joint assignment",
      "Driver A can reach rider 1 in two minutes and rider 2 in three. Driver B needs four minutes for rider 1 and 20 for rider 2. Greedy assignment gives A to rider 1 and costs 22 minutes total. Swapping assignments costs only seven.",
      "Immediate local choices can consume the only good option for another rider. A short batching window allows comparison across pairs, at the price of extra waiting. Add wait-time or fairness constraints when optimizing."
    ],
    "exercise": [
      "Include fairness in matching",
      "A matching system always minimizes total driving minutes. One remote passenger repeatedly loses to closer requests. Propose an objective or constraint that prevents indefinite waiting and one metric to monitor.",
      "Increase the penalty for leaving a request unmatched as its wait grows, or reserve a feasible assignment after a threshold. Track upper-tail waiting time and cancellation by location alongside average pickup time. Check how much efficiency the constraint costs."
    ],
    "resources": [
      [
        "Keras Recommenders • Ranking and retrieval",
        "https://www.youtube.com/watch?v=uV3gymO9K98"
      ],
      [
        "Uber • Spatial indexing for local marketplaces",
        "https://www.youtube.com/watch?v=wDuKeUkNLkQ"
      ],
      [
        "Google • Recommendation systems and retrieval",
        "https://developers.google.com/machine-learning/recommendation/overview/types"
      ],
      [
        "Google • Rules of machine learning",
        "https://developers.google.com/machine-learning/guides/rules-of-ml"
      ]
    ]
  }
]);
