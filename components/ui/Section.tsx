import type { ReactNode } from "react";

interface SectionProps {
  id?: string;
  children: ReactNode;
  className?: string;
  containerClassName?: string;
  bordered?: boolean;
}

export function Section({
  id,
  children,
  className = "",
  containerClassName = "",
  bordered = true,
}: SectionProps) {
  return (
    <section
      id={id}
      className={`scroll-mt-24 py-24 sm:py-32 ${
        bordered ? "border-b border-line" : ""
      } ${className}`}
    >
      <div
        className={`mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-10 ${containerClassName}`}
      >
        {children}
      </div>
    </section>
  );
}
