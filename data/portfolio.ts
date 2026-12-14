export interface SocialLinks {
  email: string;
  phone: string;
  linkedin: string;
  github: string;
  x: string;
}

export interface ProjectDecision {
  title: string;
  body: string;
}

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  number: string;
  title: string;
  subtitle: string;
  badge: string;
  oneLiner: string;
  problem: string;
  idea: string;
  impact: string;
  techStack: string[];
  demoUrl: string;
  githubUrl: string;
  cover?: string;
  decisions?: ProjectDecision[];
  metrics?: ProjectMetric[];
}

export interface SkillGroup {
  id: string;
  category: string;
  description: string;
  items: string[];
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  organization: string;
  type: "Experience" | "Education";
  locationOrMeta: string;
  summary: string;
  highlights: string[];
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

/**
 * Replace this constant with your actual Google Drive share link
 * (e.g. "https://drive.google.com/file/d/YOUR_FILE_ID/view?usp=sharing").
 */
export const RESUME_URL = "[PASTE YOUR GOOGLE DRIVE RESUME LINK HERE]";

export const PORTFOLIO_DATA = {
  profile: {
    name: "Neel Maru",
    initials: "NM",
    role: "AI Product Engineer",
    tagline: "I build production AI products that actually ship.",
    taglineEmphasis: "actually ship.",
    headlinePrimary: "Neel Maru",
    headlineSecondary: "AI Product Engineer",
    specialtyLine: "RAG · Autonomous Agents · Full-Stack",
    rotatingBadgeText: "AVAILABLE FOR WORK • AI PRODUCT ENGINEER • ",
    heroSummary:
      "I design and engineer low-latency RAG systems, autonomous agentic workflows, and high-concurrency full-stack applications—turning generative AI into reliable, human-centered software.",
    availability: "Open to AI & Full-Stack Engineering roles",
    location: "India",
    copyrightYear: 2026,
    /**
     * Single profile photo path (used ONLY once in the Hero section).
     * Replace public/images/profile.jpg with your real photo.
     */
    profileImage: "/images/profile.jpg",
    resumeUrl: RESUME_URL,
    socials: {
      email: "nmaru094@gmail.com",
      phone: "+91-9979567426",
      linkedin: "https://www.linkedin.com/in/neel-maru-325318228",
      github: "https://github.com/neelmaru123",
      // Replace with your X (Twitter) handle URL when ready
      x: "https://x.com/",
    } satisfies SocialLinks,
  },

  navigation: [
    { id: "projects", label: "Work", href: "/#projects" },
    { id: "skills", label: "Skills", href: "/#skills" },
    { id: "experience", label: "Experience", href: "/#experience" },
    { id: "contact", label: "Contact", href: "/#contact" },
  ] satisfies NavItem[],

  sections: {
    ask: {
      index: "00 / Interactive",
      title: "Ask the portfolio",
      emphasis: "portfolio",
      description:
        "Inspect projects, architecture, stack, and availability directly from site data.",
      footnote:
        "Scripted demo, answers come from this site's own data, not a live model.",
    },
    work: {
      index: "01 / Selected Work",
      title: "Selected AI Systems & Products",
      emphasis: "Products",
      description:
        "Every system broken down into plain English: what was broken, what I designed to fix it, and the real-world outcome.",
    },
    skills: {
      index: "02 / Toolbox",
      title: "Skills & Stack",
      emphasis: "Stack",
      description:
        "The technologies I reach for to build low-latency RAG pipelines, autonomous agents, and fast full-stack products.",
      caption: "Shipping schemas, agents & streaming UIs",
    },
    experience: {
      index: "03 / Background",
      title: "Experience & Education",
      emphasis: "Education",
      description:
        "From computer science fundamentals to building and shipping production AI software.",
    },
    contact: {
      index: "04 / Contact",
      title: "Let's build something practical and fast.",
      emphasis: "practical and fast.",
      description:
        "Looking for an AI Product Engineer to ship production RAG systems, autonomous agents, or full-stack features? Reach out anytime.",
    },
    notFound: {
      code: "404 · Route Not Found",
      title: "Signal lost on this path.",
      description:
        "The requested page or case study does not exist. Explore Neel Maru's selected AI systems or return to the overview.",
    },
  },

  projects: [
    {
      id: "askcore",
      slug: "askcore",
      number: "01",
      title: "Askcore",
      subtitle: "Enterprise Knowledge & SQL RAG Platform",
      badge: "Qrious Tech Team · Production AI",
      oneLiner:
        "Ask plain-English questions across live SQL databases, company documents, and Google Drive—backed by a semantic cache, guarded SQL self-correction, and hybrid RRF retrieval.",
      problem:
        "Teams had critical data split across PostgreSQL and MySQL tables alongside uploaded PDFs, Word docs, Excel spreadsheets, HTML files, and Google Drive folders. Non-technical staff had to wait on engineers for SQL queries, while standard AI chatbots risked hallucinating numbers or running unsafe queries.",
      idea:
        "Built Askcore across Next.js, NestJS, and an async FastAPI engine: incoming queries check a 2-tier Redis and pgvector semantic cache before entering a LangGraph ReAct agent with org-scoped guardrails. The agent routes between an AST-validated NL-to-SQL reflection loop (pgvector schema retrieval + 2x self-correction) and a hybrid vector + GIN full-text RAG pipeline merged via Reciprocal Rank Fusion, backed by Celery and Redis indexing.",
      impact:
        "Eliminated manual SQL bottlenecks and unchecked AI guesses while bypassing LLM calls on recurring queries—delivering auditable, read-only database answers and grounded document citations formatted as markdown, tables, and charts.",
      techStack: [
        "Next.js",
        "FastAPI",
        "PostgreSQL (pgvector)",
        "LangGraph",
        "NestJS",
        "LangChain",
        "LlamaIndex",
        "Celery",
        "Redis",
        "AsyncPG",
      ],
      // Replace with your live demo URL when public
      demoUrl: "",
      githubUrl: "https://github.com/neelmaru123/Askcore",
    },
    {
      id: "shiftly",
      slug: "shiftly",
      number: "02",
      title: "Shiftly",
      subtitle: "Zero-Raw-Data AI Data Migration Platform",
      badge: "Qrious Tech Team · Agentic Systems",
      oneLiner:
        "Translate heterogeneous schemas and stream multi-database ETL across PostgreSQL, MySQL, MongoDB, Oracle, MSSQL, and flat files without raw data ever leaving customer VPCs.",
      problem:
        "Consolidating schemas across PostgreSQL, MySQL, MongoDB, Oracle, and MSSQL usually demands weeks of brittle migration scripts—while strict privacy rules bar sending raw customer rows or database credentials to third-party cloud tools.",
      idea:
        "Architected Shiftly with a split cloud control plane and on-premise Docker data plane: a 9-node LangGraph StateGraph turns metadata-only catalogs into deterministic TransformationPlanAST blueprints verified for type casts and circular FK cycles before pausing for HITL review. Inside customer infrastructure, a token-authenticated Docker agent executes keyset streaming, Polars transforms, disk-backed DuckDB merges, and two-phase DDL while streaming WebSocket telemetry back to Next.js.",
      impact:
        "Raw records and database credentials never cross client boundaries, while engineers visually inspect and refine plans in React Flow, monitor live row throughput, and recover from failures via monotonic checkpoints and automated replanning.",
      techStack: [
        "LangGraph",
        "Docker",
        "Polars",
        "DuckDB",
        "FastAPI",
        "Next.js",
        "WebSockets",
        "PostgreSQL",
        "MySQL",
        "MongoDB",
        "Python",
        "TypeScript",
      ],
      demoUrl: "",
      githubUrl: "https://github.com/neelmaru123/Shiftly---Data-migration-platfrom",
    },
    {
      id: "quoteforge",
      slug: "quoteforge",
      number: "03",
      title: "QuoteForge",
      subtitle: "B2B Lead Intelligence & Industrial Quotation Engine",
      badge: "Featured AI Project · B2B CRM & Quoting",
      oneLiner:
        "Syncs IndiaMART & B2B marketplace inquiries into multi-tenant PostgreSQL, scores buyer intent with LangChain + Gemini, matches catalog SKUs, and compiles GST-ready branded PDF quotations.",
      problem:
        "Manufacturing sales teams received unstructured inquiries across IndiaMART and manual channels—forcing engineers to deduplicate leads, score buyer urgency, search SKU pricing across catalogs, and format itemized GST estimates by hand.",
      idea:
        "Built QuoteForge across Next.js, async FastAPI, and Supabase PostgreSQL with tenant-isolated Fernet-encrypted IndiaMART CRM sync, LangChain + Gemini structured lead scoring and usage telemetry, a priority-weighted catalog matcher that drafts itemized QT quotes and salesperson replies, a Command-K builder with reusable product variations, and custom HTML/Tailwind PDF template compilation.",
      impact:
        "Eliminated repetitive manual lead triage and spreadsheet quoting—moving incoming marketplace inquiries straight to AI-scored buyer briefs, pre-matched line items with 18% GST calculations, reusable custom product specs, and print-ready branded PDF quotations.",
      techStack: [
        "Next.js",
        "FastAPI",
        "PostgreSQL",
        "LangChain",
        "Gemini API",
        "React Query",
        "Python",
        "TypeScript",
        "SQLAlchemy",
        "Tailwind CSS",
      ],
      demoUrl: "",
      githubUrl: "https://github.com/neelmaru123/QuoteForge",
    },
  ] satisfies ProjectItem[],

  skillGroups: [
    {
      id: "ai-agents",
      category: "AI & Agentic Systems",
      description:
        "Production retrieval, schema-enforced tool calling, and multi-step orchestration.",
      items: [
        "RAG Architectures",
        "Autonomous Agents",
        "Tool Calling",
        "LangChain",
        "LlamaIndex",
        "LangGraph",
        "Prompt Engineering",
        "Semantic Chunking",
        "Structured Outputs (JSON Schema / Zod)",
        "Cosine Similarity",
        "Gemini API",
      ],
    },
    {
      id: "frontend",
      category: "Frontend & UX",
      description:
        "Fast, responsive interfaces built for streaming AI responses and human-in-the-loop control.",
      items: [
        "TypeScript",
        "JavaScript",
        "Next.js",
        "React.js",
        "Tailwind CSS",
        "React Query",
        "Redux",
        "Streaming UIs",
      ],
    },
    {
      id: "backend",
      category: "Backend & Distributed Systems",
      description:
        "High-concurrency APIs, real-time telemetry, and async embedding workers.",
      items: [
        "Python",
        "FastAPI",
        "AsyncPG",
        "Celery",
        "Node.js",
        "NestJS",
        "Express.js",
        "REST APIs",
        "WebSockets",
        "Background Task Queues",
      ],
    },
    {
      id: "databases",
      category: "Vector & Databases",
      description:
        "Hybrid relational + vector storage for low-latency retrieval and structured state.",
      items: [
        "PostgreSQL (pgvector)",
        "MongoDB",
        "MySQL",
        "Redis",
        "Vector Embeddings",
      ],
    },
    {
      id: "devops",
      category: "DevOps & Infrastructure",
      description:
        "Containerized local-first agents, CI/CD pipelines, and reliable cloud deployments.",
      items: ["Docker", "Git", "GitHub", "Postman", "Vercel", "Render", "CI/CD"],
    },
  ] satisfies SkillGroup[],

  timeline: [
    {
      id: "qrious-tech",
      period: "Nov 2025 – Present",
      role: "AI / Software Engineer",
      organization: "Qrious Tech Team",
      type: "Experience",
      locationOrMeta: "Production AI & Full-Stack",
      summary:
        "Architecting production-ready AI platforms, autonomous multi-agent workflows, and scalable data pipelines from MVP to deployment.",
      highlights: [
        "Built Askcore, a multi-tenant NL-to-SQL and hybrid document RAG platform using pgvector, LangGraph, LangChain, LlamaIndex, FastAPI, NestJS, Celery, and Redis.",
        "Architected Shiftly, a split control-plane and on-premise Docker ETL platform using a 9-node LangGraph planner, Polars, DuckDB staging, and WebSocket telemetry.",
      ],
    },
    {
      id: "darshan-university",
      period: "2022 – 2026",
      role: "B.Tech in Computer Science Engineering",
      organization: "Darshan University",
      type: "Education",
      locationOrMeta: "CGPA: 8.00",
      summary:
        "Undergraduate computer science foundation centered on software engineering, database systems, and applied generative AI.",
      highlights: [
        "Completed B.Tech in Computer Science Engineering with an 8.00 CGPA.",
        "Applied systems architecture and AI engineering coursework to real-world B2B automation and agentic prototypes.",
      ],
    },
  ] satisfies ExperienceItem[],
};
