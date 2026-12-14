"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { Bot, Database, Layout, Server, Wrench } from "lucide-react";
import { PORTFOLIO_DATA, type ProjectItem, type SkillGroup } from "@/data/portfolio";
import { getProjectsForSkill } from "@/lib/portfolio-utils";

interface SkillsBentoProps {
  skillGroups: SkillGroup[];
  projects: ProjectItem[];
}

const GROUP_ICONS: Record<string, ReactNode> = {
  "ai-agents": <Bot className="h-4 w-4 text-accent" />,
  frontend: <Layout className="h-4 w-4 text-accent" />,
  backend: <Server className="h-4 w-4 text-accent" />,
  databases: <Database className="h-4 w-4 text-accent" />,
  devops: <Wrench className="h-4 w-4 text-accent" />,
};

const BENTO_SPAN_CLASSES: Record<string, string> = {
  "ai-agents": "md:col-span-2 lg:col-span-7",
  frontend: "lg:col-span-5",
  backend: "lg:col-span-5",
  databases: "lg:col-span-4",
  devops: "lg:col-span-3",
};

export function SkillsBento({ skillGroups, projects }: SkillsBentoProps) {
  const [activeSkill, setActiveSkill] = useState<string | null>(null);
  const [locked, setLocked] = useState(false);
  const { skills: skillsText } = PORTFOLIO_DATA.sections;

  const matchedProjects = activeSkill
    ? getProjectsForSkill(activeSkill, projects)
    : [];
  const matchedProjectIds = new Set(matchedProjects.map((p) => p.id));

  const handleActivate = (skill: string) => {
    setActiveSkill(skill);
    setLocked(false);
  };

  const handleToggle = (skill: string) => {
    if (locked && activeSkill === skill) {
      setActiveSkill(null);
      setLocked(false);
    } else {
      setActiveSkill(skill);
      setLocked(true);
    }
  };

  return (
    <div
      className="space-y-6"
      onMouseLeave={() => {
        if (!locked) setActiveSkill(null);
      }}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget) && !locked) {
          setActiveSkill(null);
        }
      }}
    >
      {/* Interactive Cross-Highlight Project Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-surface px-4 py-3">
        <span className="font-mono text-xs text-muted">
          {activeSkill ? (
            <>
              {skillsText.filteringPrefix}{" "}
              <span className="font-semibold text-accent">{activeSkill}</span>
              {locked ? ` ${skillsText.pinnedHint}` : ""}
            </>
          ) : (
            skillsText.helper
          )}
        </span>

        <div className="flex flex-wrap items-center gap-2">
          {projects.map((project) => {
            const isMatched =
              activeSkill !== null && matchedProjectIds.has(project.id);
            const isDimmed =
              activeSkill !== null &&
              matchedProjects.length > 0 &&
              !isMatched;

            return (
              <Link
                key={project.id}
                href={`/projects/${project.slug}`}
                className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] transition-all ${
                  isMatched
                    ? "border-accent bg-accent text-accent-ink font-semibold"
                    : isDimmed
                      ? "border-line bg-bg text-muted opacity-40"
                      : "border-line bg-surface-2 text-ink hover:border-line-strong"
                }`}
              >
                <span>{project.number}</span>
                <span>{project.title}</span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* 5-Cell Bento Grid */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12">
        {skillGroups.map((group) => {
          const spanClass = BENTO_SPAN_CLASSES[group.id] ?? "lg:col-span-4";
          const activeInGroup =
            activeSkill !== null && group.items.includes(activeSkill);

          return (
            <div
              key={group.id}
              className={`flex flex-col justify-between rounded-3xl border bg-surface p-6 transition-colors sm:p-7 ${
                activeInGroup ? "border-accent/60" : "border-line"
              } ${spanClass}`}
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-[var(--accent-soft)]">
                      {GROUP_ICONS[group.id] ?? (
                        <Wrench className="h-4 w-4 text-accent" />
                      )}
                    </span>
                    <h3 className="text-lg font-semibold tracking-tight text-ink">
                      {group.category}
                    </h3>
                  </div>

                  <span className="shrink-0 whitespace-nowrap font-mono text-[11px] text-muted">
                    {group.items.length} tools
                  </span>
                </div>

                <p className="mt-3 text-xs leading-relaxed text-muted sm:text-sm">
                  {group.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((skill) => {
                    const isSelected = activeSkill === skill;
                    const skillMatches = getProjectsForSkill(skill, projects);
                    const sharesMatchedProject =
                      activeSkill !== null &&
                      matchedProjects.length > 0 &&
                      skillMatches.some((p) => matchedProjectIds.has(p.id));
                    const isQuiet =
                      activeSkill !== null &&
                      !isSelected &&
                      !sharesMatchedProject;

                    return (
                      <button
                        key={skill}
                        type="button"
                        aria-pressed={isSelected}
                        onMouseEnter={() => handleActivate(skill)}
                        onFocus={() => handleActivate(skill)}
                        onClick={() => handleToggle(skill)}
                        className={`min-h-[38px] rounded-full border px-3 py-1.5 text-xs font-medium transition-all sm:min-h-0 sm:py-1 ${
                          isSelected
                            ? "border-accent bg-accent text-accent-ink font-semibold"
                            : sharesMatchedProject
                              ? "border-line-strong bg-surface-2 text-ink"
                              : isQuiet
                                ? "border-line bg-bg text-muted opacity-40"
                                : "border-line bg-surface-2 text-ink hover:border-line-strong"
                        }`}
                      >
                        {skill}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Cell Footer: "Used in: …" when a skill in this cell is active */}
              {activeInGroup && activeSkill && (
                <div className="mt-5 border-t border-line pt-3 font-mono text-xs text-muted">
                  {matchedProjects.length > 0 ? (
                    <p>
                      <span className="text-accent">{skillsText.usedInLabel}</span>{" "}
                      {matchedProjects.map((project, idx) => (
                        <span key={project.id}>
                          <Link
                            href={`/projects/${project.slug}`}
                            className="text-ink underline decoration-accent/60 underline-offset-4 hover:text-accent"
                          >
                            {project.title}
                          </Link>
                          {idx < matchedProjects.length - 1 ? ", " : ""}
                        </span>
                      ))}
                    </p>
                  ) : (
                    <p>
                      <span className="text-accent">{skillsText.otherToolsLabel}</span>{" "}
                      {skillsText.emptyFallback}
                    </p>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
