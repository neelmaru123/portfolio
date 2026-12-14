"use client";

import { useState } from "react";
import { useReducedMotion } from "framer-motion";
import { ArrowUp, ArrowUpRight, Check, Copy, Mail, Phone } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon, XIcon } from "@/components/BrandIcons";
import { MagneticButton } from "@/components/ui/MagneticButton";
import {
  isBareProfileUrl,
  isPlaceholderXUrl,
  isValidUrl,
  warnInvalidResumeUrl,
} from "@/lib/portfolio-utils";

export function ContactActions() {
  const { profile } = PORTFOLIO_DATA;
  const [copiedType, setCopiedType] = useState<"email" | "phone" | null>(null);

  const hasResume = isValidUrl(profile.resumeUrl);
  warnInvalidResumeUrl(profile.resumeUrl);
  const showX = !isPlaceholderXUrl(profile.socials.x);
  const githubLabel = isBareProfileUrl(profile.socials.github)
    ? "GitHub profile"
    : "GitHub";

  const handleCopy = async (type: "email" | "phone", value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedType(type);
      window.setTimeout(() => {
        setCopiedType((curr) => (curr === type ? null : curr));
      }, 2200);
    } catch {
      // Clipboard blocked; mailto remains accessible
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-3">
        <MagneticButton
          href={`mailto:${profile.socials.email}`}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-ink transition-opacity hover:opacity-90"
        >
          <Mail className="h-4 w-4" />
          <span>Email me</span>
        </MagneticButton>

        <button
          type="button"
          onClick={() => handleCopy("email", profile.socials.email)}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-line bg-surface px-5 py-3 text-sm font-medium text-ink transition-colors hover:border-line-strong hover:bg-surface-2"
        >
          {copiedType === "email" ? (
            <>
              <Check className="h-4 w-4 text-accent" />
              <span>Email copied</span>
            </>
          ) : (
            <>
              <Copy className="h-4 w-4 text-muted" />
              <span>Copy email</span>
            </>
          )}
        </button>

        {/* Privacy-safe phone action: no raw phone digits rendered in DOM text */}
        <button
          type="button"
          onClick={() => handleCopy("phone", profile.socials.phone)}
          aria-label="Copy phone number to clipboard"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-line bg-surface px-5 py-3 text-sm font-medium text-ink transition-colors hover:border-line-strong hover:bg-surface-2"
        >
          {copiedType === "phone" ? (
            <>
              <Check className="h-4 w-4 text-accent" />
              <span>Phone copied</span>
            </>
          ) : (
            <>
              <Phone className="h-4 w-4 text-muted" />
              <span>Copy phone</span>
            </>
          )}
        </button>

        {hasResume && (
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-line bg-surface px-5 py-3 text-sm font-semibold text-ink transition-colors hover:border-accent"
          >
            <span>Resume</span>
            <ArrowUpRight className="h-4 w-4 text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink" />
          </a>
        )}
      </div>

      {/* Screen reader live announcement for clipboard state */}
      <span className="sr-only" aria-live="polite">
        {copiedType === "email"
          ? "Email address copied to clipboard."
          : copiedType === "phone"
            ? "Phone number copied to clipboard."
            : ""}
      </span>

      {/* Social Links Row */}
      <div className="flex flex-wrap items-center gap-2.5">
        <a
          href={profile.socials.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-xs font-medium text-ink transition-colors hover:border-accent"
        >
          <LinkedInIcon className="h-3.5 w-3.5" />
          <span>LinkedIn</span>
          <ArrowUpRight className="h-3 w-3 text-muted" />
        </a>

        <a
          href={profile.socials.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-xs font-medium text-ink transition-colors hover:border-accent"
        >
          <GitHubIcon className="h-3.5 w-3.5" />
          <span>{githubLabel}</span>
          <ArrowUpRight className="h-3 w-3 text-muted" />
        </a>

        {showX && (
          <a
            href={profile.socials.x}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-xs font-medium text-ink transition-colors hover:border-accent"
          >
            <XIcon className="h-3.5 w-3.5" />
            <span>X</span>
            <ArrowUpRight className="h-3 w-3 text-muted" />
          </a>
        )}
      </div>
    </div>
  );
}

export function BackToTopButton() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <button
      type="button"
      onClick={() =>
        window.scrollTo({
          top: 0,
          behavior: shouldReduceMotion ? "auto" : "smooth",
        })
      }
      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-line bg-surface px-3.5 py-1.5 font-mono text-xs text-muted transition-colors hover:border-accent hover:text-ink sm:min-h-0"
    >
      <span>Back to top</span>
      <ArrowUp className="h-3.5 w-3.5" />
    </button>
  );
}
