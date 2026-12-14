"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useReducedMotion } from "framer-motion";
import { ArrowUpRight, CornerDownRight, Sparkles } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { SignalOrb, type SignalOrbState } from "@/components/SignalOrb";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { getAskQuestions } from "@/lib/portfolio-utils";

export function AskPortfolio() {
  const { ask } = PORTFOLIO_DATA.sections;
  const questions = useMemo(() => getAskQuestions(), []);
  const shouldReduceMotion = useReducedMotion();

  const [selectedId, setSelectedId] = useState<string>(questions[0].id);
  const [orbState, setOrbState] = useState<SignalOrbState>("idle");
  const [visibleWords, setVisibleWords] = useState<number>(() =>
    questions[0].answer.split(/\s+/).length
  );

  const timersRef = useRef<{ think?: number; stream?: number }>({});

  const activeQuestion =
    questions.find((q) => q.id === selectedId) ?? questions[0];
  const words = useMemo(
    () => activeQuestion.answer.split(/\s+/).filter(Boolean),
    [activeQuestion.answer]
  );

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      if (timers.think) window.clearTimeout(timers.think);
      if (timers.stream) window.clearInterval(timers.stream);
      setOrbState("idle");
      setVisibleWords(Number.MAX_SAFE_INTEGER);
    };
  }, []);

  const handleSelectQuestion = (questionId: string) => {
    if (timersRef.current.think) window.clearTimeout(timersRef.current.think);
    if (timersRef.current.stream)
      window.clearInterval(timersRef.current.stream);

    const target = questions.find((q) => q.id === questionId);
    if (!target) return;

    const targetWords = target.answer.split(/\s+/).filter(Boolean);
    setSelectedId(questionId);

    if (shouldReduceMotion) {
      setVisibleWords(targetWords.length);
      setOrbState("idle");
      return;
    }

    setVisibleWords(0);
    setOrbState("thinking");

    timersRef.current.think = window.setTimeout(() => {
      setOrbState("answering");
      let count = 0;
      timersRef.current.stream = window.setInterval(() => {
        count += 1;
        setVisibleWords(count);
        if (count >= targetWords.length) {
          if (timersRef.current.stream) {
            window.clearInterval(timersRef.current.stream);
          }
          setOrbState("idle");
        }
      }, 35);
    }, 320);
  };

  const isDoneStreaming = visibleWords >= words.length;
  const displayedText = isDoneStreaming
    ? activeQuestion.answer
    : words.slice(0, visibleWords).join(" ");

  return (
    <Section id="ask">
      <SectionHeader
        index={ask.index}
        title={ask.title}
        emphasis={ask.emphasis}
        description={ask.description}
      />

      <div className="rounded-3xl border border-line bg-surface p-5 sm:p-8">
        {/* Top bar: Signal Orb avatar + state indicator */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-5">
          <div className="flex items-center gap-3.5">
            <SignalOrb state={orbState} size="sm" />
            <div>
              <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-ink">
                {ask.panelTitle} · {PORTFOLIO_DATA.profile.name}
              </p>
              <p className="font-mono text-[11px] text-muted">
                Status:{" "}
                <span className="text-accent">
                  {orbState === "thinking"
                    ? ask.statusThinking
                    : orbState === "answering"
                      ? ask.statusTyping
                      : ask.statusReady}
                </span>
              </p>
            </div>
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface-2 px-3 py-1 font-mono text-[11px] text-muted">
            <Sparkles className="h-3 w-3 text-accent" />
            {ask.badgeLabel}
          </span>
        </div>

        {/* Suggested question chips */}
        <div
          role="group"
          aria-label="Suggested portfolio questions"
          className="mt-5 flex flex-wrap gap-2"
        >
          {questions.map((q) => {
            const selected = q.id === selectedId;
            return (
              <button
                key={q.id}
                type="button"
                aria-pressed={selected}
                onClick={() => handleSelectQuestion(q.id)}
                className={`min-h-[44px] rounded-full border px-4 py-2 text-xs font-medium transition-colors sm:min-h-0 sm:py-1.5 ${
                  selected
                    ? "border-accent bg-accent text-accent-ink"
                    : "border-line bg-surface-2 text-ink hover:border-line-strong"
                }`}
              >
                {q.label}
              </button>
            );
          })}
        </div>

        {/* Streamed Answer Region */}
        <div className="mt-6 rounded-2xl border border-line bg-bg p-5 sm:p-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
            {ask.questionPrefix} {activeQuestion.label}
          </p>

          <div
            aria-live="polite"
            aria-atomic="false"
            className="mt-3 min-h-[4.5rem] text-sm leading-relaxed text-ink sm:text-base"
          >
            {displayedText}
            {!isDoneStreaming && (
              <span
                aria-hidden="true"
                className="ml-1 inline-block h-4 w-1.5 animate-pulse bg-accent align-middle"
              />
            )}
          </div>

          {/* Grounded RAG Source Chips */}
          {isDoneStreaming && (
            <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-line pt-4">
              <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
                {ask.sourcesLabel}
              </span>
              {activeQuestion.sources.map((src) => {
                const isMail = src.href.startsWith("mailto:");
                if (isMail) {
                  return (
                    <a
                      key={src.label}
                      href={src.href}
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1 font-mono text-[11px] text-ink transition-colors hover:border-accent"
                    >
                      <CornerDownRight className="h-3 w-3 text-accent" />
                      <span>{src.label}</span>
                      <ArrowUpRight className="h-3 w-3 text-muted" />
                    </a>
                  );
                }

                return (
                  <Link
                    key={src.label}
                    href={src.href}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1 font-mono text-[11px] text-ink transition-colors hover:border-accent"
                  >
                    <CornerDownRight className="h-3 w-3 text-accent" />
                    <span>{src.label}</span>
                    <ArrowUpRight className="h-3 w-3 text-muted" />
                  </Link>
                );
              })}
            </div>
          )}
        </div>

        {/* Honest disclosure footnote */}
        <p className="mt-4 font-mono text-[11px] text-muted">{ask.footnote}</p>
      </div>
    </Section>
  );
}
