"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { ProjectCard } from "@/components/ProjectCard";

export function ProjectsSection() {
  const { projects } = PORTFOLIO_DATA;
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="projects"
      className="scroll-mt-20 border-b border-[#E6E4DD] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Header */}
        <motion.div
          initial={shouldReduceMotion ? undefined : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.45 }}
          className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end"
        >
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-indigo-700">
              01 / Proof of Work
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              Selected AI Systems &amp; Products
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-slate-600 sm:text-base">
            Every system broken down into plain English: what was broken, what I
            designed to fix it, and the real-world outcome.
          </p>
        </motion.div>

        {/* Project Cards */}
        <div className="flex flex-col gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
