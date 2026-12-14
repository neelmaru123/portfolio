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
  const { profile, sections } = PORTFOLIO_DATA;
  const resumeSuffix = isValidUrl(profile.resumeUrl)
    ? " My resume is linked at the top of the page."
    : "";

  return sections.ask.answers.map((item) => {
    if (item.id === "contact") {
      return {
        id: item.id,
        label: item.label,
        answer: `The easiest way is email: ${profile.socials.email}. You can also message me on LinkedIn or see my code on GitHub.${resumeSuffix}`,
        sources: item.sources,
      };
    }

    return item;
  });
}
