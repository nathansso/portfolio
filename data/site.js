// Single source of truth for the redesigned site.
// Inlined here so static pages can import without a server.

export const PROFILE = {
  "name": "Nathaniel Oliver",
  "role": "Data Scientist",
  "tagline": "Predictive modeling, probabilistic methods & data visualization.",
  "location": "San Diego, CA",
  "email": "nathanielsoliver@gmail.com",
  "github": "nathansso",
  "linkedin": "nathaniel-oliver-82239a265",
  "photo": "imgs/porto_pic.jpg",
  // Hero photo rotation. Add an entry per photo — `label` renders bottom-left,
  // `place` bottom-right. Falls back to `photo` above if this list is empty.
  // Optional: "fit": "contain" letterboxes instead of cropping (use for wide
  // group shots that a 4:5 crop would cut people out of), and "position" sets
  // object-position, e.g. "50% 30%" to favor the top of the frame.
  "photos": [
    {
      "src": "imgs/porto_pic.jpg",
      "alt": "Nathaniel Oliver in Porto, Portugal",
      "label": "NSO · 2025",
      "place": "Porto / PT"
    },
    {
      "src": "imgs/frontier-tower-demo.jpg",
      "alt": "Nathaniel Oliver presenting at Frontier Tower",
      "label": "Demo day",
      "place": "Frontier Tower / SF"
    },
    {
      "src": "imgs/frontier-tower-team.jpg",
      "alt": "Nathaniel Oliver with his team at Frontier Tower",
      "label": "The team",
      "place": "Frontier Tower / SF"
    },
    {
      "src": "imgs/mlh-digitalocean.jpg",
      "alt": "Nathaniel Oliver and teammates at the MLH x DigitalOcean AI Hackathon for Social Good",
      "label": "AI for Social Good",
      "place": "MLH × DigitalOcean",
      "fit": "contain"
    },
    {
      "src": "imgs/grad-photo.jpg",
      "alt": "Nathaniel Oliver at his UC San Diego graduation",
      "label": "Graduation day",
      "place": "UC San Diego",
      "fit": "contain"
    }
  ],
  "bio": "I'm a Data Science Intern at **Wurl** and an M.S. Data Science student at **UC San Diego**, working across recommender systems, agentic frameworks, reinforcement learning, and applied machine learning.\n\nAt Wurl I work on entity resolution for FAST and live TV streaming: recognizing when records from different sources describe the same content.\n\nBefore Wurl I was an AI Engineer at **Agos**, where I built an evaluation benchmark for process mining from screen recordings. Before that I was at **IDX Exchange**, building streaming ETL and an XGBoost model for California home prices that held a 7.74% median error on 200K+ listings across scheduled retrains.",
  "shortBio": "Data Science Intern at **Wurl** and M.S. Data Science student at **UC San Diego**. Working across recommender systems, agentic frameworks, reinforcement learning, and applied machine learning.",
  "currently": "Entity resolution for streaming TV at **Wurl** · MS Data Science at **UCSD**"
};


















// Categories — the visual filter vocabulary
export const CATEGORIES = {
  "research": {
    "id": "research",
    "label": "Research",
    "hue": 250,
    "count": 6
  },
  "internship": {
    "id": "internship",
    "label": "Internship",
    "hue": 145,
    "count": 6
  },
  "work": {
    "id": "work",
    "label": "Work",
    "hue": 195,
    "count": 0
  },
  "graduate": {
    "id": "graduate",
    "label": "Graduate",
    "hue": 305,
    "count": 6
  },
  "undergrad": {
    "id": "undergrad",
    "label": "Undergrad",
    "hue": 75,
    "count": 60
  },
  "personal": {
    "id": "personal",
    "label": "Personal",
    "hue": 25,
    "count": 16
  }
};


















