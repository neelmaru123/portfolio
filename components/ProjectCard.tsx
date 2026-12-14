"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Lightbulb,
} from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";
import { DeveloperMascot } from "@/components/Mascot";
import { GitHubIcon } from "@/components/BrandIcons";

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const shouldReduceMotion = useReducedMotion();
  const [demoNotice, setDemoNotice] = useState(false);
  const hasLiveDemo = project.demoUrl.trim().startsWith("http");

  const handleDemoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!hasLiveDemo) {
      e.preventDefault();
      setDemoNotice(true);
      setTimeout(() => setDemoNotice(false), 3500);
    }
  };

  return (
    <motion.article
      initial={shouldReduceMotion ? undefined : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{
        duration: 0.45,
        delay: index * 0.06,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group relative rounded-3xl border border-[#E6E4DD] bg-white p-6 shadow-2xs transition-colors hover:border-[#CFCBC0] sm:p-8 lg:p-10"
    >
      {/* Top Header: Number, Badge, Title, Links */}
      <div className="flex flex-col justify-between gap-4 border-b border-[#EFECE5] pb-6 md:flex-row md:items-start">
        <div className="max-w-2xl">
          <div className="mb-3 flex flex-wrap items-center gap-2.5">
            <span className="font-mono text-xs font-semibold text-indigo-700">
              {project.number}
            </span>
            <span className="h-1 w-1 rounded-full bg-slate-300" />
            <span className="rounded-full bg-[#F3F1EB] px-3 py-1 text-xs font-medium text-slate-700">
              {project.badge}
            </span>
          </div>

          <h3 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
            {project.title}
          </h3>
          <p className="mt-1 text-sm font-medium text-slate-500">
            {project.subtitle}
          </p>
          <p className="mt-3 text-base leading-relaxed text-slate-700">
            {project.oneLiner}
          </p>
        </div>

        {/* Action Links */}
        <div className="flex shrink-0 flex-wrap items-center gap-2.5 pt-1">
          <a
            href={hasLiveDemo ? project.demoUrl : "#contact"}
            target={hasLiveDemo ? "_blank" : undefined}
            rel={hasLiveDemo ? "noopener noreferrer" : undefined}
            onClick={handleDemoClick}
            title={
              hasLiveDemo
                ? `Open ${project.title} live demo`
                : "Private/Internal production system — add demoUrl in data/portfolio.ts or request a walkthrough"
            }
            className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-indigo-700"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            <span>Live Demo</span>
          </a>

          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#D8D5CC] bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-slate-400 hover:bg-[#F3F1EB]"
          >
            <GitHubIcon className="h-3.5 w-3.5" />
            <span>GitHub</span>
            <ArrowUpRight className="h-3 w-3 text-slate-400" />
          </a>
        </div>
      </div>

      {/* Inline gentle notice when demoUrl placeholder hasn't been filled yet */}
      {demoNotice && (
        <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-2.5 text-xs text-amber-900">
          Built as a production system—add your live demo link in{" "}
          <code className="rounded bg-amber-100 px-1 py-0.5 font-mono">
            data/portfolio.ts
          </code>{" "}
          or{" "}
          <a href="#contact" className="font-semibold underline">
            reach out for a live walkthrough
          </a>
          .
        </div>
      )}

      {/* Three Plain-English Proof of Work Blocks */}
      <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* 1. The Problem */}
        <div className="rounded-2xl border border-[#EFECE5] bg-[#FAF9F6] p-5 lg:col-span-4">
          <div className="mb-2.5 flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-md bg-rose-50 text-rose-600">
              <AlertCircle className="h-3.5 w-3.5" />
            </span>
            <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-700">
              The Problem
            </h4>
          </div>
          <p className="text-sm leading-relaxed text-slate-600">
            {project.problem}
          </p>
        </div>

        {/* 2. The Idea (paired subtly with <DeveloperMascot variant="idea" />) */}
        <div className="relative overflow-hidden rounded-2xl border border-indigo-100 bg-indigo-50/45 p-5 lg:col-span-5">
          <div className="mb-2.5 flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-md bg-amber-100 text-amber-700">
              <Lightbulb className="h-3.5 w-3.5" />
            </span>
            <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-indigo-950">
              The Idea
            </h4>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
            <p className="flex-1 text-sm leading-relaxed text-slate-700">
              {project.idea}
            </p>
            <div className="shrink-0 self-end sm:self-center">
              <DeveloperMascot
                variant="idea"
                className="h-20 w-20 sm:h-24 sm:w-24"
              />
            </div>
          </div>
        </div>

        {/* 3. The Impact */}
        <div className="rounded-2xl border border-emerald-100 bg-emerald-50/45 p-5 lg:col-span-3">
          <div className="mb-2.5 flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-md bg-emerald-100 text-emerald-700">
              <CheckCircle2 className="h-3.5 w-3.5" />
            </span>
            <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-950">
              The Impact
            </h4>
          </div>
          <p className="text-sm leading-relaxed text-slate-700">
            {project.impact}
          </p>
        </div>
      </div>

      {/* Tech Stack Pills */}
      <div className="mt-6 flex flex-wrap items-center gap-2 pt-1">
        <span className="mr-1 font-mono text-[11px] uppercase tracking-wider text-slate-400">
          Stack
        </span>
        {project.techStack.map((tech) => (
          <span
            key={tech}
            className="rounded-full border border-[#E6E4DD] bg-[#FAF9F6] px-3 py-1 text-xs font-medium text-slate-700"
          >
            {tech}
          </span>
        ))}
      </div>
    </motion.article>
  );
}
