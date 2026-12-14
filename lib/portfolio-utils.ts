import { PORTFOLIO_DATA, type ProjectItem } from "@/data/portfolio";

let warnedInvalidResume = false;

export function isValidUrl(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed || trimmed.includes("[") || trimmed.includes("]")) {
    return false;
  }

  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

export function warnInvalidResumeUrl(url: string): void {
  if (
    process.env.NODE_ENV === "development" &&
    !warnedInvalidResume &&
    !isValidUrl(url)
  ) {
    warnedInvalidResume = true;
    console.warn(
      "[portfolio] RESUME_URL is not a valid http(s) URL. Resume buttons are hidden until data/portfolio.ts is updated."
    );
  }
}

export function isBareProfileUrl(url: string): boolean {
  if (!isValidUrl(url)) return false;
  try {
    const parsed = new URL(url);
    const segments = parsed.pathname.split("/").filter(Boolean);
    return segments.length <= 1;
  } catch {
    return false;
  }
}

export function isPlaceholderXUrl(url: string): boolean {
  if (!isValidUrl(url)) return true;
  try {
    const parsed = new URL(url);
    const host = parsed.hostname.replace(/^www\./, "").toLowerCase();
    const isXHost = host === "x.com" || host === "twitter.com";
    const segments = parsed.pathname.split("/").filter(Boolean);
    return isXHost && segments.length === 0;
  } catch {
    return true;
  }
}

export function getSiteUrl(): string {
  const envUrl =
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : undefined) ??
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : undefined);

  if (envUrl && isValidUrl(envUrl)) {
    return envUrl.replace(/\/+$/, "");
  }

  return "http://localhost:3000";
}

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PORTFOLIO_DATA.projects.find((project) => project.slug === slug);
}

export function getNextProject(slug: string): ProjectItem {
  const projects = PORTFOLIO_DATA.projects;
  const currentIndex = projects.findIndex((project) => project.slug === slug);
  if (currentIndex === -1) {
    return projects[0];
  }
  return projects[(currentIndex + 1) % projects.length];
}

const SKILL_MATCH_ALIASES: Record<string, string[]> = {
  "postgresql (pgvector)": ["postgresql (pgvector)", "postgresql", "pgvector"],
  "autonomous agents": ["autonomous agents", "ai agents"],
  "rag architectures": ["langchain", "llamaindex", "postgresql (pgvector)"],
  "vector embeddings": ["postgresql (pgvector)"],
  "background task queues": ["celery", "redis"],
  "rest apis": ["fastapi", "node.js"],
};

function normalizeTechName(value: string): string {
  return value.trim().toLowerCase();
}

export function getProjectsForSkill(
  skillName: string,
  projects: readonly ProjectItem[] = PORTFOLIO_DATA.projects
): ProjectItem[] {
  const normalizedSkill = normalizeTechName(skillName);
  const candidateTokens = new Set<string>([
    normalizedSkill,
    ...(SKILL_MATCH_ALIASES[normalizedSkill] ?? []),
  ]);

  return projects.filter((project) =>
    project.techStack.some((tech) => {
      const normalizedTech = normalizeTechName(tech);
      if (candidateTokens.has(normalizedTech)) return true;

      if (normalizedSkill === "postgresql (pgvector)") {
        return normalizedTech.includes("postgresql");
      }
      return false;
    })
  );
}

export interface AskSource {
  label: string;
  href: string;
}

export interface AskQuestionItem {
  id: string;
  label: string;
  answer: string;
  sources: AskSource[];
}

export function getAskQuestions(): AskQuestionItem[] {
  const { profile, projects, skillGroups, timeline } = PORTFOLIO_DATA;
  const currentExp = timeline.find((item) => item.type === "Experience");
  const edu = timeline.find((item) => item.type === "Education");
  const aiSkills =
    skillGroups.find((g) => g.id === "ai-agents")?.items.slice(0, 6).join(", ") ??
    "";
  const stackSummary = skillGroups
    .map((group) => `${group.category}: ${group.items.slice(0, 4).join(", ")}`)
    .join(" · ");

  const strongest = projects[0];
  const migration = projects[1];
  const quoteEngine = projects[2];

  return [
    {
      id: "built",
      label: "What have you built?",
      answer: `I have built three production-focused AI systems: ${strongest.title} (${strongest.oneLiner}), ${migration.title} (${migration.oneLiner}), and ${quoteEngine.title} (${quoteEngine.oneLiner})`,
      sources: projects.map((p) => ({
        label: `projects/${p.slug}`,
        href: `/projects/${p.slug}`,
      })),
    },
    {
      id: "stack",
      label: "What's your stack?",
      answer: `${profile.specialtyLine}. Core AI tooling includes ${aiSkills}. Across the full stack: ${stackSummary}.`,
      sources: [
        { label: "skills/ai-agents", href: "/#skills" },
        { label: "skills/stack", href: "/#skills" },
      ],
    },
    {
      id: "strongest",
      label: "What's your strongest project?",
      answer: `${strongest.title} (${strongest.badge}): ${strongest.idea} ${strongest.impact}`,
      sources: [
        { label: `projects/${strongest.slug}`, href: `/projects/${strongest.slug}` },
        ...(currentExp
          ? [{ label: `experience/${currentExp.id}`, href: "/#experience" }]
          : []),
      ],
    },
    {
      id: "availability",
      label: "Are you available?",
      answer: `${profile.availability}. Currently ${currentExp ? `${currentExp.role} at ${currentExp.organization} (${currentExp.period})` : profile.role}, based in ${profile.location}${edu ? `, with a ${edu.role} (${edu.locationOrMeta})` : ""}.`,
      sources: [
        { label: "profile/availability", href: "/#contact" },
        ...(currentExp
          ? [{ label: `experience/${currentExp.id}`, href: "/#experience" }]
          : []),
      ],
    },
    {
      id: "contact",
      label: "How do I contact you?",
      answer: `Email me directly at ${profile.socials.email} or connect via LinkedIn and GitHub. ${isValidUrl(profile.resumeUrl) ? "My resume is also linked in the header and contact section." : "A live walkthrough of private systems is available on request."}`,
      sources: [
        { label: "contact/email", href: `mailto:${profile.socials.email}` },
        { label: "contact/section", href: "/#contact" },
      ],
    },
  ];
}
