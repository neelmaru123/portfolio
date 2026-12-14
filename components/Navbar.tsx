"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AnimatePresence,
  m,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { isValidUrl, warnInvalidResumeUrl } from "@/lib/portfolio-utils";

const SECTION_IDS = ["projects", "skills", "experience", "contact"] as const;

export function Navbar() {
  const { profile, navigation, sections } = PORTFOLIO_DATA;
  const { ui } = sections;
  const pathname = usePathname();
  const isHome = pathname === "/";
  const isProjectPage = pathname.startsWith("/projects/");

  const { scrollY, scrollYProgress } = useScroll();
  const shouldReduceMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("projects");
  const [mobileOpen, setMobileOpen] = useState(false);

  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);

  const hasResume = isValidUrl(profile.resumeUrl);
  warnInvalidResumeUrl(profile.resumeUrl);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 24);
  });

  // Reset mobile menu if Next.js Activity hides this tree across navigations
  useLayoutEffect(() => {
    return () => {
      setMobileOpen(false);
      document.body.style.overflow = "";
    };
  }, []);

  // Scroll-spy on homepage sections
  useEffect(() => {
    if (!isHome || typeof IntersectionObserver === "undefined") return;

    const visibleRatios = new Map<string, number>();
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visibleRatios.set(
            entry.target.id,
            entry.isIntersecting ? entry.intersectionRatio : 0
          );
        }

        let bestId = "";
        let bestRatio = 0;
        for (const id of SECTION_IDS) {
          const ratio = visibleRatios.get(id) ?? 0;
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        }
        if (bestId) {
          setActiveSection(bestId);
        }
      },
      {
        rootMargin: "-25% 0px -45% 0px",
        threshold: [0, 0.15, 0.35, 0.6, 0.9],
      }
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, [isHome]);

  // Body scroll lock, focus trap, and Escape handling for mobile menu
  useEffect(() => {
    if (!mobileOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setMobileOpen(false);
        menuButtonRef.current?.focus();
        return;
      }

      if (e.key !== "Tab" || !sheetRef.current) return;
      const focusables = sheetRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileOpen]);

  const currentActiveId = isProjectPage
    ? "projects"
    : isHome
      ? activeSection
      : "";

  return (
    <>
      {/* Top scroll-progress line in accent */}
      <m.div
        aria-hidden="true"
        style={
          shouldReduceMotion
            ? undefined
            : { scaleX: scrollYProgress, transformOrigin: "0% 50%" }
        }
        className={`fixed top-0 right-0 left-0 z-[70] h-[2px] bg-accent ${
          shouldReduceMotion ? "hidden" : ""
        }`}
      />

      <header className="pointer-events-none fixed top-0 right-0 left-0 z-50 flex justify-center px-4 pt-4 sm:pt-5">
        <div
          style={{
            viewTransitionName: "site-header",
            backdropFilter: "blur(18px) saturate(150%)",
            WebkitBackdropFilter: "blur(18px) saturate(150%)",
          }}
          className={`pointer-events-auto flex w-full max-w-[1280px] items-center justify-between rounded-full border border-line bg-[var(--bg-glass)] transition-[padding,max-width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            scrolled
              ? "max-w-[900px] px-3.5 py-1.5 sm:px-4"
              : "px-4 py-2 sm:px-5"
          }`}
        >
          {/* Left: Brand Identity */}
          <Link
            href="/"
            className="group inline-flex min-h-[44px] items-center gap-2.5 rounded-full pr-2 pl-1 text-sm font-semibold tracking-tight text-ink sm:min-h-0"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-accent font-mono text-[11px] font-bold text-accent-ink transition-transform duration-200 group-hover:scale-105">
              {profile.initials}
            </span>
            <span className="hidden text-sm font-semibold tracking-tight sm:inline">
              {profile.name}
            </span>
          </Link>

          {/* Center: Pill Navigation with layoutId active indicator */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-1 md:flex"
          >
            {navigation.map((item) => {
              const isActive = currentActiveId === item.id;
              const href = isHome ? `#${item.id}` : item.href;

              return (
                <Link
                  key={item.id}
                  href={href}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative rounded-full px-3.5 py-1.5 font-mono text-xs uppercase tracking-[0.12em] transition-colors ${
                    isActive ? "text-ink" : "text-muted hover:text-ink"
                  }`}
                >
                  {isActive && (
                    <m.span
                      layoutId="navbar-active-pill"
                      transition={{
                        type: "spring",
                        stiffness: 360,
                        damping: 32,
                      }}
                      className="absolute inset-0 -z-10 rounded-full border border-line-strong bg-surface-2"
                    />
                  )}
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right: ThemeToggle + optional Resume + Mobile trigger */}
          <div className="flex items-center gap-2">
            <ThemeToggle />

            {hasResume && (
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group hidden items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-xs font-semibold text-accent-ink transition-opacity hover:opacity-90 md:inline-flex"
              >
                <span>{ui.resume}</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            )}

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label={ui.openMenuLabel}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-sheet"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-surface text-ink transition-colors hover:border-line-strong hover:bg-surface-2 md:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen Mobile Menu Sheet with AnimatePresence */}
      <AnimatePresence>
        {mobileOpen && (
          <m.div
            id="mobile-nav-sheet"
            ref={sheetRef}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[80] flex flex-col justify-between bg-bg p-6 md:hidden"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
                {profile.name} · {ui.menuLabel}
              </span>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  menuButtonRef.current?.focus();
                }}
                aria-label={ui.closeMenuLabel}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-surface text-ink"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav
              aria-label="Mobile Primary Navigation"
              className="flex flex-col gap-3"
            >
              {navigation.map((item, idx) => {
                const isActive = currentActiveId === item.id;
                const href = isHome ? `#${item.id}` : item.href;

                return (
                  <m.div
                    key={item.id}
                    initial={
                      shouldReduceMotion ? undefined : { opacity: 0, y: 18 }
                    }
                    animate={
                      shouldReduceMotion ? undefined : { opacity: 1, y: 0 }
                    }
                    transition={
                      shouldReduceMotion
                        ? undefined
                        : {
                            duration: 0.32,
                            delay: 0.05 + idx * 0.05,
                            ease: [0.22, 1, 0.36, 1],
                          }
                    }
                  >
                    <Link
                      href={href}
                      aria-current={isActive ? "location" : undefined}
                      onClick={() => setMobileOpen(false)}
                      className={`flex min-h-[56px] items-center justify-between border-b border-line py-3 text-4xl font-semibold tracking-tight ${
                        isActive ? "text-accent" : "text-ink"
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="font-mono text-xs text-muted">
                        0{idx + 1}
                      </span>
                    </Link>
                  </m.div>
                );
              })}
            </nav>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
              <span className="font-mono text-xs text-muted">
                {profile.specialtyLine}
              </span>
              {hasResume && (
                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-accent-ink"
                >
                  <span>{ui.resume}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
