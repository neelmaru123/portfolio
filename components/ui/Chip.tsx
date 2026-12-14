import type { ReactNode } from "react";

type ChipVariant = "default" | "surface" | "accent" | "mono";

interface ChipProps {
  children: ReactNode;
  variant?: ChipVariant;
  className?: string;
}

const VARIANT_CLASSES: Record<ChipVariant, string> = {
  default: "border-line bg-surface text-ink",
  surface: "border-line bg-surface-2 text-ink",
  accent: "border-accent/40 bg-[var(--accent-soft)] text-ink",
  mono: "border-line bg-surface text-muted font-mono",
};

export function Chip({
  children,
  variant = "default",
  className = "",
}: ChipProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium tracking-tight ${VARIANT_CLASSES[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
