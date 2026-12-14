"use client";

import { useState, ViewTransition } from "react";
import Link from "next/link";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { ProjectArchitectureDiagram } from "@/components/diagrams/ProjectArchitectureDiagram";

interface ProjectsIndexProps {
  projects: ProjectItem[];
}

export function ProjectsIndex({ projects }: ProjectsIndexProps) {
  const [activeSlug, setActiveSlug] = useState<string | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const { actionLabel } = PORTFOLIO_DATA.sections.work;

  return (
    <>
      {/* Desktop: Editorial Index Rows */}
      <div
        className="hidden border-t border-line md:block"
        onMouseLeave={() => setActiveSlug(null)}
      >
        {projects.map((project) => {
          const isExpanded = activeSlug === project.slug;
          const isDimmed = activeSlug !== null && !isExpanded;
          const topStack = project.techStack.slice(0, 3);

          return (
            <article
              key={project.id}
              onMouseEnter={() => setActiveSlug(project.slug)}
              onFocusCapture={() => setActiveSlug(project.slug)}
              onBlurCapture={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget)) {
                  setActiveSlug((prev) =>
                    prev === project.slug ? null : prev
                  );
                }
              }}
              className={`border-b border-line transition-opacity duration-300 ${
                isDimmed ? "opacity-40" : "opacity-100"
              }`}
            >
              <Link
                href={`/projects/${project.slug}`}
                transitionTypes={["nav-forward"]}
                className="group block py-8 focus-visible:outline-offset-[-4px]"
              >
                <div className="grid grid-cols-12 items-center gap-4">
                  {/* Huge Mono Number */}
                  <span className="col-span-1 font-mono text-2xl font-medium text-muted transition-colors group-hover:text-accent group-focus-visible:text-accent lg:text-3xl">
                    {project.number}
                  </span>

                  {/* Very Large Title */}
                  <div className="col-span-5 pr-4">
                    <h3 className="text-display-project font-semibold text-ink transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1.5 group-focus-visible:translate-x-1.5">
                      {project.title}
                    </h3>
                  </div>

                  {/* Badge Chip */}
                  <div className="col-span-3">
                    <span className="inline-flex items-center rounded-full border border-line bg-surface px-3 py-1 font-mono text-[11px] text-muted">
                      {project.badge}
                    </span>
                  </div>

                  {/* Top 3 Stack Items + Arrow */}
                  <div className="col-span-3 flex items-center justify-end gap-3">
                    <div className="hidden flex-wrap justify-end gap-1.5 xl:flex">
                      {topStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-line bg-surface-2 px-2.5 py-0.5 font-mono text-[11px] text-ink"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <span
                      aria-hidden="true"
                      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line bg-surface text-ink transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-accent-ink group-focus-visible:border-accent group-focus-visible:bg-accent group-focus-visible:text-accent-ink"
                    >
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </div>

                {/* Expanded Preview on Hover or Keyboard Focus */}
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <m.div
                      initial={
                        shouldReduceMotion
                          ? { opacity: 1 }
                          : { opacity: 0, height: 0 }
                      }
                      animate={{ opacity: 1, height: "auto" }}
                      exit={
                        shouldReduceMotion
                          ? { opacity: 0 }
                          : { opacity: 0, height: 0 }
                      }
                      transition={{
                        duration: shouldReduceMotion ? 0 : 0.32,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="overflow-hidden"
                    >
                      <div className="mt-6 grid grid-cols-12 items-center gap-6 pt-2">
                        <div className="col-span-5 col-start-2 space-y-3 pr-4">
                          <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
                            {project.subtitle}
                          </p>
                          <p className="text-base leading-relaxed text-muted">
                            {project.summary}
                          </p>
                          <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.14em] text-ink">
                            {actionLabel}
                            <ArrowUpRight className="h-3.5 w-3.5 text-accent" />
                          </span>
                        </div>

                        <div className="col-span-6">
                          <ViewTransition
                            name={`project-cover-${project.slug}`}
                            share="morph"
                            default="none"
                          >
                            <ProjectArchitectureDiagram
                              project={project}
                              compact
                            />
                          </ViewTransition>
                        </div>
                      </div>
                    </m.div>
                  )}
                </AnimatePresence>
              </Link>
            </article>
          );
        })}
      </div>

      {/* Mobile: Stacked Cards with Cover Diagram Thumbnail on Top */}
      <div className="grid grid-cols-1 gap-6 md:hidden">
        {projects.map((project) => (
          <article
            key={project.id}
            className="overflow-hidden rounded-3xl border border-line bg-surface"
          >
            <Link
              href={`/projects/${project.slug}`}
              transitionTypes={["nav-forward"]}
              className="block p-4"
            >
              <ProjectArchitectureDiagram project={project} compact />

              <div className="mt-4 space-y-3 px-1 pb-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-accent">
                    {project.number}
                  </span>
                  <span className="rounded-full border border-line bg-surface-2 px-2.5 py-0.5 font-mono text-[11px] text-muted">
                    {project.badge}
                  </span>
                </div>

                <h3 className="text-2xl font-semibold tracking-tight text-ink">
                  {project.title}
                </h3>

                <p className="text-sm leading-relaxed text-muted">
                  {project.summary}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-line bg-bg px-2.5 py-0.5 font-mono text-[11px] text-ink"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <span className="inline-flex min-h-[44px] items-center gap-1 font-mono text-xs uppercase tracking-wider text-accent">
                    {actionLabel}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </>
  );
}
