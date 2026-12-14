"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Briefcase, GraduationCap } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export function ExperienceSection() {
  const { timeline } = PORTFOLIO_DATA;
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="experience"
      className="scroll-mt-20 border-b border-[#E6E4DD] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Header */}
        <motion.div
          initial={shouldReduceMotion ? undefined : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.45 }}
          className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end"
        >
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-indigo-700">
              03 / Background
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              Experience &amp; Education
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-slate-600 sm:text-base">
            From computer science fundamentals to building and shipping
            production AI software.
          </p>
        </motion.div>

        {/* Compact Timeline */}
        <div className="relative space-y-6 before:absolute before:top-2 before:bottom-2 before:left-[19px] before:w-px before:bg-[#E6E4DD] sm:before:left-[23px]">
          {timeline.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={shouldReduceMotion ? undefined : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="relative pl-12 sm:pl-16"
            >
              {/* Timeline node icon */}
              <div className="absolute top-6 left-0 flex h-10 w-10 items-center justify-center rounded-full border border-[#E6E4DD] bg-white text-indigo-700 shadow-2xs sm:h-12 sm:w-12">
                {item.type === "Experience" ? (
                  <Briefcase className="h-4 w-4 sm:h-5 sm:w-5" />
                ) : (
                  <GraduationCap className="h-4 w-4 sm:h-5 sm:w-5" />
                )}
              </div>

              {/* Card */}
              <div className="rounded-2xl border border-[#E6E4DD] bg-white p-6 shadow-2xs sm:p-7">
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                  <div>
                    <span className="inline-block rounded-full bg-[#F3F1EB] px-2.5 py-0.5 font-mono text-[11px] font-medium text-slate-700">
                      {item.type}
                    </span>
                    <h3 className="mt-2 text-lg font-bold text-slate-950 sm:text-xl">
                      {item.role}
                    </h3>
                    <p className="text-sm font-medium text-indigo-700">
                      {item.organization}
                    </p>
                  </div>

                  <div className="text-left sm:text-right">
                    <p className="font-mono text-sm font-semibold tabular-nums text-slate-900">
                      {item.period}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500">
                      {item.locationOrMeta}
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-600">
                  {item.summary}
                </p>

                <ul className="mt-4 space-y-2 border-t border-[#EFECE5] pt-4">
                  {item.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-600" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
