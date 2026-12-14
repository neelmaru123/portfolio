"use client";

import { useRef } from "react";
import { m, useReducedMotion, useScroll } from "framer-motion";
import type { ExperienceItem } from "@/data/portfolio";
import { Chip } from "@/components/ui/Chip";

export function ExperienceTimeline({
  timeline,
}: {
  timeline: ExperienceItem[];
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 60%"],
  });

  return (
    <div ref={containerRef} className="relative pl-8 sm:pl-12">
      {/* Background hairline track */}
      <div
        aria-hidden="true"
        className="absolute top-2 bottom-2 left-[11px] w-px bg-line sm:left-[15px]"
      />

      {/* Scroll-filling accent track */}
      {shouldReduceMotion ? (
        <div
          aria-hidden="true"
          className="absolute top-2 bottom-2 left-[11px] w-px bg-accent sm:left-[15px]"
        />
      ) : (
        <m.div
          aria-hidden="true"
          style={{ scaleY: scrollYProgress, transformOrigin: "50% 0%" }}
          className="absolute top-2 bottom-2 left-[11px] w-px bg-accent sm:left-[15px]"
        />
      )}

      <div className="space-y-8">
        {timeline.map((item) => (
          <div key={item.id} className="relative">
            {/* Node dot that lights up in accent */}
            {shouldReduceMotion ? (
              <span
                aria-hidden="true"
                className="absolute top-7 -left-8 flex h-6 w-6 items-center justify-center rounded-full border border-accent bg-bg sm:-left-12 sm:h-8 sm:w-8"
              >
                <span className="h-2.5 w-2.5 rounded-full bg-accent" />
              </span>
            ) : (
              <m.span
                aria-hidden="true"
                initial={{ scale: 0.8, opacity: 0.4 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="absolute top-7 -left-8 flex h-6 w-6 items-center justify-center rounded-full border border-accent bg-bg sm:-left-12 sm:h-8 sm:w-8"
              >
                <span className="h-2.5 w-2.5 rounded-full bg-accent" />
              </m.span>
            )}

            {/* Hairline-bordered entry block */}
            <article className="rounded-3xl border border-line bg-surface p-6 sm:p-8">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div>
                  <Chip
                    variant={item.type === "Experience" ? "accent" : "mono"}
                  >
                    {item.type}
                  </Chip>
                  <h3 className="mt-3 text-xl font-semibold tracking-tight text-ink sm:text-2xl">
                    {item.role}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-accent">
                    {item.organization}
                  </p>
                </div>

                <div className="text-left sm:text-right">
                  <p className="font-mono text-sm font-semibold tabular-nums text-ink">
                    {item.period}
                  </p>
                  <p className="mt-1 font-mono text-xs text-muted">
                    {item.locationOrMeta}
                  </p>
                </div>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-muted sm:text-base">
                {item.summary}
              </p>

              <ul className="mt-5 space-y-2.5 border-t border-line pt-5">
                {item.highlights.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-sm leading-relaxed text-ink"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              {item.tech && item.tech.length > 0 && (
                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-line pt-4">
                  {item.tech.map((tool) => (
                    <Chip key={tool} variant="mono">
                      {tool}
                    </Chip>
                  ))}
                </div>
              )}
            </article>
          </div>
        ))}
      </div>
    </div>
  );
}
