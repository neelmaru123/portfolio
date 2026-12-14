"use client";

import { useEffect, useLayoutEffect, useRef, useSyncExternalStore } from "react";
import { m, useReducedMotion } from "framer-motion";
import { PORTFOLIO_DATA } from "@/data/portfolio";

type Theme = "dark" | "light";
type ThemeState = Theme | "unmounted";

function resolvePreferredTheme(): Theme {
  if (typeof window === "undefined") return "dark";
  try {
    const stored = localStorage.getItem("theme");
    if (stored === "light" || stored === "dark") {
      return stored;
    }
  } catch {
    // Storage unavailable
  }

  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function subscribeTheme(callback: () => void): () => void {
  window.addEventListener("signal-theme-change", callback);
  return () => window.removeEventListener("signal-theme-change", callback);
}

function getThemeSnapshot(): ThemeState {
  const attr = document.documentElement.getAttribute("data-theme");
  return attr === "light" || attr === "dark" ? attr : "dark";
}

function getServerThemeSnapshot(): ThemeState {
  return "unmounted";
}

export function ThemeToggle({ className = "" }: { className?: string }) {
  const themeState = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getServerThemeSnapshot
  );
  const buttonRef = useRef<HTMLButtonElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useLayoutEffect(() => {
    const initial = resolvePreferredTheme();
    if (document.documentElement.getAttribute("data-theme") !== initial) {
      document.documentElement.setAttribute("data-theme", initial);
      window.dispatchEvent(new Event("signal-theme-change"));
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const handleChange = () => {
      try {
        if (localStorage.getItem("theme")) return;
      } catch {
        // Ignore storage errors
      }
      const next: Theme = media.matches ? "dark" : "light";
      document.documentElement.setAttribute("data-theme", next);
      window.dispatchEvent(new Event("signal-theme-change"));
    };
    media.addEventListener("change", handleChange);
    return () => media.removeEventListener("change", handleChange);
  }, []);

  const applyTheme = (next: Theme) => {
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Ignore storage errors
    }
    window.dispatchEvent(new Event("signal-theme-change"));
  };

  const currentTheme: Theme = themeState === "light" ? "light" : "dark";

  const handleToggle = () => {
    const next: Theme = currentTheme === "dark" ? "light" : "dark";
    const btn = buttonRef.current;

    if (
      typeof document.startViewTransition !== "function" ||
      shouldReduceMotion ||
      !btn
    ) {
      applyTheme(next);
      return;
    }

    const rect = btn.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const maxRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const root = document.documentElement;
    root.classList.add("theme-transition");

    const transition = document.startViewTransition(() => {
      applyTheme(next);
    });

    transition.ready
      .then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${maxRadius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 460,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            pseudoElement: "::view-transition-new(root)",
          }
        );
      })
      .catch(() => {
        // Graceful fallback if View Transition aborts
      });

    transition.finished.finally(() => {
      root.classList.remove("theme-transition");
    });
  };

  const isDark = currentTheme === "dark";
  const { switchToLightLabel, switchToDarkLabel } = PORTFOLIO_DATA.sections.ui;
  const label = isDark ? switchToLightLabel : switchToDarkLabel;

  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={handleToggle}
      aria-label={label}
      title={label}
      className={`relative inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line bg-surface text-ink transition-colors hover:border-line-strong hover:bg-surface-2 sm:h-9 sm:w-9 ${className}`}
    >
      <m.svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="h-4 w-4"
        animate={shouldReduceMotion ? undefined : { rotate: isDark ? 0 : 90 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        <mask id="signal-theme-moon-mask">
          <rect x="0" y="0" width="24" height="24" fill="white" />
          <m.circle
            cx="17"
            cy="7"
            r="6"
            fill="black"
            animate={{
              cx: isDark ? 17 : 26,
              cy: isDark ? 7 : 0,
              r: isDark ? 6 : 0,
            }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.3 }}
          />
        </mask>
        <m.circle
          cx="12"
          cy="12"
          fill="currentColor"
          stroke="none"
          mask="url(#signal-theme-moon-mask)"
          animate={{ r: isDark ? 7 : 4.2 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.3 }}
        />
        <m.g
          animate={{
            opacity: isDark ? 0 : 1,
            scale: isDark ? 0.5 : 1,
          }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.25 }}
          style={{ transformOrigin: "12px 12px" }}
        >
          <line x1="12" y1="2" x2="12" y2="4" />
          <line x1="12" y1="20" x2="12" y2="22" />
          <line x1="4.93" y1="4.93" x2="6.34" y2="6.34" />
          <line x1="17.66" y1="17.66" x2="19.07" y2="19.07" />
          <line x1="2" y1="12" x2="4" y2="12" />
          <line x1="20" y1="12" x2="22" y2="12" />
          <line x1="6.34" y1="17.66" x2="4.93" y2="19.07" />
          <line x1="19.07" y1="4.93" x2="17.66" y2="6.34" />
        </m.g>
      </m.svg>
    </button>
  );
}