// Experiences — Work, Research, Internship, Education entries that drive /about
export const EXPERIENCES = [
  {
    "id": "wurl",
    "category": "work",
    "title": "Data Science Intern",
    "org": "Wurl",
    "location": "Remote",
    "start": "2026-11",
    "end": null,
    "blurb": "Entity resolution for FAST and live TV streaming.",
    "bullets": [],
    "skills": [
      "Python",
      "Entity resolution",
      "Streaming TV"
    ],
    "projectIds": []
  },
  {
    "id": "agos",
    "category": "work",
    "title": "AI Engineer",
    "org": "Agos",
    "location": "San Francisco, CA",
    "start": "2026-08",
    "end": "2026-10",
    "blurb": "An evaluation benchmark for process mining from screen recordings: can a model watch work being done and recover the business process behind it, accurately and provably enough that the score means something?",
    "bullets": [
      "Built an evaluation benchmark for process mining from screen recordings: a multimodal pipeline over video, browser, and accessibility evidence that recovers a business process, scored blind under a six-way evidence-lane ablation.",
      "Engineered a multi-agent synthetic-data pipeline: blinded agents author seeded cases that separate agents execute against sandboxed mock surfaces, yielding recordings with derived, digest-chained ground truth.",
      "Built a deterministic scoring harness (no model calls, byte-identical reports) that grades a run by matching the reconstructed process against sealed ground truth, crediting only supported claims and distinguishing abstention from error."
    ],
    "skills": [
      "Python",
      "Process mining",
      "Multimodal",
      "Synthetic data",
      "Multi-agent systems",
      "Evals"
    ],
    "projectIds": []
  },
  {
    "id": "idx",
    "category": "internship",
    "title": "Senior Data Science Intern",
    "org": "IDX Exchange",
    "location": "Remote",
    "start": "2026-01",
    "end": "2026-08",
    "blurb": "Predictive modeling for real-estate pricing. \nBuilding ETL pipelines, training and evaluating gradient boosted models, and translating results into product-ready insights for a proptech team.",
    "bullets": [
      "Predictive modeling on California MLS data; XGBoost regression for single-family home valuation.",
      "ETL pipelines preparing 100K+ property records for downstream training.",
      "Cross-functional collaboration on model evaluation and visualization for a proptech product."
    ],
    "skills": [
      "Python",
      "XGBoost",
      "scikit-learn",
      "ETL",
      "pandas"
    ],
    "projectIds": [
      "ca-real-estate"
    ]
  },
  {
    "id": "econ-gray",
    "category": "research",
    "title": "Research Assistant — Cohabitation & Census",
    "org": "UCSD Department of Economics",
    "advisor": "Andre Gray, PhD '26",
    "location": "La Jolla, CA",
    "start": "2025-03",
    "end": "2025-07",
    "blurb": "Aggregated and analyzed census and immigration data (UMPS, USCIS) to investigate cohabitation trends across diverse populations in major US metros, 2007–2024.",
    "bullets": [
      "Time-series and breakpoint analysis identifying statistically significant structural changes.",
      "Regression analysis to surface the most important demographic factors.",
      "Collaborated with graduate and post-graduate researchers on reproducible analysis pipelines."
    ],
    "skills": [
      "Python",
      "R",
      "Time-series",
      "Regression",
      "Econometrics"
    ],
    "projectIds": []
  },
  {
    "id": "econ-refugee",
    "category": "research",
    "title": "Research Assistant — Refugee Camps & Local Economies",
    "org": "UCSD Department of Economics",
    "location": "La Jolla, CA",
    "start": "2024-01",
    "end": "2024-03",
    "blurb": "Investigated effects of refugee camps on local wages and crop prices in Sub-Saharan Africa, sourcing UN/UNHCR datasets and applying difference-in-differences over geospatial segments.",
    "bullets": [
      "Sourced and tidied large UN/UNHCR economic and geospatial datasets.",
      "Segmented farmers in QGIS based on proximity to refugee camps.",
      "Applied DiD analysis on historical pricing data in Stata."
    ],
    "skills": [
      "R",
      "Stata",
      "QGIS",
      "Geospatial",
      "DiD"
    ],
    "projectIds": [],
    "advisor": "Vincent Armentano, PhD '27"
  },
  {
    "id": "msdsc",
    "category": "graduate",
    "title": "M.S. Data Science",
    "org": "UC San Diego",
    "location": "La Jolla, CA",
    "start": "2026-01",
    "end": null,
    "endLabel": "Expected Jun 2027",
    "gpa": "4.0 / 4.0",
    "blurb": "Graduate coursework in data management, machine learning, and statistics. \nExploring deep learning, graph neural networks, and the use of NN on relational data. ",
    "bullets": [
      "Coursework: Data Management, Machine Learning Algorithms, Statistics",
      "GPA 4.0 · MDS Supplemental Scholarship Recipient."
    ],
    "skills": [
      "Python",
      "XGBoost",
      "scikit-learn",
      "Statistics"
    ],
    "projectIds": [
      "amazon-cross-category-rec",
      "ecommerce-intent"
    ]
  },
  {
    "id": "bsmath",
    "category": "undergrad",
    "title": "B.S. Mathematics & Economics",
    "org": "UC San Diego",
    "location": "La Jolla, CA",
    "start": "2021-09",
    "end": "2025-06",
    "blurb": "Minor in Data Science. \nCoursework spanning real analysis, probability, econometrics, and applied data science. \nProvost Honors 2021–2025.",
    "bullets": [
      "Mathematics: Real Analysis, Probability, Linear Analysis, Graph Theory.",
      "Data Science: Applied DS, EDA, Probabilistic Modeling & ML, Representation & Unsupervised Learning.",
      "Economics: Macro, Micro, Econometrics. Finance: Financial Math, Financial Analytics."
    ],
    "skills": [
      "Python",
      "R",
      "D3.js",
      "Probability",
      "Econometrics"
    ],
    "projectIds": []
  },
  {
    "id": "slbo",
    "category": "other",
    "title": "Financial Assistant / Student Lead",
    "org": "UCSD Student Life Business Office",
    "location": "La Jolla, CA",
    "start": "2023-09",
    "end": "2025-06",
    "blurb": "Promoted to Student Lead. Trained a team of 3, built curriculum for accounting/event-planning tools, and supported 450+ student organizations with invoicing and account management.",
    "bullets": [
      "Trained and managed 3 student workers; built onboarding curriculum.",
      "Prepared invoices and purchase orders; managed account balances for 450+ orgs.",
      "PaymentWorks, Concur, IBM Cognos, and other UCSD financial systems."
    ],
    "skills": [
      "Excel",
      "IBM Cognos",
      "Team Management"
    ],
    "projectIds": []
  },
  {
    "id": "aquatics",
    "category": "other",
    "title": "Aquatics Manager",
    "org": "Campbell Community Center",
    "location": "Campbell, CA",
    "start": "2019-06",
    "end": "2022-08",
    "blurb": "Managed City of Campbell Aquatics — 50+ lifeguards and the Wave Swim Team. Developed competitive swim programs, scheduling, and membership management.",
    "bullets": [
      "Trained and managed 50+ lifeguards; scheduled swim-team practices.",
      "Project-management strategies applied to programming and operations.",
      "Excel and CivicRec for scheduling and membership management."
    ],
    "skills": [
      "Project Management",
      "Team Leadership",
      "Excel"
    ],
    "projectIds": []
  }
];


















