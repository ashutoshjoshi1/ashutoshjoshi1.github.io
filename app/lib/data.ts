export interface Project {
  /* stable id: anchors and retrieval docs */
  slug: string;
  name: string;
  domain: string;
  year: string;
  description: string;
  stack: string[];
  link: string;
  /* the repo is private: show the work, but don't link visitors to a 404 */
  private?: boolean;
  /* shown on the page; the rest stay in the catalog */
  featured?: boolean;
}

export const PROJECTS: Project[] = [
  {
    slug: "phulax",
    featured: true,
    name: "Phulax",
    domain: "AI Agent Security / Open Source",
    year: "2026",
    description:
      "Open-source runtime security control plane for AI agents: a local gateway intercepts every tool call and enforces allow / deny / approval / freeze through a deterministic policy engine, with metadata-first audit trails that cite the exact rule behind every decision.",
    stack: ["Python", "PostgreSQL", "Redis", "Docker"],
    link: "https://github.com/phulax-io/phulax",
  },
  {
    slug: "commonground",
    featured: true,
    name: "CommonGround",
    domain: "RAG / AI Infrastructure",
    year: "2025",
    description:
      "Enterprise RAG platform: multimodal document ingestion with OCR, pgvector semantic Q&A with citations, prompt versioning, evaluation datasets and audit trails for compliance-ready retrieval.",
    stack: ["FastAPI", "Next.js", "pgvector", "Redis", "Docker"],
    link: "https://github.com/ashutoshjoshi1/CommonGround",
  },
  {
    slug: "incortex",
    featured: true,
    name: "InCortex",
    domain: "Agentic AI / Open Source",
    year: "2026",
    description:
      "Self-learning agentic AI framework: persistent vector memory with forgetting curves, gated tool use with human-in-the-loop approval, strategies competing under UCB bandits, Brier/ECE calibration audits. 450 tests, 100% coverage.",
    stack: ["Python", "Vector Memory", "REST", "pytest"],
    link: "https://github.com/ashutoshjoshi1/InCortex",
  },
  {
    slug: "office",
    name: "Office.ai",
    domain: "Agentic AI / 3D",
    year: "2026",
    description:
      "An AI-staffed software company as an operating system: eight specialized agents take an idea from validation to a deployed, billing SaaS through real GitHub PRs, Vercel deploys and Stripe, all rendered as a navigable 3D office with human approval gates.",
    stack: ["Next.js", "React Three Fiber", "FastAPI", "Supabase", "Stripe"],
    link: "https://github.com/ashutoshjoshi1/Office.ai",
  },
  {
    slug: "sciglob-library",
    featured: true,
    name: "SciGlob Library",
    domain: "Instrument Control / NASA",
    year: "2026",
    description:
      "Unified Python interface to every device in a Pandora-class atmospheric instrument: 14 device types behind one YAML-configured facade, each with a hardware driver and a simulation twin so the full instrument runs without physical hardware.",
    stack: ["Python", "pyserial", "YAML", "OpenCV"],
    link: "https://github.com/ashutoshjoshi1/SciGlob-Library",
  },
  {
    slug: "blicko",
    name: "BlickO-CPP",
    domain: "Systems / NASA",
    year: "2026",
    description:
      "Ground-up C++17 rewrite of the Blick spectral processing suite (L0→L2): 14 modular libraries, parity test harness, GPU-ready acceleration framework.",
    stack: ["C++17", "CMake", "CUDA-ready", "CI"],
    link: "https://github.com/ashutoshjoshi1/BlickO-CPP",
    private: true,
  },
  {
    slug: "pandora-summarizer",
    featured: true,
    name: "Pandora Summarizer",
    domain: "Distributed Systems / NASA",
    year: "2025",
    description:
      "Fleet health monitoring for the global Pandora spectrometer network: parses raw L0 streams at the edge, scores instrument health, ships daily summaries to cloud dashboards.",
    stack: ["Python", "GCS", "Flask", "Pydantic"],
    link: "https://github.com/ashutoshjoshi1/Pandora-Summarizer",
  },
  {
    slug: "moneyball",
    name: "MoneyBall",
    domain: "AI Agents",
    year: "2025",
    description:
      "Multi-agent sports intelligence: six specialized agents reason over stats, availability, news, venue and matchups, then synthesize NBA & IPL game predictions.",
    stack: ["FastAPI", "Next.js", "PostgreSQL", "Zep", "OpenAI"],
    link: "https://github.com/ashutoshjoshi1/MoneyBall",
    private: true,
  },
  {
    slug: "harborline",
    featured: true,
    name: "HarborLine",
    domain: "ML Platform / Forecasting",
    year: "2026",
    description:
      "Forecasting, model-review and governance workbench for risk-oriented portfolio teams: baseline and challenger forecasts, scenario planning, supervised risk classification with model comparison, model cards with a governance review timeline, and monitoring rules with alerting.",
    stack: ["FastAPI", "Next.js 14", "PostgreSQL", "Redis", "Dramatiq", "Docker"],
    link: "https://github.com/ashutoshjoshi1/HarborLine",
  },
  {
    slug: "fasal",
    featured: true,
    name: "FASAL",
    domain: "Hyperspectral AI / Agriculture",
    year: "2026",
    description:
      "Drone-based hyperspectral + AI system that screens pesticide-residue risk in crop fields before harvest and maps it as a low / medium / high heatmap: a tested spectroscopy pipeline (calibration → preprocessing → QC → segmentation), PLS-DA / RF / SVM / GBM baselines with uncertainty and out-of-distribution checks, and 1D-CNN spectral–spatial fusion. Screening, not certification.",
    stack: ["Python", "1D-CNN", "PLS-DA / RF / SVM / GBM", "Geospatial"],
    link: "https://github.com/ashutoshjoshi1/Fasal",
  },
  {
    slug: "rebirth",
    name: "ReBirth",
    domain: "Generative AI / MLOps",
    year: "2025",
    description:
      "AI video generation platform: audio synthesis, facial animation, refinement and encoding orchestrated through a Celery job state machine with full observability.",
    stack: ["Next.js", "FastAPI", "Celery", "Redis", "Docker"],
    link: "https://github.com/ashutoshjoshi1/ReBirth",
    private: true,
  },
  {
    slug: "topstepx",
    name: "Claude TopstepX",
    domain: "LLM Systems",
    year: "2026",
    description:
      "LLM-driven futures trading engine with a fully deterministic core: seven-dimension context scoring, risk gate chain, immutable domain models, ~93% test coverage.",
    stack: ["Python", "Anthropic API", "pytest"],
    link: "https://github.com/ashutoshjoshi1/Claude-TopstepX",
    private: true,
  },
  {
    slug: "retrve",
    name: "RETRVE",
    domain: "Product / Fintech",
    year: "2025",
    description:
      "Personal finance platform: transaction intelligence, subscription tracking, budgets and an AI copilot. Mobile app plus marketing site on a Supabase backend.",
    stack: ["Expo", "React Native", "Supabase", "pgvector"],
    link: "https://github.com/ashutoshjoshi1/RETRVE",
    private: true,
  },
  {
    slug: "imu",
    featured: true,
    name: "IMU-3D",
    domain: "Graphics / Native",
    year: "2025",
    description:
      "Native C++ desktop app streaming live IMU sensor data into a real-time OpenGL 3D scene: quaternion orientation, glTF models, GPS reverse-geocoding.",
    stack: ["C++17", "OpenGL", "Dear ImGui", "GLFW"],
    link: "https://github.com/ashutoshjoshi1/IMU-3D-model-SW",
  },
];

