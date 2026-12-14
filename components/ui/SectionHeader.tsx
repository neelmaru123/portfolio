import type { ReactNode } from "react";

interface SectionHeaderProps {
  index: string;
  title: string;
  emphasis?: string;
  description?: string;
  aside?: ReactNode;
  className?: string;
}

function renderTitleWithEmphasis(title: string, emphasis?: string) {
  if (!emphasis) return title;
  const idx = title.toLowerCase().indexOf(emphasis.toLowerCase());
  if (idx === -1) return title;

  const before = title.slice(0, idx);
  const match = title.slice(idx, idx + emphasis.length);
  const after = title.slice(idx + emphasis.length);

  return (
    <>
      {before}
      <em className="font-serif font-normal italic tracking-normal text-accent">
        {match}
      </em>
      {after}
    </>
  );
}

export function SectionHeader({
  index,
  title,
  emphasis,
  description,
  aside,
  className = "",
}: SectionHeaderProps) {
  return (
    <div
      className={`mb-12 flex flex-col justify-between gap-6 lg:mb-16 lg:flex-row lg:items-end ${className}`}
    >
      <div className="max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
          <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-accent align-middle" />
          {index}
        </p>
        <h2 className="text-display-section mt-3 font-semibold text-ink">
          {renderTitleWithEmphasis(title, emphasis)}
        </h2>
      </div>

      {aside ? (
        aside
      ) : description ? (
        <p className="max-w-md text-sm leading-relaxed text-muted sm:text-base">
          {description}
        </p>
      ) : null}
    </div>
  );
}
