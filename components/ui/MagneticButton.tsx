"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { m, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

interface MagneticBaseProps {
  children: ReactNode;
  className?: string;
  strength?: number;
  ariaLabel?: string;
}

type MagneticLinkProps = MagneticBaseProps & {
  href: string;
  external?: boolean;
  onClick?: () => void;
};

type MagneticActionProps = MagneticBaseProps & {
  href?: undefined;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
  disabled?: boolean;
};

export type MagneticButtonProps = MagneticLinkProps | MagneticActionProps;

export function MagneticButton(props: MagneticButtonProps) {
  const { children, className = "", strength = 0.22, ariaLabel } = props;
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [finePointer, setFinePointer] = useState(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 260, damping: 20, mass: 0.5 });
  const y = useSpring(rawY, { stiffness: 260, damping: 20, mass: 0.5 });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const media = window.matchMedia("(pointer: fine)");
    const update = () => setFinePointer(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  const enabled = finePointer && !shouldReduceMotion;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!enabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    rawX.set(dx * strength);
    rawY.set(dy * strength);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const inner =
    props.href !== undefined ? (
      props.external ? (
        <a
          href={props.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={ariaLabel}
          onClick={props.onClick}
          className={className}
        >
          {children}
        </a>
      ) : props.href.startsWith("#") || props.href.startsWith("mailto:") ? (
        <a
          href={props.href}
          aria-label={ariaLabel}
          onClick={props.onClick}
          className={className}
        >
          {children}
        </a>
      ) : (
        <Link
          href={props.href}
          aria-label={ariaLabel}
          onClick={props.onClick}
          className={className}
        >
          {children}
        </Link>
      )
    ) : (
      <button
        type={props.type ?? "button"}
        onClick={props.onClick}
        disabled={props.disabled}
        aria-label={ariaLabel}
        className={className}
      >
        {children}
      </button>
    );

  return (
    <m.div
      ref={ref}
      style={enabled ? { x, y } : undefined}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="inline-flex"
    >
      {inner}
    </m.div>
  );
}