export const PROFILE = {
  name: "Ashutosh Joshi",
  title: "Software Engineer",
  focus: "Machine Learning · Data Engineering · Full-Stack Development",
  employer: "SciGlob Instruments & Services (NASA GSFC, Pandora Global Network)",
  location: "Columbia, MD",
  photo: "/images/profile.webp",
  photoAlt: "Portrait of Ashutosh Joshi, smiling, in a black blazer and white shirt",
};

export const SUMMARY = [
  "Software engineer with 5+ years across software development, machine learning, data engineering and analytics. I currently build the ML and data systems behind NASA’s Pandora network at SciGlob: 300+ spectrometers on five continents, with deep-learning models running over an edge-to-cloud fleet.",
  "I work across the stack: Python, SQL and C++ services; REST APIs and full-stack applications with React, Next.js and FastAPI; production computer-vision, time-series and LLM/RAG systems; ETL pipelines on AWS, GCP and Snowflake; and the Docker, Kubernetes, CI/CD and MLOps needed to deploy and monitor them.",
];

export const FOCUS_AREAS = [
  "Software Engineering",
  "Machine Learning",
  "Data Engineering",
  "Full-Stack Development",
  "LLM & AI Infrastructure",
  "Data Science & Analytics",
];

export const SKILLS: { label: string; items: string[] }[] = [
  {
    label: "Languages",
    items: ["Python", "SQL", "C++17", "TypeScript / JavaScript", "Go", "Java", "R", "Bash"],
  },
  {
    label: "Machine Learning & Data Science",
    items: [
      "PyTorch",
      "TensorFlow",
      "scikit-learn",
      "Deep learning (CNNs, encoder–decoder)",
      "Computer vision",
      "Time-series anomaly detection",
      "Predictive modeling",
      "Feature engineering",
      "Model evaluation",
      "Statistical analysis",
      "Pandas",
      "NumPy",
    ],
  },
  {
    label: "Generative AI & LLM",
    items: [
      "RAG architectures",
      "Embeddings & vector search (pgvector)",
      "Multi-agent systems",
      "Tool use / function calling",
      "Evals & guardrails",
      "LLM observability",
      "Prompt versioning",
      "Anthropic & OpenAI APIs",
    ],
  },
  {
    label: "LLM Inference & GPU",
    items: [
      "vLLM",
      "SGLang",
      "TensorRT-LLM",
      "Triton",
      "Quantization (FP8 / INT8, AWQ)",
      "Speculative decoding",
      "Continuous batching",
      "CUDA",
      "Benchmarking & profiling",
    ],
  },
  {
    label: "Backend & Full-Stack",
    items: [
      "FastAPI",
      "Flask",
      "Node.js",
      "REST API design",
      "React",
      "Next.js",
      "React Native",
      "PostgreSQL",
      "Redis",
      "Unit & integration testing (pytest)",
    ],
  },
  {
    label: "Data Engineering & Analytics",
    items: [
      "ETL / ELT pipelines",
      "PySpark",
      "Snowflake",
      "Data modeling",
      "Data cleaning & validation",
      "AWS S3",
      "Tableau",
      "Power BI",
    ],
  },
  {
    label: "Cloud & DevOps",
    items: [
      "AWS",
      "GCP",
      "Azure",
      "Docker",
      "Kubernetes",
      "Helm",
      "CI/CD pipelines",
      "MLOps",
      "Prometheus",
      "Grafana",
      "Linux",
      "Git / GitHub",
    ],
  },
];

