"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Bot,
  Database,
  Layout,
  Server,
  Wrench,
} from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { DeveloperMascot } from "@/components/Mascot";

const GROUP_ICONS: Record<string, React.ReactNode> = {
  "ai-agents": <Bot className="h-4 w-4 text-indigo-700" />,
  frontend: <Layout className="h-4 w-4 text-indigo-700" />,
  backend: <Server className="h-4 w-4 text-indigo-700" />,
  databases: <Database className="h-4 w-4 text-indigo-700" />,
  devops: <Wrench className="h-4 w-4 text-indigo-700" />,
};

export function SkillsSection() {
  const { skillGroups } = PORTFOLIO_DATA;
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="skills"
      className="scroll-mt-20 border-b border-[#E6E4DD] bg-[#F5F3ED]/60 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Sticky Column: Heading + Coding Mascot */}
          <motion.div
            initial={shouldReduceMotion ? undefined : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-4"
          >
            <div className="lg:sticky lg:top-24">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-indigo-700">
                02 / Toolbox
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                Skills &amp; Stack
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                The technologies I reach for to build low-latency RAG pipelines,
                autonomous agents, and fast full-stack products.
              </p>

              {/* Coding Mascot seated at desk */}
              <div className="mt-8 flex flex-col items-center rounded-3xl border border-[#E6E4DD] bg-white p-6 text-center shadow-2xs">
                <DeveloperMascot
                  variant="coding"
                  className="h-40 w-52 sm:h-44 sm:w-56"
                />
                <p className="mt-2 font-mono text-xs text-slate-500">
                  Shipping schemas, agents &amp; streaming UIs
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Grouped Skill Cards */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-8">
            {skillGroups.map((group, idx) => (
              <motion.div
                key={group.id}
                initial={shouldReduceMotion ? undefined : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className={`rounded-2xl border border-[#E6E4DD] bg-white p-6 shadow-2xs ${
                  idx === 0 ? "sm:col-span-2" : ""
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50">
                    {GROUP_ICONS[group.id] ?? (
                      <Wrench className="h-4 w-4 text-indigo-700" />
                    )}
                  </span>
                  <h3 className="text-base font-bold text-slate-950">
                    {group.category}
                  </h3>
                </div>

                <p className="mt-2 text-xs leading-relaxed text-slate-500">
                  {group.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-[#E6E4DD] bg-[#FAF9F6] px-2.5 py-1 text-xs font-medium text-slate-800 transition-colors hover:border-indigo-200 hover:bg-indigo-50/60"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
