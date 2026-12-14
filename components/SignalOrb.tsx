"use client";

import { useEffect, useRef, useState } from "react";
import { m, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

export type SignalOrbState = "idle" | "thinking" | "answering";

interface SignalOrbProps {
  state?: SignalOrbState;
  size?: "sm" | "lg";
  trackPointer?: boolean;
  className?: string;
}

export function SignalOrb({
  state = "idle",
  size = "lg",
  trackPointer = false,
  className = "",
}: SignalOrbProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [inView, setInView] = useState(true);
  const [tabActive, setTabActive] = useState(true);
  const [finePointer, setFinePointer] = useState(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 90, damping: 18, mass: 0.8 });
  const springY = useSpring(rawY, { stiffness: 90, damping: 18, mass: 0.8 });

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onVis = () => setTabActive(!document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  useEffect(() => {
    if (!trackPointer || typeof window === "undefined") return;
    const media = window.matchMedia("(pointer: fine)");
    const update = () => setFinePointer(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, [trackPointer]);

  useEffect(() => {
    if (!trackPointer || !finePointer || shouldReduceMotion) return;
    const handleMove = (e: PointerEvent) => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = Math.max(-28, Math.min(28, (e.clientX - cx) * 0.06));
      const dy = Math.max(-28, Math.min(28, (e.clientY - cy) * 0.06));
      rawX.set(dx);
      rawY.set(dy);
    };
    window.addEventListener("pointermove", handleMove, { passive: true });
    return () => window.removeEventListener("pointermove", handleMove);
  }, [trackPointer, finePointer, shouldReduceMotion, rawX, rawY]);

  const animateActive = !shouldReduceMotion && inView && tabActive;
  const isSm = size === "sm";

  const driftDuration =
    state === "thinking" ? 2.6 : state === "answering" ? 3.2 : 8.5;
  const pulseScale =
    state === "answering"
      ? [1, 1.09, 0.98, 1.06, 1]
      : state === "thinking"
        ? [1, 1.06, 0.96, 1]
        : [1, 1.04, 1];

  return (
    <m.div
      ref={containerRef}
      aria-hidden="true"
      style={
        trackPointer && finePointer && !shouldReduceMotion
          ? { x: springX, y: springY }
          : undefined
      }
      className={`signal-orb-blend pointer-events-none relative flex items-center justify-center select-none ${
        isSm ? "h-10 w-10" : "h-72 w-72 sm:h-96 sm:w-96"
      } ${className}`}
    >
      {/* Layer 1: Primary diffused accent halo */}
      <m.div
        animate={
          animateActive
            ? {
                scale: pulseScale,
                rotate: [0, 12, -8, 0],
              }
            : undefined
        }
        transition={
          animateActive
            ? {
                duration: driftDuration,
                repeat: Infinity,
                ease: "easeInOut",
              }
            : undefined
        }
        className={`absolute inset-0 rounded-full ${
          isSm ? "blur-[8px]" : "blur-[44px]"
        }`}
        style={{
          background:
            "radial-gradient(circle at 35% 35%, var(--accent) 0%, transparent 68%)",
          opacity: state === "answering" ? 0.56 : 0.42,
        }}
      />

      {/* Layer 2: Secondary atmospheric tint */}
      <m.div
        animate={
          animateActive
            ? {
                scale: state === "thinking" ? [1.05, 0.94, 1.05] : [1, 1.08, 1],
                x: state === "thinking" ? [-4, 5, -4] : [-3, 3, -3],
                y: state === "thinking" ? [4, -4, 4] : [2, -3, 2],
              }
            : undefined
        }
        transition={
          animateActive
            ? {
                duration: driftDuration * 1.15,
                repeat: Infinity,
                ease: "easeInOut",
              }
            : undefined
        }
        className={`absolute inset-[10%] rounded-full ${
          isSm ? "blur-[6px]" : "blur-[36px]"
        }`}
        style={{
          background:
            "radial-gradient(circle at 68% 65%, var(--orb-secondary) 0%, transparent 70%)",
          opacity: 0.78,
        }}
      />

      {/* Layer 3: Conic core */}
      <m.div
        animate={
          animateActive
            ? {
                rotate: state === "thinking" ? [0, 360] : [0, 180, 360],
                scale: state === "answering" ? [0.95, 1.08, 0.95] : [1, 1.03, 1],
              }
            : undefined
        }
        transition={
          animateActive
            ? {
                rotate: {
                  duration: state === "thinking" ? 4.5 : 18,
                  repeat: Infinity,
                  ease: "linear",
                },
                scale: {
                  duration: state === "answering" ? 1.3 : 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                },
              }
            : undefined
        }
        className={`absolute inset-[22%] rounded-full ${
          isSm ? "blur-[3px]" : "blur-[20px]"
        }`}
        style={{
          background:
            "conic-gradient(from 90deg, var(--accent), transparent 45%, var(--orb-secondary) 75%, var(--accent))",
          opacity: isSm ? 0.75 : 0.48,
        }}
      />

      {/* Orbiting ring when thinking */}
      {state === "thinking" && (
        <m.svg
          viewBox="0 0 100 100"
          className="absolute inset-0 h-full w-full"
          animate={animateActive ? { rotate: 360 } : undefined}
          transition={
            animateActive
              ? { duration: 1.8, repeat: Infinity, ease: "linear" }
              : undefined
          }
        >
          <circle
            cx="50"
            cy="50"
            r="46"
            fill="none"
            stroke="var(--accent)"
            strokeWidth={isSm ? "3" : "1.2"}
            strokeDasharray="36 220"
            strokeLinecap="round"
            opacity="0.9"
          />
        </m.svg>
      )}
    </m.div>
  );
}