export interface Role {
  company: string;
  role: string;
  period: string;
  location: string;
  highlights: string[];
}

export const EXPERIENCE: Role[] = [
  {
    company: "SciGlob Instruments & Services (NASA GSFC, Pandora Global Network)",
    role: "Software Engineer, AI/ML Systems",
    period: "Nov 2024 – Present",
    location: "Columbia, MD",
    highlights: [
      "Built a full-stack instrument-health web application (Python/FastAPI, React/Next.js, TypeScript) that gives operators visibility into 300+ instruments across five continents.",
      "Deployed deep-learning anomaly detection and an encoder–decoder CNN for real-time cloud detection across 300+ Pandora spectrometers, eliminating hours of daily manual monitoring.",
      "Architected and deployed a production LLM inference platform on vLLM for RAG and agentic workflows: raised throughput per GPU 87%, cut P99 time to first token 20%, and cut serving cost 60% with quantization and speculative decoding.",
      "Developed Go-based Kubernetes controllers and CRDs for model lifecycle management, GPU-aware scheduling and autoscaling, cutting idle GPU hours 40%.",
      "Built edge-to-cloud data pipelines that parse raw L0 instrument streams, score instrument health 0–100, and deliver reproducible, auditable datasets to NASA/ESA researchers.",
      "Leading a ground-up C++17 rewrite of the Blick spectral processing suite (L0→L2): 14 modular libraries, a parity test harness against legacy output, and a GPU-ready acceleration layer.",
    ],
  },
  {
    company: "407 Associates LLC",
    role: "Data Analyst & Developer",
    period: "Apr 2024 – Nov 2024",
    location: "Laurel, MD",
    highlights: [
      "Built Python data and ML pipelines (PySpark, scikit-learn, TensorFlow) and optimized SQL, AWS S3 and Snowflake workloads, cutting operating costs 25%.",
      "Automated multi-source data cleaning and validation, and delivered internal web tools and Tableau / Power BI dashboards that replaced manual spreadsheet workflows.",
    ],
  },
  {
    company: "University of Maryland, Baltimore County",
    role: "Graduate Student Assistant",
    period: "2022 – 2024",
    location: "Baltimore, MD",
    highlights: ["Teaching and grading support alongside the M.S. in Data Science."],
  },
  {
    company: "Tata Consultancy Services",
    role: "System Engineer",
    period: "Jun 2020 – Aug 2022",
    location: "Bangalore, India",
    highlights: [
      "Engineered ETL pipelines for Albertsons (US grocery retail) processing 10M+ rows across multiple sources, with 20+ automated data-quality checks that cut data defects 30%.",
      "Profiled and tuned cloud application performance under load, raising throughput 25% and cutting response time 30% while sustaining 99.5%+ availability.",
      "Built CI/CD deployment and monitoring automation across multiple environments, reducing release time 40% and MTTR 25%.",
    ],
  },
];

export interface Degree {
  degree: string;
  school: string;
  period?: string;
  note?: string;
}

export const EDUCATION: Degree[] = [
  {
    degree: "M.S. in Data Science (Advanced Applied AI)",
    school: "University of Maryland, Baltimore County",
    period: "2022 – 2024",
    note: "GPA 3.89 / 4.00",
  },
  {
    degree: "B.S. in Computer Science, specialization in AI",
    school: "Medi-Caps University",
  },
];

export const CONTACT = {
  email: "http.ashutosh@gmail.com",
  github: "https://github.com/ashutoshjoshi1",
  linkedin: "https://www.linkedin.com/in/ashutosh--joshi/",
  resume: "/resume.pdf",
};
