import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export default function NotFound() {
  const { notFound } = PORTFOLIO_DATA.sections;

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-bg px-6 py-24 text-center text-ink">
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
        {notFound.code}
      </p>
      <h1 className="text-display-section mt-4 font-semibold text-ink">
        {notFound.title}
      </h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-muted sm:text-base">
        {notFound.description}
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-accent-ink transition-opacity hover:opacity-90"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Return home</span>
        </Link>
        <Link
          href="/#projects"
          className="inline-flex min-h-[44px] items-center rounded-full border border-line bg-surface px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-line-strong hover:bg-surface-2"
        >
          Selected work
        </Link>
      </div>
    </div>
  );
}
