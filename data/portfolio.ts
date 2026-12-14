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
  summary: string;
  problem: string;
  solution: string;
  result: string;
  technicalDetails: string[];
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
  tech?: string[];
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface AskAnswerData {
  id: string;
  label: string;
  answer: string;
  sources: Array<{
    label: string;
    href: string;
  }>;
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
    tagline: "I build AI products that work in the real world.",
    taglineEmphasis: "work in the real world.",
    metaDescription:
      "Neel Maru is an AI Product Engineer in India who builds AI assistants, AI agents and full-stack apps that work in the real world.",
    specialtyLine: "AI search (RAG) · AI agents · Full-stack apps",
    rotatingBadgeText: "AVAILABLE FOR WORK • AI PRODUCT ENGINEER • ",
    heroSummary:
      "I build AI tools that answer questions from a company's own data, automate slow manual work, and run reliably. I work on the whole product, from the screen people see to the servers behind it.",
    availability: "Open to AI and full-stack engineering roles",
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
    { id: "projects", label: "Projects", href: "/#projects" },
    { id: "skills", label: "Skills", href: "/#skills" },
    { id: "experience", label: "Experience", href: "/#experience" },
    { id: "contact", label: "Contact", href: "/#contact" },
  ] satisfies NavItem[],

  sections: {
    ui: {
      skipToContent: "Skip to content",
      menuLabel: "Menu",
      openMenuLabel: "Open navigation menu",
      closeMenuLabel: "Close navigation menu",
      seeProjects: "See projects",
      resume: "Resume",
      githubProfile: "GitHub profile",
      githubShort: "GitHub",
      linkedinLabel: "LinkedIn",
      xLabel: "X",
      emailMe: "Email me",
      copyEmail: "Copy email",
      emailCopied: "Email copied",
      copyPhone: "Copy phone",
      phoneCopied: "Phone copied",
      emailCopiedAnnouncement: "Email address copied to clipboard.",
      phoneCopiedAnnouncement: "Phone number copied to clipboard.",
      copyPhoneAriaLabel: "Copy phone number to clipboard",
      backToTop: "Back to top",
      switchToLightLabel: "Switch to light theme",
      switchToDarkLabel: "Switch to dark theme",
    },
    ask: {
      index: "00 / Ask",
      title: "Ask the portfolio",
      emphasis: "portfolio",
      description:
        "Tap a question to get a quick answer about my projects, tools and availability.",
      footnote:
        "This is a scripted demo. Answers come from this site's own content, not from a live AI model.",
      badgeLabel: "Answers come from this site",
      panelTitle: "Quick guide",
      statusReady: "ready",
      statusThinking: "looking up...",
      statusTyping: "writing...",
      questionPrefix: "Question:",
      sourcesLabel: "Based on",
      answers: [
        {
          id: "built",
          label: "What have you built?",
          answer:
            "I've built three AI projects. Askcore answers questions from a company's data and documents. Shiftly moves data between databases without exposing private records. QuoteForge turns inquiries from online marketplaces into scored leads and PDF quotes.",
          sources: [
            { label: "Source: Askcore", href: "/projects/askcore" },
            { label: "Source: Shiftly", href: "/projects/shiftly" },
            { label: "Source: QuoteForge", href: "/projects/quoteforge" },
          ],
        },
        {
          id: "tools",
          label: "Which tools do you use?",
          answer:
            "I mostly write Python and TypeScript. For AI I use LangChain, LangGraph and LlamaIndex. For apps I use Next.js and FastAPI, with PostgreSQL, Redis and Docker behind them.",
          sources: [{ label: "Source: Skills", href: "/#skills" }],
        },
        {
          id: "first",
          label: "Which project should I look at first?",
          answer:
            "Start with Askcore. It shows the widest range: an AI assistant that safely queries databases, searches documents and shows its sources.",
          sources: [
            { label: "Source: Askcore", href: "/projects/askcore" },
            { label: "Source: Experience", href: "/#experience" },
          ],
        },
        {
          id: "availability",
          label: "Are you open to work?",
          answer:
            "Yes, I'm open to AI and full-stack engineering roles. I currently work as an AI and Software Engineer at Qrious Tech Team, and I'm based in India.",
          sources: [
            { label: "Source: Contact", href: "/#contact" },
            { label: "Source: Experience", href: "/#experience" },
          ],
        },
        {
          id: "contact",
          label: "How do I contact you?",
          answer:
            "The easiest way is email: nmaru094@gmail.com. You can also message me on LinkedIn or see my code on GitHub.",
          sources: [{ label: "Source: Contact", href: "/#contact" }],
        },
      ] satisfies AskAnswerData[],
    },
    work: {
      index: "01 / Projects",
      title: "Projects I've built",
      emphasis: "built",
      description:
        "Each project is explained in plain English: the problem, what I built, and the result. Technical details are there if you want them.",
      actionLabel: "See project",
    },
    skills: {
      index: "02 / Skills",
      title: "Skills and tools",
      emphasis: "tools",
      description:
        "The languages, tools and frameworks I use to build AI products.",
      helper: "Tap or hover over a tool to see which projects use it.",
      filteringPrefix: "Filtered by",
      pinnedHint: "(selected, tap again to clear)",
      usedInLabel: "Used in:",
      otherToolsLabel: "Also used:",
      emptyFallback: "Used across projects and daily work",
    },
    experience: {
      index: "03 / Background",
      title: "Experience and education",
      emphasis: "education",
      description: "Where I have worked and studied.",
    },
    contact: {
      index: "04 / Contact",
      title: "Let's build something practical and fast.",
      emphasis: "practical and fast.",
      description:
        "Hiring for an AI or full-stack engineer? Send me an email to talk about a role or a project.",
    },
    caseStudy: {
      backLabel: "Back to projects",
      nextLabel: "Next project",
      atAGlanceLabel: "At a glance",
      techUsedLabel: "Tech used",
      linksLabel: "Links",
      liveSiteLabel: "Live site",
      privateBadgeLabel: "Private project · Ask me for a demo",
      askDemoLabel: "Ask for a demo",
      repoLabel: "GitHub repository",
      profileLabel: "GitHub profile",
      problemHeading: "The problem",
      solutionHeading: "What I built",
      resultHeading: "The result",
      metricsHeading: "Key numbers",
      technicalHeading: "Technical details",
      technicalEyebrow: "For engineers",
      tocLabel: "On this page",
    },
    notFound: {
      code: "404 · Page not found",
      title: "This page doesn't exist.",
      emphasis: "doesn't exist.",
      description:
        "The link may be broken, or the page may have moved. You can go back home or look at my projects.",
      homeLabel: "Back to home",
      projectsLabel: "See my projects",
    },
  },

  projects: [
    {
      id: "askcore",
      slug: "askcore",
      number: "01",
      title: "Askcore",
      subtitle: "An AI assistant for company data and documents",
      badge: "Work project · Qrious Tech Team",
      summary:
        "Ask a question in plain English and get an answer from your company's databases, files and Google Drive.",
      problem:
        "A company's data is spread out. Some is in databases, and some is in PDFs, Word files, spreadsheets, web pages and Google Drive. Non-technical staff had to ask an engineer to write database queries (SQL) for them. Regular AI chatbots can also make up numbers or run unsafe queries.",
      solution:
        "I built an assistant that reads a question and decides where to look: the database or the documents. For database questions, it writes a query, checks that it is safe and read-only, and fixes its own mistakes. For document questions, it searches the files and shows where each answer came from. It also remembers answers to repeated questions, so it does not need to call the AI model again.",
      result:
        "People get answers without waiting for an engineer. Answers come from real data, not guesses, and database access is read-only. Answers appear as text, tables or charts, and document answers show their sources.",
      technicalDetails: [
        "Questions are checked against a 2-tier semantic cache (Redis and pgvector) before any AI model is called.",
        "A LangGraph ReAct agent chooses between database tools and document search, with organization-scoped safety checks.",
        "Database questions use pgvector schema retrieval, AST-validated read-only SQL, and up to 2 self-correction retries.",
        "Document questions use hybrid search (vector and GIN full-text), merged with Reciprocal Rank Fusion.",
        "Celery and Redis index PDF, Word, Excel, HTML, and Google Drive files in the background.",
        "The stack uses Next.js, NestJS, and an async FastAPI engine with PostgreSQL and AsyncPG.",
      ],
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
      subtitle: "AI data migration that keeps your data private",
      badge: "Work project · Qrious Tech Team",
      summary:
        "Combine data from different databases into one, without private records or passwords ever leaving the customer's network.",
      problem:
        "Companies often need to merge data from several kinds of databases, such as PostgreSQL, MySQL, MongoDB, Oracle and Microsoft SQL Server. This usually takes weeks of fragile custom scripts. Strict privacy rules also mean they cannot send customer records or database passwords to outside cloud tools.",
      solution:
        "I split the system in two. The cloud part only sees the structure of the data, such as table and column names, never the data itself. It uses AI to draft a step-by-step migration plan and checks the plan for errors. A person reviews and approves it. Then a small program running inside the customer's own network moves the data and reports live progress back to the web app.",
      result:
        "Private records and database passwords stay inside the customer's network. Engineers can see and edit the plan visually, watch progress live, and recover from failures automatically.",
      technicalDetails: [
        "A 9-node LangGraph StateGraph turns metadata-only catalogs into a typed TransformationPlanAST blueprint.",
        "Schema checks validate type casts and circular foreign-key cycles with up to 3 auto-correction loops.",
        "LangGraph interrupt() pauses execution so engineers can inspect and adjust the React Flow plan.",
        "A token-authenticated Docker agent runs inside the customer's private network across PostgreSQL, MySQL, MongoDB, Oracle, MSSQL, and files.",
        "Keyset pagination chunks, Polars transformations, disk-backed DuckDB staging merges, and two-phase Pre/Post DDL keep memory bounded.",
        "Monotonic checkpoints, SKIP LOCKED scheduling, WebSocket telemetry, and RecoveryRouter handle live tracking and self-healing replanning.",
      ],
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
      subtitle: "AI-assisted sales leads and price quotes",
      badge: "Featured project · Sales and quoting",
      summary:
        "Turns buyer inquiries from online marketplaces like IndiaMART into scored sales leads and ready-to-send PDF quotes.",
      problem:
        "Sales teams at manufacturing companies get messy inquiries from marketplaces like IndiaMART, a business-to-business (B2B) site in India, and other channels. Staff had to remove duplicate leads, judge which buyers were most urgent, look up product prices, and write itemized tax estimates by hand.",
      solution:
        "I built a web app that pulls in inquiries securely and removes duplicates. AI scores each lead and summarizes what the buyer wants. The app then matches the request to products in the catalog and drafts a quote and a reply for the salesperson. The salesperson can edit the quote and export a branded PDF.",
      result:
        "Sales teams no longer sort leads and build quotes by hand. Each inquiry arrives as a summary with an AI score and matched products. Tax is added at 18% GST (India's goods and services tax) for a print-ready PDF quote.",
      technicalDetails: [
        "IndiaMART CRM API sync encrypts tenant keys with Fernet and removes duplicates by query ID or phone and product.",
        "LangChain with Gemini 2.5 Flash scores buyer intent from 0 to 100 and extracts structured JSON requirements.",
        "Each AI request logs token usage, estimated cost, confidence score, and latency in PostgreSQL.",
        "Deterministic keyword matching weights requested product names twice as high as inquiry text and computes 18% GST totals.",
        "Sales reps edit QT draft quotes in a Command-K Next.js builder and save custom specs as reusable variations.",
        "HTML and Tailwind templates support line-item loops and export CGST/SGST/IGST print-ready PDF quotes.",
      ],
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
      category: "AI and AI agents",
      description:
        "Building AI that can look up information, use tools and complete multi-step tasks on its own.",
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
      category: "Frontend",
      description:
        "The parts of an app that people see and use, built to be fast and to show AI answers as they are written.",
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
      category: "Backend and APIs",
      description:
        "The servers behind the app: fast data connections (APIs), live updates and background jobs that do not slow users down.",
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
      category: "Databases and search",
      description:
        "Storing data and searching it by meaning as well as by keywords.",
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
      category: "Deployment and tools",
      description:
        "Packaging apps with Docker, automating releases and running them reliably online.",
      items: ["Docker", "Git", "GitHub", "Postman", "Vercel", "Render", "CI/CD"],
    },
  ] satisfies SkillGroup[],

  timeline: [
    {
      id: "qrious-tech",
      period: "Nov 2025 – Present",
      role: "AI and Software Engineer",
      organization: "Qrious Tech Team",
      type: "Experience",
      locationOrMeta: "AI and full-stack work",
      summary:
        "I build AI products for companies, from first prototype to a live release.",
      highlights: [
        "Built Askcore, an AI assistant that answers questions from company databases and documents, and keeps each company's data separate.",
        "Designed Shiftly, a data migration platform that runs inside the customer's network and reports live progress.",
      ],
      tech: [
        "LangGraph",
        "FastAPI",
        "Next.js",
        "PostgreSQL",
        "Docker",
        "Celery",
        "Redis",
        "Polars",
        "DuckDB",
      ],
    },
    {
      id: "darshan-university",
      period: "2022 – 2026",
      role: "Bachelor of Technology (B.Tech), Computer Science and Engineering",
      organization: "Darshan University",
      type: "Education",
      locationOrMeta: "Grade average (CGPA) 8.00",
      summary: "I studied software engineering, databases and applied AI.",
      highlights: [
        "Used my coursework to build business automation tools and AI agent prototypes.",
      ],
    },
  ] satisfies ExperienceItem[],
};