// PROJECTS_AUTO_START
export const PROJECTS = [
  {
    "id": "amazon-cross-category-rec",
    "title": "Cross-Category Recommendation on Amazon Reviews",
    "category": "graduate",
    "experienceId": "msdsc",
    "course": "CSE 258",
    "date": "2026-12",
    "image": null,
    "blurb": "Can taste in one Amazon category predict what a user likes in another when the catalogs share no items? Tests whether product-image (VLM) embeddings carry that transfer better than text, on 36.9M reviews and 2.22M items. In progress.",
    "description": "CSE 258 Assignment 2, in progress. Item-ID recommenders cannot transfer across categories whose catalogs share no items, but content embeddings can; the project asks which content carries the transfer — product images (VLM embeddings), text (titles, descriptions, reviews), or both — and for which category pairs. Prior work on Amazon (UniSRec, Recformer, BLaIR) does this with text; the open angle here is images. Built a reproducible pipeline over the Amazon Reviews 2023 0-core ratings and item metadata for five categories (Video Games, Toys and Games, Movies and TV, CDs and Vinyl, Software): 36.9M reviews on 2.22M items, with the item set defined by metadata, Prime Video streaming listings excluded because they lack usable content, and shared placeholder images flagged so they count as no image. EDA established that every ordered source-to-target pair has at least 5.8K users with five or more source reviews before their first target review (up to 47K for Toys → Video Games); that ID models are weakest exactly where content helps, with 54–76% of items under five reviews and 18–27% of 2022 reviews on newly listed items; and that real product images cover 97–99.6% of items, tail and cold items included, while text coverage is uneven. Next: a fixed temporal evaluation protocol, popularity, SASRec, and BLaIR baselines, then CLIP/SigLIP image embeddings, scored by full-ranking Recall and NDCG@K broken down by item popularity and category pair with paired bootstrap confidence intervals.",
    "skills": [
      "python",
      "recommender systems",
      "cross-domain recommendation",
      "cold start",
      "multimodal embeddings",
      "vision-language models",
      "clip",
      "text embeddings",
      "pandas",
      "parquet",
      "exploratory data analysis",
      "evaluation design",
      "uv"
    ],
    "url": null,
    "repo": "amazon_cross_category_rec",
    "lastCommit": "2026-12-05",
    "lockedFields": [
      "description",
      "url",
      "skills"
    ]
  },
  {
    "id": "offline-policy-optimization",
    "title": "Offline Policy Optimization for Chatbot Responses",
    "category": "personal",
    "experienceId": null,
    "course": null,
    "date": "2026-09",
    "image": null,
    "blurb": "Contextual-bandit policy learning when every example comes from an old policy. A value model ranks actions, behavior support and explicit safety rules gate them, and IPS, SNIPS, doubly robust, and fitted-Q estimators judge the result.",
    "description": "A reproducible contextual-bandit project for choosing actions when all training data was logged under a historical policy and counterfactual outcomes are never observed. The design is deliberately hybrid: a value model q(s, a) ranks actions, but an action must first be structurally valid, sufficiently supported by the historical behavior policy, and outside forced-escalation conditions before its predicted value can matter — the model ranks, explicit code owns authority. Evaluation addresses the failure modes that make naive offline analysis misleading. Selection bias: high observed reward can just mean the old policy chose an action only in easy states, so raw action averages are replaced by inverse propensity scoring, self-normalized IPS, and doubly robust estimates. Delayed value: a low-reward action can set up a better later one, so fitted-Q evaluation reports trajectory-level value alongside turn-level estimators. Coverage: effective sample size makes extrapolation visible when a candidate policy drifts beyond the logged policy's support. The public demo generates its own trajectories with known propensities, fixes every seed, splits by episode, and needs no credentials or network; a pytest suite covers estimator correctness, the safety envelope, determinism, and the end-to-end run. A clean-room reconstruction of methodology from an interview exercise, containing none of the original data or materials.",
    "skills": [
      "python",
      "contextual bandits",
      "offline reinforcement learning",
      "off-policy evaluation",
      "inverse propensity scoring",
      "doubly robust estimation",
      "fitted q evaluation",
      "causal inference",
      "selection bias",
      "safety constraints",
      "reproducibility",
      "pytest"
    ],
    "url": null,
    "repo": "offline-policy-optimization",
    "lastCommit": "2026-09-07",
    "lockedFields": [
      "description",
      "blurb",
      "url",
      "skills"
    ]
  },
  {
    "id": "atrium",
    "title": "Atrium",
    "category": "personal",
    "experienceId": null,
    "course": null,
    "date": "2026-08-03",
    "image": null,
    "award": {
      "placement": "1st Overall",
      "event": "Memory Meets Motion Hackathon — hosted by Devnovate at Frontier Tower, San Francisco"
    },
    "blurb": "Learn anything with a single search. Atrium researches the web, builds a cited curriculum, and stress-tests it in a simulated classroom — then rewrites the lesson around the misconception it actually produced. Won 1st Place Overall at Memory Meets Motion.",
    "description": "Built the 1st Place Overall winner of the Memory Meets Motion Hackathon (Devnovate, Frontier Tower SF): an adaptive curriculum system that turns one search into a taught, tested, and rewritten lesson. The research phase uses Firecrawl to search the web and return ranked sources, which Atrium then evaluates — binding every claim to a citation, ordering concepts by dependency, and chunking material into sequenced lessons with comprehension checks. The classroom phase runs that lesson against a simulated class, so a curriculum fails in front of a simulator instead of in front of students. Everything lands in a FalkorDB knowledge graph with a deliberate dual structure: a research half tracking Source → Lesson → Concept (where content came from) and a classroom half tracking Student → Misconception → Concept (what failed and why), joined at shared Concept nodes. The central modeling decision was to treat a misconception as its own node rather than a low score or a missing edge — two students both scoring 40% on a concept can be stuck for entirely different reasons — so a single Cypher traversal groups students by the barrier they actually share and walks it straight back to the web page that taught it badly, a precision impossible in flat tables or embedding space. Guild.ai splits the decisions across nine specialist agents (curriculum research, assignment architect, student memory, grouping, accessibility, assignment curator, assessment, classroom evolution, lesson planner), and RocketRide runs what they decide as chained pipelines: a shared misconception rewrites the lesson for that room, those results rewrite tomorrow's plan, and updated mastery — tracked with Bayesian Knowledge Tracing — regroups a different set of students the next day. Every submission and agent decision lands on a durable LaserData (Apache Iggy) event stream, so the classroom moves in real time with full replayability. Two human gates cannot be disabled: low-confidence grades pause for educator review, and final lesson plans require sign-off before reaching students. Shipped as a Next.js + TypeScript app with a custom canvas isometric classroom renderer (no game engine), deployed on Railway via Docker.",
    "skills": [
      "typescript",
      "next.js",
      "react",
      "node.js",
      "falkordb",
      "knowledge graph",
      "cypher",
      "graph traversal",
      "graphrag",
      "firecrawl",
      "web scraping",
      "retrieval",
      "citation grounding",
      "multi-agent systems",
      "guild.ai",
      "agent orchestration",
      "llm orchestration",
      "prompt engineering",
      "rocketride",
      "pipeline orchestration",
      "laserdata",
      "apache iggy",
      "event streaming",
      "event sourcing",
      "real-time systems",
      "bayesian knowledge tracing",
      "simulation",
      "human-in-the-loop",
      "canvas rendering",
      "isometric rendering",
      "docker",
      "railway",
      "vitest",
      "edtech"
    ],
    "url": "https://atrium-web-production-164a.up.railway.app",
    "repo": "Atrium.",
    "lastCommit": "2026-08-06",
    "lockedFields": [
      "description",
      "blurb",
      "url",
      "skills"
    ]
  },
  {
    "id": "alongside",
    "title": "Alongside",
    "category": "personal",
    "experienceId": null,
    "course": null,
    "date": "2026-07-25",
    "image": null,
    "blurb": "A longitudinal treatment companion for cancer patients, built end to end in Jac at JacHacks SF. Relevance is reachability, not similarity — a concern surfaces only when it's reachable from the anchor a check-in touches, which lets the graph find convergence and absence that top-k retrieval cannot produce at any k.",
    "description": "Built at JacHacks SF: a longitudinal treatment companion that helps a cancer patient advocate for himself with a record he actually has — not to diagnose, and never to contact anyone's doctor. The design problem is that a patient is the last person positioned to see a gradual decline: day to day the change sits below the threshold of perception, so the symptoms that matter arrive at appointments compressed into 'I've been okay, I guess.' Meanwhile prescriptions accumulate across oncology, primary care, and urgent care from clinicians who don't share notes, and two individually safe drugs are not jointly safe. The core architectural claim is that relevance is reachability, not similarity. Check-ins are wired into the graph against the medications, symptoms, and instructions they are about, so remembering is a walk across those edges rather than a nearest-neighbor lookup — which buys two findings top-k cannot produce at any k. Convergence: two drugs from two prescribers meeting at one toxicity through a shared node, a three-hop path that keyword or embedding search would never assemble. Absence: a symptom with no attributing edge, a prescription with no adherence record, a gap in the check-in chain — a retriever cannot rank a document that does not exist, but a graph can point at the missing edge, so the record says 'not in your record' instead of 'safe.' Modeled three node layers — a provenance floor (Utterance, Observation) that is never scored, a deterministic anchor layer, and a belief layer that is the only thing scored — so stale beliefs sink below a waterline without ever touching what the patient actually said. Traversal runs two channels: Channel A (soft preferences) is scored, beam-limited, and decaying, while Channel B (hard constraints) is exhaustive, unscored, and exempt from both decay and budget, killable only by an explicit Supersedes edge, with emergencies evaluated first. Implemented six walkers (Vigil, Remember, Recall, Consolidate, Investigate, Prepare) against a hard two-call autonomy budget: exactly two by llm() sites, both on the write path, leaving the read path with zero model calls. Deliberately refused visit [-->] by llm() — letting the model choose the traversal would void the Channel B guarantee — and covered the read path with roughly fifty MockLLM tests. Object-Spatial Programming makes traversal first-class, so the safety property is the literal control flow rather than a slogan, and marking every model call as the token by llm() turns the autonomy budget into a greppable invariant. Shipped as a single-file full-stack vertical slice: main.jac holds the schema, both model-call sites, the traversal, the templates, and the UI, deployed on JacHammer as one git-native artifact with no separate frontend and no separate Python service. Output is a page, not a message — a standing 'Questions for your care team' document that accumulates and drains, laid out as a severity ladder, where every row cites the exact quote it came from and expands into a case file back to first onset. The system has no outbound path by design: the patient carries it.",
    "skills": [
      "jac",
      "jaseci",
      "object-spatial programming",
      "jachammer",
      "graph traversal",
      "knowledge graph",
      "graph modeling",
      "provenance tracking",
      "constraint modeling",
      "deterministic retrieval",
      "llm orchestration",
      "prompt engineering",
      "agentic workflows",
      "walkers",
      "full-stack",
      "single-file architecture",
      "web speech api",
      "voice input",
      "citation grounding",
      "safety engineering",
      "mocking",
      "unit testing",
      "test-driven development",
      "healthcare",
      "clinical informatics",
      "drug interaction modeling",
      "patient-reported outcomes"
    ],
    "url": null,
    "repo": "Alongside",
    "lastCommit": "2026-07-27",
    "lockedFields": [
      "description",
      "blurb",
      "url",
      "skills"
    ]
  },
  {
    "id": "rollaway",
    "title": "RollAway",
    "category": "personal",
    "experienceId": null,
    "course": null,
    "date": "2026-07",
    "image": null,
    "award": {
      "placement": "Winner",
      "event": "Beginner Track — MLH x DigitalOcean AI Hackathon for Social Good"
    },
    "blurb": "Hackathon-winning, map-first PWA that ranks legal, low-competition food-truck spots in San Francisco and turns the city's four-agency permit maze into one guided checklist. Scoring and legality are deterministic in code — LLMs only explain and cite.",
    "description": "Built and deployed a map-first location-intelligence and permit-planning PWA for San Francisco mobile food vendors, which won the Beginner Track at the MLH x DigitalOcean AI Hackathon for Social Good. Given a time window and starting point, the app ranks candidate blocks as good/check/avoid and surfaces the foot-traffic, competition, legality, and closure reasons behind every score. The central design decision was to keep scoring, hard constraints, travel time, and legality deterministic in code and never inside a language model: setback rules (75 ft from restaurant entrances, 500 ft from schools, hydrant clearance, sidewalk width) are encoded from SF Public Works Order 182101, and each legality check cites its source document. Language models phrase explanations and read menus and forms, always grounded in precomputed signals. Architected four managed layers — a React 19 + Vite PWA on Railway behind Caddy, reading endpoint URLs from a runtime /config.json so repointing the backend is a restart rather than a rebuild; a FastAPI agents backend on Railway serving Spot Scout, Permit Copilot, menu extraction, grounded form-fill, and an /api/* gateway; Supabase Postgres carrying a pgvector knowledge base with an HNSW cosine index plus a full year of Bay Wheels trip history folded into per-station/day-of-week/hour foot-traffic averages; and seven DigitalOcean Functions computing the signals, orchestrated by recommend_spots. Inference runs on DigitalOcean Gradient (Claude Haiku 4.5 for chat, bge-m3 for embeddings). Wired live city data feeds — DataSF/Socrata vendor permits, SFMTA closures, Google Places, Mapbox Matrix travel times — and gated releases behind an eval suite that pins the response envelope, jailbreak/PII guardrails, and citation behavior against live inference. Shipped an installable offline shell with a schematic-map fallback when Mapbox is unavailable, covered by Vitest unit tests and Playwright end-to-end suites.",
    "skills": [
      "react",
      "typescript",
      "vite",
      "pwa",
      "python",
      "fastapi",
      "supabase",
      "postgresql",
      "pgvector",
      "vector search",
      "rag",
      "embeddings",
      "llm orchestration",
      "prompt engineering",
      "anthropic claude",
      "digitalocean functions",
      "serverless",
      "railway",
      "docker",
      "caddy",
      "mapbox",
      "geospatial analysis",
      "location intelligence",
      "deterministic scoring",
      "constraint modeling",
      "data engineering",
      "socrata",
      "open data",
      "rest api",
      "playwright",
      "vitest",
      "e2e testing",
      "evaluation harness",
      "guardrails",
      "citation grounding",
      "offline-first",
      "document extraction"
    ],
    "url": "https://rollaway-frontend-production.up.railway.app/",
    "repo": "RollAway",
    "lastCommit": "2026-07-20",
    "lockedFields": [
      "description",
      "blurb",
      "url",
      "skills"
    ]
  },
  {
    "id": "ca-real-estate",
    "title": "California Real Estate Price Prediction",
    "category": "internship",
    "experienceId": "idx",
    "course": null,
    "date": "2026-04",
    "image": null,
    "blurb": "Tuned XGBoost predicting single-family California home prices at 7.74% MdAPE on 200K+ CRMLS listings, held across scheduled retrains.",
    "description": "Built a machine learning web application that predicts single-family residence prices across California ZIP codes using an ensemble of XGBoost and LightGBM models trained on historical real estate transaction data. The Streamlit-powered interface allows users to input property features and receive price predictions alongside interactive Plotly visualizations of market trends and comparable properties. Feature engineering and preprocessing pipelines were constructed with scikit-learn to handle geographic, structural, and demographic variables that drive residential property valuations.",
    "skills": [
      "python",
      "machine learning",
      "xgboost",
      "lightgbm",
      "scikit-learn",
      "streamlit",
      "pandas",
      "numpy",
      "plotly",
      "ensemble methods",
      "feature engineering",
      "data visualization",
      "gradient boosting",
      "regression",
      "scipy",
      "joblib",
      "matplotlib",
      "pyarrow",
      "real estate",
      "geospatial data",
      "predictive modeling",
      "data preprocessing",
      "web application",
      "interactive dashboard",
      "requests"
    ],
    "lockedFields": [
      "url"
    ],
    "url": null,
    "repo": "idx-app",
    "lastCommit": "2026-04-29"
  },
  {
    "id": "diginetica-ecomm",
    "title": "Next-Item Prediction with GNNs",
    "category": "personal",
    "experienceId": null,
    "course": null,
    "date": "2026-06",
    "image": null,
    "lockedFields": [
      "description",
      "url",
      "skills"
    ],
    "blurb": "Heterogeneous GNN vs. a tuned XGBoost ranker for next-item prediction on 218K Diginetica sessions. A leakage audit traced an apparent GNN win (Recall@10 0.213 vs. 0.174) to a timestamp-resolution label leak; on the clean graph XGBoost wins every slice, novel items included (0.174 vs. 0.103).",
    "description": "Asked whether a graph neural network learning directly from relational structure beats a flat ranker at next-item prediction on the Diginetica (CIKM Cup 2016) e-commerce logs. RelBench converts the relational database into a heterogeneous graph — 8 node types (items, sessions, users, plus view, query, click, queried-item, and purchase events) and 22 edge types over 11 foreign-key relations. The task is intra-session leave-last-out on 218K sessions: given a session prefix, rank the next item viewed. The GNN is a two-tower heterogeneous GraphSAGE encoder with a temporal encoder, scoring session against item by dot product and trained with sampled softmax over in-batch and pool negatives. It is compared against an XGBoost LambdaRank ranker over anchor-based 1-hop features (co-view, co-purchase, transition, category, popularity, price, is_repeat). Both models rank an identical shared candidate pool built on train statistics only, so ranking quality is isolated from candidate recall; Optuna tunes both on Novel Recall@10, and Recall@10, NDCG@10, and MRR are decomposed by Repeat/Novel, popularity (Head/Torso/Tail), and session length through a single evaluation path. The first version reported a GNN win on the novel-item slice (Recall@10 0.213 vs. 0.174). A relational-time leakage audit traced it to the event clock: materialized at seconds resolution, a session's held-out last view could share a timestamp with its prefix and enter the GNN's time-aware receptive field, so the model was effectively shown the answer. Rebuilding the clock at microsecond resolution, seeding each row at its last-prefix time, and re-tuning on the clean graph erased the win — XGBoost now leads every slice, including Novel (Recall@10 0.174 vs. 0.103, NDCG@10 0.083 vs. 0.048). The honest negative matches the CIKM Cup 2016 winners, whose ensemble also leaned on flat repeat-behaviour features; the durable contribution is the fair, slice-aware protocol and the audit that caught the leak. A secondary session-conversion classification task (≈4% positive rate, AUPRC/AUROC) uses the same graph.",
    "skills": [
      "python",
      "jupyter",
      "pandas",
      "numpy",
      "scikit-learn",
      "xgboost",
      "pytorch",
      "pytorch geometric",
      "relbench",
      "relational deep learning",
      "graph neural networks",
      "heterogeneous gnn",
      "graphsage",
      "two-tower model",
      "learning to rank",
      "lambdarank",
      "optuna",
      "hyperparameter tuning",
      "link prediction",
      "next-item recommendation",
      "recommendation systems",
      "entity classification",
      "binary classification",
      "class imbalance",
      "data leakage audit",
      "temporal graphs",
      "time-aware neighbor sampling",
      "recall@k",
      "ndcg",
      "mrr",
      "auprc",
      "feature engineering",
      "e-commerce",
      "session modeling",
      "duckdb",
      "pyarrow",
      "data visualization",
      "matplotlib",
      "seaborn"
    ],
    "url": null,
    "repo": "diginetica-ecomm",
    "lastCommit": "2026-06-23"
  },
  {
    "id": "ats-resume",
    "title": "ARTie(Agentic Resume Tailoring Platform)",
    "category": "personal",
    "experienceId": null,
    "course": null,
    "date": "2026-04",
    "image": null,
    "blurb": "Resume tailoring on a per-user knowledge graph (React + TypeScript / FastAPI): GraphRAG retrieval over skills evidenced by real experience, a two-agent planner and tailoring loop, and a composite reward scored on ATS fit, semantic similarity, and a faithfulness check against the graph.",
    "description": "Built a production web platform (React 18 + TypeScript / Vite frontend, FastAPI backend, containerized with Docker) that tailors a resume to any job description through an AI chat workflow. Ingested resume files (.md/.docx/.pdf), GitHub repositories, and LinkedIn profiles into a per-user skills knowledge graph that links each skill to the experiences and projects that evidence it, so tailoring cites real support instead of keyword-stuffing. Drove tailoring through a LangGraph pipeline (LangChain over Anthropic/OpenAI models) that scores skills against the job, retrieves supporting evidence via GraphRAG, and drafts a one-page, ATS-friendly resume through a two-agent planner and tailoring loop, which selects revision strategies under an epsilon-greedy policy and scores each attempt with a composite reward over ATS fit, semantic similarity, and a faithfulness check against the graph. Layered ATS-style scoring and a conversational revision loop on top, persisted profiles via a SQLModel ORM (SQLite locally, Supabase Postgres in production) with Supabase JWT auth, and mirrored the same core pipeline through a CLI. In the packaged build the FastAPI backend serves the compiled React app as static files, so a single process runs the whole product.",
    "skills": [
      "python",
      "typescript",
      "react",
      "vite",
      "fastapi",
      "sqlmodel",
      "pydantic",
      "postgresql",
      "sqlite",
      "supabase",
      "jwt auth",
      "docker",
      "fly.io",
      "langchain",
      "langgraph",
      "anthropic api",
      "openai api",
      "sentence-transformers",
      "playwright",
      "python-docx",
      "multi-agent systems",
      "llm orchestration",
      "prompt engineering",
      "rag",
      "knowledge graph",
      "semantic similarity",
      "ats engine",
      "resume parsing",
      "skill gap analysis",
      "best-of-n selection",
      "evidence grounding",
      "latex",
      "pdf export",
      "nlp",
      "rest api",
      "cli"
    ],
    "url": null,
    "repo": "agentic_resume_tailoring",
    "lastCommit": "2026-10-05",
    "lockedFields": [
      "description",
      "url",
      "skills"
    ]
  },
  {
    "id": "ecommerce-intent",
    "title": "eCommerce Session Purchase Intent",
    "category": "graduate",
    "experienceId": "msdsc",
    "course": "DSC 207",
    "date": "2026-03",
    "image": null,
    "blurb": "Random Forest + XGBoost on 12,330 sessions. ~90% accuracy with threshold-tuned recall; 5-cluster behavioral segmentation revealing 0.4%–24.3% conversion span.",
    "description": "Built classification models (Decision Tree, Random Forest, XGBoost) and applied K-Means clustering to 12,330 UCI e-commerce browsing sessions to predict purchase intent and segment shoppers into behavioral archetypes, using Python, scikit-learn, pandas, and seaborn. Threshold-tuned XGBoost achieved 80% recall and 88% accuracy on a class-imbalanced dataset (15.5% positive rate), while clustering revealed five distinct visitor segments with conversion rates ranging from 0.4% for bounce-prone visitors to 24.3% for high-intent shoppers. PageValues and exit rate emerged as the dominant purchase predictors via Random Forest feature importance and Mann-Whitney U hypothesis testing, with product browsing depth as the strongest purely behavioral signal.",
    "skills": [
      "python",
      "scikit-learn",
      "pandas",
      "seaborn",
      "jupyter",
      "xgboost",
      "random forest",
      "decision tree",
      "k-means clustering",
      "pca",
      "classification",
      "feature importance",
      "hyperparameter tuning",
      "threshold tuning",
      "class imbalance",
      "hypothesis testing",
      "mann-whitney u",
      "chi-squared test",
      "data visualization",
      "ecommerce analytics",
      "behavioral segmentation",
      "predictive modeling",
      "machine learning",
      "exploratory data analysis",
      "winsorization",
      "silhouette analysis"
    ],
    "lockedFields": [
      "url"
    ],
    "url": null,
    "repo": "dsc207finalproject",
    "lastCommit": "2026-09-22"
  }
];
// PROJECTS_AUTO_END

