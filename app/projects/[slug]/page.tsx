import { Suspense, ViewTransition } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  ExternalLink,
  Lock,
} from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import {
  getNextProject,
  getProjectBySlug,
  isBareProfileUrl,
  isValidUrl,
} from "@/lib/portfolio-utils";
import { GitHubIcon } from "@/components/BrandIcons";
import { CaseStudyToc, type TocItem } from "@/components/CaseStudyToc";
import { DiagramStepper } from "@/components/DiagramStepper";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { Chip } from "@/components/ui/Chip";

export function generateStaticParams() {
  return PORTFOLIO_DATA.projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: PORTFOLIO_DATA.sections.notFound.title,
      description: PORTFOLIO_DATA.sections.notFound.description,
    };
  }

  return {
    title: `${project.title}: ${project.subtitle}`,
    description: project.summary,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      type: "article",
      url: `/projects/${project.slug}`,
      title: `${project.title}: ${project.subtitle}`,
      description: project.summary,
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title}: ${project.subtitle}`,
      description: project.summary,
    },
  };
}

function CaseStudyFallback() {
  return (
    <div className="mx-auto w-full max-w-[1280px] px-5 pt-28 pb-24 sm:px-8 sm:pt-36 lg:px-10">
      <div className="h-6 w-44 rounded-full bg-surface-2" />
      <div className="mt-8 h-16 max-w-xl rounded-2xl bg-surface-2" />
      <div className="mt-4 h-7 max-w-lg rounded-xl bg-surface" />
      <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="h-80 rounded-3xl border border-line bg-surface lg:col-span-4" />
        <div className="h-96 rounded-3xl border border-line bg-surface lg:col-span-8" />
      </div>
    </div>
  );
}

async function CaseStudyContent({
  params,
}: Pick<PageProps<"/projects/[slug]">, "params">) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const { caseStudy } = PORTFOLIO_DATA.sections;
  const nextProject = getNextProject(project.slug);
  const hasLiveDemo = isValidUrl(project.demoUrl);
  const githubLabel = isBareProfileUrl(project.githubUrl)
    ? caseStudy.profileLabel
    : caseStudy.repoLabel;

  const hasMetrics = Boolean(project.metrics && project.metrics.length > 0);
  const hasDecisions = Boolean(
    project.decisions && project.decisions.length > 0
  );
  const hasTechnicalDetails = Boolean(
    project.technicalDetails.length > 0 || hasDecisions
  );

  const tocItems: TocItem[] = [
    { id: "problem", label: caseStudy.problemHeading },
    { id: "approach", label: caseStudy.solutionHeading },
    { id: "impact", label: caseStudy.resultHeading },
    ...(hasMetrics ? [{ id: "metrics", label: caseStudy.metricsHeading }] : []),
    ...(hasTechnicalDetails
      ? [{ id: "under-the-hood", label: caseStudy.technicalHeading }]
      : []),
  ];

  return (
    <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-10">
      {/* Back navigation */}
      <Link
        href="/#projects"
        transitionTypes={["nav-back"]}
        className="inline-flex min-h-[44px] items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-muted transition-colors hover:text-ink"
      >
        <ArrowLeft className="h-3.5 w-3.5 text-accent" />
        <span>{caseStudy.backLabel}</span>
      </Link>

      {/* Header */}
      <header className="mt-6 border-b border-line pb-10 sm:pb-14">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono text-sm font-semibold text-accent">
            {project.number}
          </span>
          <Chip variant="surface">{project.badge}</Chip>
        </div>

        <h1 className="text-display-hero mt-5 font-semibold text-ink">
          {project.title}
        </h1>
        <p className="mt-3 font-serif text-2xl italic text-muted sm:text-3xl">
          {project.subtitle}
        </p>
        <p className="mt-5 max-w-3xl text-base leading-relaxed text-ink sm:text-lg">
          {project.summary}
        </p>

        {/* Action buttons */}
        <div className="mt-8 flex flex-wrap items-center gap-3">
          {hasLiveDemo ? (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-accent-ink transition-opacity hover:opacity-90"
            >
              <ExternalLink className="h-4 w-4" />
              <span>{caseStudy.liveSiteLabel}</span>
            </a>
          ) : (
            <Link
              href="/#contact"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-line bg-surface px-4 py-2.5 text-xs font-medium text-muted transition-colors hover:border-accent hover:text-ink"
            >
              <Lock className="h-3.5 w-3.5 text-accent" />
              <span>{caseStudy.privateBadgeLabel}</span>
            </Link>
          )}

          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-line bg-surface px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-line-strong hover:bg-surface-2"
          >
            <GitHubIcon className="h-4 w-4" />
            <span>{githubLabel}</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-muted" />
          </a>
        </div>
      </header>

      {/* 12-Col Body: Sticky Sidebar + Story */}
      <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
        {/* Sticky "At a glance" sidebar */}
        <aside className="lg:col-span-4">
          <div className="space-y-6 rounded-3xl border border-line bg-surface p-6 lg:sticky lg:top-28">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                {caseStudy.atAGlanceLabel}
              </p>
              <p className="mt-2 text-sm font-semibold text-ink">
                {project.badge}
              </p>
            </div>

            <div className="border-t border-line pt-5">
              <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                {caseStudy.techUsedLabel}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {project.techStack.map((tech) => (
                  <Chip key={tech} variant="mono">
                    {tech}
                  </Chip>
                ))}
              </div>
            </div>

            <div className="border-t border-line pt-5">
              <p className="mb-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                {caseStudy.linksLabel}
              </p>
              <div className="flex flex-col gap-2 text-xs">
                {hasLiveDemo ? (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between rounded-xl border border-line bg-bg px-3 py-2 font-medium text-ink hover:border-accent"
                  >
                    <span>{caseStudy.liveSiteLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-accent" />
                  </a>
                ) : (
                  <Link
                    href="/#contact"
                    className="inline-flex items-center justify-between rounded-xl border border-line bg-bg px-3 py-2 font-medium text-muted hover:border-accent hover:text-ink"
                  >
                    <span>{caseStudy.askDemoLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-accent" />
                  </Link>
                )}

                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between rounded-xl border border-line bg-bg px-3 py-2 font-medium text-ink hover:border-accent"
                >
                  <span>{githubLabel}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-muted" />
                </a>
              </div>
            </div>

            <div className="hidden border-t border-line pt-5 lg:block">
              <CaseStudyToc items={tocItems} />
            </div>
          </div>
        </aside>

        {/* Main Narrative & Interactive Diagram */}
        <div className="space-y-14 lg:col-span-8">
          <section id="problem" className="scroll-mt-28">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
              01
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              {caseStudy.problemHeading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
              {project.problem}
            </p>
          </section>

          <section
            id="approach"
            className="scroll-mt-28 border-t border-line pt-12"
          >
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
              02
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              {caseStudy.solutionHeading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
              {project.solution}
            </p>

            <div className="mt-8">
              <ViewTransition
                name={`project-cover-${project.slug}`}
                share="morph"
                default="none"
              >
                <DiagramStepper project={project} />
              </ViewTransition>
            </div>
          </section>

          <section
            id="impact"
            className="scroll-mt-28 border-t border-line pt-12"
          >
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
              03
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              {caseStudy.resultHeading}
            </h2>
            <div className="mt-5 rounded-3xl border border-line bg-surface p-6 sm:p-8">
              <p className="text-base leading-relaxed text-ink sm:text-lg">
                {project.result}
              </p>
            </div>
          </section>

          {/* Optional Metrics — rendered ONLY when project.metrics has data */}
          {hasMetrics && project.metrics && (
            <section
              id="metrics"
              className="scroll-mt-28 border-t border-line pt-12"
            >
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
                04
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                {caseStudy.metricsHeading}
              </h2>
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {project.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-2xl border border-line bg-surface p-5"
                  >
                    <p className="font-mono text-2xl font-semibold text-accent">
                      {metric.value}
                    </p>
                    <p className="mt-1 text-xs text-muted">{metric.label}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Collapsible Technical Details (collapsed by default) */}
          {hasTechnicalDetails && (
            <section
              id="under-the-hood"
              className="scroll-mt-28 border-t border-line pt-12"
            >
              <details className="group rounded-3xl border border-line bg-surface p-6 sm:p-8">
                <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 [&::-webkit-details-marker]:hidden">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
                      {caseStudy.technicalEyebrow}
                    </p>
                    <h2 className="mt-1.5 text-xl font-semibold tracking-tight text-ink sm:text-2xl">
                      {caseStudy.technicalHeading}
                    </h2>
                  </div>

                  <span
                    aria-hidden="true"
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line bg-surface-2 text-muted transition-transform duration-200 group-open:rotate-180 group-hover:border-accent group-hover:text-ink"
                  >
                    <ChevronDown className="h-4 w-4" />
                  </span>
                </summary>

                <div className="mt-6 space-y-6 border-t border-line pt-6">
                  {project.technicalDetails.length > 0 && (
                    <ul className="space-y-3">
                      {project.technicalDetails.map((detail) => (
                        <li
                          key={detail}
                          className="flex items-start gap-3 text-sm leading-relaxed text-ink sm:text-base"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                          />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {hasDecisions && project.decisions && (
                    <div className="space-y-4 border-t border-line pt-5">
                      {project.decisions.map((decision) => (
                        <div
                          key={decision.title}
                          className="rounded-2xl border border-line bg-bg p-5"
                        >
                          <h3 className="text-base font-semibold text-ink">
                            {decision.title}
                          </h3>
                          <p className="mt-2 text-sm leading-relaxed text-muted">
                            {decision.body}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </details>
            </section>
          )}
        </div>
      </div>

      {/* Next Project Card */}
      <div className="mt-20 border-t border-line pt-12">
        <Link
          href={`/projects/${nextProject.slug}`}
          transitionTypes={["nav-forward"]}
          className="group block rounded-3xl border border-line bg-surface p-7 transition-colors hover:border-accent sm:p-10"
        >
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
                {caseStudy.nextLabel}
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink transition-colors group-hover:text-accent sm:text-4xl">
                {nextProject.title}
              </h2>
              <p className="mt-2 max-w-xl text-sm text-muted">
                {nextProject.summary}
              </p>
            </div>

            <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-line bg-surface-2 text-ink transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-accent-ink">
              <ArrowRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </span>
          </div>
        </Link>
      </div>
    </div>
  );
}

export default function ProjectCaseStudyPage({
  params,
}: PageProps<"/projects/[slug]">) {
  return (
    <div className="flex min-h-screen flex-col bg-bg text-ink">
      <Navbar />
      <main id="main-content" className="flex-1 pt-28 pb-16 sm:pt-36 sm:pb-24">
        <Suspense fallback={<CaseStudyFallback />}>
          <CaseStudyContent params={params} />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
