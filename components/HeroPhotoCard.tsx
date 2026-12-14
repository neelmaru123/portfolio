"use client";

import { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import {
  m,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { SignalOrb } from "@/components/SignalOrb";

interface HeroPhotoCardProps {
  src: string;
  alt: string;
  name: string;
  rotatingBadgeText: string;
}

export function HeroPhotoCard({
  src,
  alt,
  name,
  rotatingBadgeText,
}: HeroPhotoCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const badgePathId = useId();
  const shouldReduceMotion = useReducedMotion();
  const [finePointer, setFinePointer] = useState(false);
  const [inView, setInView] = useState(true);
  const [tabActive, setTabActive] = useState(true);
  const [colorRevealed, setColorRevealed] = useState(false);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { stiffness: 180, damping: 22 });
  const rotateY = useSpring(rawRotateY, { stiffness: 180, damping: 22 });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const media = window.matchMedia("(pointer: fine)");
    const update = () => setFinePointer(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const el = cardRef.current;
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

  const tiltEnabled = finePointer && !shouldReduceMotion;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!tiltEnabled || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rawRotateY.set(px * 8);
    rawRotateX.set(-py * 8);
  };

  const handleMouseLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  const spinPaused = shouldReduceMotion || !inView || !tabActive;

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative mx-auto w-full max-w-[360px] lg:max-w-[390px] [perspective:1000px]"
    >
      {/* Signal Orb glowing behind the portrait frame */}
      <div className="pointer-events-none absolute -top-12 -right-10 -z-10 opacity-90 sm:-right-14">
        <SignalOrb state="idle" size="lg" trackPointer />
      </div>

      <m.div
        style={tiltEnabled ? { rotateX, rotateY } : undefined}
        className="group relative rounded-3xl border border-line bg-surface p-3"
      >
        {/* Interactive button wrapper so touch and keyboard focus also reveal full color */}
        <button
          type="button"
          onClick={() => setColorRevealed((prev) => !prev)}
          aria-pressed={colorRevealed}
          aria-label={`${alt}. Toggle full color portrait treatment`}
          className="relative block aspect-[4/4.7] w-full overflow-hidden rounded-2xl border border-line bg-surface-2 text-left"
        >
          <Image
            src={src}
            alt={alt}
            fill
            preload
            fetchPriority="high"
            sizes="(max-width: 768px) 90vw, 390px"
            className={`object-cover transition-[filter,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02] group-hover:grayscale-0 group-hover:contrast-100 group-focus-within:grayscale-0 group-focus-within:contrast-100 ${
              colorRevealed
                ? "grayscale-0 contrast-100"
                : "grayscale contrast-[1.08]"
            }`}
          />
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 bg-accent/10 mix-blend-multiply transition-opacity duration-500 group-hover:opacity-0 group-focus-within:opacity-0 ${
              colorRevealed ? "opacity-0" : "opacity-100"
            }`}
          />
        </button>

        {/* Bottom system readout under photo */}
        <div className="mt-3 px-1.5 pb-1">
          <p className="text-sm font-semibold text-ink">{name}</p>
        </div>

        {/* Rotating circular text badge overlapping top-right corner */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-6 -right-4 z-10 flex h-24 w-24 items-center justify-center rounded-full border border-line bg-bg/95 backdrop-blur-md sm:-top-8 sm:-right-7 sm:h-28 sm:w-28"
        >
          <svg
            viewBox="0 0 100 100"
            className={`h-full w-full p-1 text-ink ${
              spinPaused ? "" : "animate-slow-spin"
            }`}
          >
            <defs>
              <path
                id={badgePathId}
                d="M 50,50 m -38,0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0"
              />
            </defs>
            <text
              fill="currentColor"
              fontSize="6.15"
              fontFamily="var(--font-mono)"
              letterSpacing="1.1"
              textLength="234"
            >
              <textPath href={`#${badgePathId}`} startOffset="0%">
                {rotatingBadgeText}
              </textPath>
            </text>
          </svg>
          <span className="absolute h-2.5 w-2.5 rounded-full bg-accent" />
        </div>
      </m.div>
    </div>
  );
}
