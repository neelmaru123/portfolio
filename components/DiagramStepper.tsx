"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";
import { ProjectArchitectureDiagram } from "@/components/diagrams/ProjectArchitectureDiagram";
import { getDiagramSteps } from "@/lib/diagram-steps";

interface DiagramStepperProps {
  project: ProjectItem;
}

export function DiagramStepper({ project }: DiagramStepperProps) {
  const steps = getDiagramSteps(project.slug);
  const [stepIndex, setStepIndex] = useState<number>(0);

  if (steps.length === 0) {
    return <ProjectArchitectureDiagram project={project} />;
  }

  const currentStep = steps[stepIndex] ?? steps[0];

  const handlePrev = () => {
    setStepIndex((prev) => (prev - 1 + steps.length) % steps.length);
  };

  const handleNext = () => {
    setStepIndex((prev) => (prev + 1) % steps.length);
  };

  return (
    <div className="space-y-4">
      <ProjectArchitectureDiagram project={project} activeStep={stepIndex} />

      <div className="rounded-2xl border border-line bg-surface p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
              Step {stepIndex + 1} of {steps.length}: {currentStep.label}
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">
              {currentStep.caption}
            </p>
            {currentStep.tech && (
              <p className="mt-2 font-mono text-[11px] text-muted">
                <span className="text-ink/85">Tech:</span> {currentStep.tech}
              </p>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous step"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-surface-2 text-ink transition-colors hover:border-accent"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next step"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-surface-2 text-ink transition-colors hover:border-accent"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Direct step pill selectors for quick keyboard access */}
        <div className="mt-4 flex flex-wrap gap-1.5 border-t border-line pt-3">
          {steps.map((step, idx) => {
            const active = idx === stepIndex;
            return (
              <button
                key={step.id}
                type="button"
                aria-current={active ? "step" : undefined}
                onClick={() => setStepIndex(idx)}
                className={`min-h-[36px] rounded-full border px-3 py-1 font-mono text-[11px] transition-colors ${
                  active
                    ? "border-accent bg-accent text-accent-ink"
                    : "border-line bg-bg text-muted hover:text-ink"
                }`}
              >
                {idx + 1}. {step.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
