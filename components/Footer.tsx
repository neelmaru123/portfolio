"use client";

import React, { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon, XIcon } from "@/components/BrandIcons";

export function Footer() {
  const { profile } = PORTFOLIO_DATA;
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.socials.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard may be unavailable in restricted contexts; mailto link remains accessible
    }
  };

  return (
    <footer id="contact" className="scroll-mt-20 bg-[#FAF9F6] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Direct Contact Call-to-Action Card (No repeated profile photo!) */}
        <div className="rounded-3xl border border-[#E6E4DD] bg-white p-8 shadow-2xs sm:p-12">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-indigo-700">
                04 / Get in Touch
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                Let&apos;s build something practical and fast.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                Looking for an AI Product Engineer to ship production RAG
                systems, autonomous agents, or full-stack features? Reach out
                anytime.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={`mailto:${profile.socials.email}`}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-indigo-700 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-800"
              >
                <Mail className="h-4 w-4" />
                <span>{profile.socials.email}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D8D5CC] bg-[#FAF9F6] px-4 py-3.5 text-sm font-medium text-slate-800 transition-colors hover:bg-[#F3F1EB]"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-600" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-slate-500" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Bottom Bar: Links + Prominent View Resume CTA */}
          <div className="mt-10 flex flex-col justify-between gap-6 border-t border-[#EFECE5] pt-8 sm:flex-row sm:items-center">
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#E6E4DD] bg-[#FAF9F6] px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:border-indigo-300 hover:text-indigo-700"
              >
                <LinkedInIcon className="h-3.5 w-3.5" />
                <span>LinkedIn</span>
              </a>
              <a
                href={profile.socials.x}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#E6E4DD] bg-[#FAF9F6] px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:border-indigo-300 hover:text-indigo-700"
              >
                <XIcon className="h-3 w-3" />
                <span>X (Twitter)</span>
              </a>
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#E6E4DD] bg-[#FAF9F6] px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:border-indigo-300 hover:text-indigo-700"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>
              <a
                href={`mailto:${profile.socials.email}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#E6E4DD] bg-[#FAF9F6] px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:border-indigo-300 hover:text-indigo-700"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>Email</span>
              </a>
            </div>

            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-1.5 rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-700"
            >
              <span>View Resume</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>

        {/* Minimal copyright line */}
        <div className="mt-8 flex flex-col items-center justify-between gap-2 text-xs text-slate-500 sm:flex-row">
          <p>
            &copy; 2026 {profile.name}. Built with Next.js, Tailwind CSS &amp;
            Framer Motion.
          </p>
          <p className="font-mono">{profile.socials.phone}</p>
        </div>
      </div>
    </footer>
  );
}
