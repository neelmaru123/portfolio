export interface SocialLinks {
  email: string;
  phone: string;
  linkedin: string;
  github: string;
  x: string;
}

export interface ProjectItem {
  id: string;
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
    headlinePrimary: "Neel Maru",
    headlineSecondary: "AI Product Engineer",
    heroSummary:
      "I design and engineer low-latency RAG systems, autonomous agentic workflows, and high-concurrency full-stack applications—turning generative AI into reliable, human-centered software.",
    availability: "Open to AI & Full-Stack Engineering roles",
    location: "India",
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

  projects: [
    {
      id: "enterprise-iq",
      number: "01",
      title: "EnterpriseIQ",
      subtitle: "Enterprise Knowledge & SQL RAG Platform",
      badge: "Qrious Tech Team · Production AI",
      oneLiner:
        "Ask plain-English questions across live SQL databases and company documents—with verified, hallucination-free answers.",
      problem:
        "Teams had critical data split across PostgreSQL and MySQL tables as well as messy PDFs, Word docs, Excel spreadsheets, and HTML files. Non-technical staff had to wait on engineers for SQL queries, while standard AI chatbots risked making up wrong numbers.",
      idea:
        "Built a natural-language-to-SQL and hybrid RAG platform powered by pgvector, LangChain, and LlamaIndex with strict validation guardrails—backed by an async FastAPI, AsyncPG, Celery, and Redis pipeline that chunks and embeds complex files in the background.",
      impact:
        "Eliminated manual SQL bottlenecks and unchecked AI guesses, giving teams fast streaming answers grounded in real database schemas and verified document context.",
      techStack: [
        "Next.js",
        "FastAPI",
        "PostgreSQL (pgvector)",
        "LangChain",
        "LlamaIndex",
        "Celery",
        "Redis",
        "AsyncPG",
      ],
      // Replace with your live demo URL or specific repository URL when public
      demoUrl: "",
      githubUrl: "https://github.com/neelmaru123",
    },
    {
      id: "multi-db-migration",
      number: "02",
      title: "Autonomous Multi-DB Migration Engine",
      subtitle: "Cross-Engine Schema Planner & Local-First Runner",
      badge: "Qrious Tech Team · Agentic Systems",
      oneLiner:
        "Merge PostgreSQL, MySQL, and MongoDB databases into a single unified schema without sensitive data ever leaving client servers.",
      problem:
        "Combining multiple databases across heterogeneous engines normally requires weeks of brittle migration scripts—and privacy-sensitive companies cannot send raw customer records to third-party cloud tools just to translate schemas.",
      idea:
        "Designed a split cloud-and-local architecture: a LangGraph planning agent inspects only database metadata to infer dependencies and map out migration steps, while a privacy-first Docker agent executes transfers strictly on the user's machine and streams live logs via WebSockets.",
      impact:
        "Zero sensitive data ever leaves client infrastructure, while engineers can review migration plans, monitor execution logs, and track progress in real time from a web UI without touching the CLI.",
      techStack: [
        "LangGraph",
        "Docker",
        "WebSockets",
        "PostgreSQL",
        "MySQL",
        "MongoDB",
        "Python",
        "TypeScript",
      ],
      demoUrl: "",
      githubUrl: "https://github.com/neelmaru123",
    },
    {
      id: "lead-to-quote",
      number: "03",
      title: "Autonomous Lead-to-Quote Engine",
      subtitle: "Real-Time B2B CRM & AI Quotation Pipeline",
      badge: "Featured AI Project · Human-in-the-Loop",
      oneLiner:
        "Turns messy incoming B2B buyer inquiries into catalog-matched, ready-to-send branded PDF quotes in seconds.",
      problem:
        "Unstructured B2B inquiries arriving via IndiaMART forced sales teams to manually read buyer messages, search internal product catalogs, and assemble line-item estimates by hand.",
      idea:
        "Built a real-time IndiaMART webhook pipeline into PostgreSQL paired with an agentic intent-matching engine that maps buyer requirements against internal catalogs and drafts itemized quotes inside a Human-in-the-Loop review dashboard.",
      impact:
        "Replaced slow manual quoting with instant AI drafts that sales reps can tweak and export as branded PDF estimates in one click—cutting drafting time significantly.",
      techStack: [
        "Next.js",
        "TypeScript",
        "Node.js",
        "PostgreSQL",
        "Webhooks",
        "AI Agents",
      ],
      demoUrl: "",
      githubUrl: "https://github.com/neelmaru123",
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
        "Built EnterpriseIQ, an NL-to-SQL and hybrid document RAG platform using pgvector, LangChain, LlamaIndex, FastAPI, Celery, and Redis.",
        "Architected an Autonomous Multi-DB Migration & Synthesis Engine with LangGraph, local-first Docker execution agents, and real-time WebSocket telemetry.",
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