// Compute counts for the filter UI
for (const p of PROJECTS) {
  if (CATEGORIES[p.category]) CATEGORIES[p.category].count++;
}




// Helpers
// Accepts "YYYY-MM" or "YYYY-MM-DD". A day component, when present, is rendered
// ("Jul 25, 2026"); month-only values keep the original format ("Jul 2026").
// Both forms sort correctly under a plain string compare, which is how the
// projects grid orders itself.
export function fmtDate(date) {
  if (!date) return '';
  const [y, m, d] = date.split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1).toLocaleDateString('en-US',
    d ? { year: 'numeric', month: 'short', day: 'numeric' }
      : { year: 'numeric', month: 'short' });
}
export function fmtRange(start, end, endLabel) {
  const s = fmtDate(start);
  const e = end ? fmtDate(end) : (endLabel || 'Present');
  return `${s} — ${e}`;
}
export function projectsByIds(ids) {
  const map = Object.fromEntries(PROJECTS.map(p => [p.id, p]));
  return (ids || []).map(id => map[id]).filter(Boolean);
}
export function byExperience(expId) {
  return PROJECTS.filter(p => p.experienceId === expId);
}
export function abbreviate(title) {
  return title.split(/\s+/).filter(w => /^[A-Z]/.test(w)).map(w => w[0]).slice(0, 3).join('') || title.slice(0, 3);
}
