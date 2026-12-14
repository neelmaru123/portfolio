"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { DeveloperMascot } from "@/components/Mascot";
import { GitHubIcon, LinkedInIcon, XIcon } from "@/components/BrandIcons";

export function Hero() {
  const { profile } = PORTFOLIO_DATA;
  const shouldReduceMotion = useReducedMotion();

  const fadeUp = (delay = 0) =>
    shouldReduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: {
            duration: 0.5,
            delay,
            ease: [0.22, 1, 0.36, 1] as const,
          },
        };

  return (
    <section className="relative overflow-hidden border-b border-[#E6E4DD] pt-10 pb-16 sm:pt-16 sm:pb-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Top availability pill */}
        <motion.div {...fadeUp(0)} className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E6E4DD] bg-white px-3.5 py-1.5 text-xs font-medium text-slate-700 shadow-2xs">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span>{profile.availability}</span>
          </div>

          <span className="font-mono text-xs uppercase tracking-wider text-slate-500">
            RAG · Autonomous Agents · Full-Stack
          </span>
        </motion.div>

        {/* Main Hero Grid: Typography left/main, Single Photo + Mascot right */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Copy & CTAs */}
          <div className="lg:col-span-7">
            <motion.div {...fadeUp(0.06)}>
              <h1 className="text-4xl font-bold tracking-tight text-slate-950 sm:text-6xl lg:text-[4rem] lg:leading-[1.06]">
                {profile.headlinePrimary}
                <span className="mt-1 block font-medium text-slate-500">
                  {profile.headlineSecondary}
                </span>
              </h1>
            </motion.div>

            <motion.p
              {...fadeUp(0.14)}
              className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg"
            >
              {profile.heroSummary}
            </motion.p>

            {/* Primary CTAs */}
            <motion.div
              {...fadeUp(0.22)}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-full bg-indigo-700 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-indigo-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-700"
              >
                <span>View Projects</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>

              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full border border-[#D8D5CC] bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition-all hover:border-slate-400 hover:bg-[#F3F1EB]"
              >
                <span>View Resume</span>
                <ArrowUpRight className="h-4 w-4 text-slate-500 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-slate-900" />
              </a>
            </motion.div>

            {/* Quick Social Links */}
            <motion.div
              {...fadeUp(0.28)}
              className="mt-8 flex items-center gap-3 pt-2"
            >
              <span className="font-mono text-xs uppercase tracking-wider text-slate-400">
                Connect
              </span>
              <span className="h-px w-6 bg-[#E6E4DD]" />
              <div className="flex items-center gap-2">
                <a
                  href={profile.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E6E4DD] bg-white text-slate-600 transition-colors hover:border-indigo-300 hover:text-indigo-700"
                >
                  <LinkedInIcon className="h-4 w-4" />
                </a>
                <a
                  href={profile.socials.x}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="X (Twitter) profile"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E6E4DD] bg-white text-slate-600 transition-colors hover:border-indigo-300 hover:text-indigo-700"
                >
                  <XIcon className="h-3.5 w-3.5" />
                </a>
                <a
                  href={profile.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E6E4DD] bg-white text-slate-600 transition-colors hover:border-indigo-300 hover:text-indigo-700"
                >
                  <GitHubIcon className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right: Single Real Profile Photo + Waving Mascot tucked neatly in the corner */}
          <motion.div
            {...fadeUp(0.16)}
            className="relative mx-auto w-full max-w-[340px] sm:max-w-[370px] lg:col-span-5 lg:ml-auto"
          >
            {/* Soft warm backdrop card */}
            <div className="relative rounded-3xl border border-[#E6E4DD] bg-white p-3 shadow-sm">
              <div className="relative aspect-[4/4.6] w-full overflow-hidden rounded-2xl bg-[#F3F1EB]">
                <Image
                  src={profile.profileImage}
                  alt={`${profile.name} — ${profile.role}`}
                  fill
                  priority
                  sizes="(max-width: 768px) 340px, 370px"
                  className="object-cover"
                />
              </div>

              {/* Clean bottom metadata bar under photo */}
              <div className="mt-3 flex items-center justify-between px-1.5 pb-1">
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    {profile.name}
                  </p>
                  <p className="text-xs text-slate-500">
                    Qrious Tech Team · AI / Software Engineer
                  </p>
                </div>
                <span className="rounded-full bg-[#F3F1EB] px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700">
                  B.Tech CSE
                </span>
              </div>
            </div>

            {/* Waving Mascot tucked neatly in the bottom-right / top-right corner */}
            <div className="pointer-events-none absolute -right-4 -bottom-6 z-20 h-28 w-28 sm:-right-8 sm:-bottom-7 sm:h-32 sm:w-32">
              <DeveloperMascot variant="waving" className="h-full w-full drop-shadow-sm" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
