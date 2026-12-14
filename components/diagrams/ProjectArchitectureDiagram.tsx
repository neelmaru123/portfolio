"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { m, useReducedMotion } from "framer-motion";
import type { ProjectItem } from "@/data/portfolio";

interface ProjectArchitectureDiagramProps {
  project: ProjectItem;
  activeStep?: number | null;
  compact?: boolean;
  className?: string;
}

interface DiagramNodeProps {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  subtitle?: string;
  highlighted?: boolean;
  dimmed?: boolean;
  accentFill?: boolean;
}

function DiagramNode({
  x,
  y,
  w,
  h,
  title,
  subtitle,
  highlighted = false,
  dimmed = false,
  accentFill = false,
}: DiagramNodeProps) {
  const strokeColor = highlighted
    ? "var(--accent)"
    : "var(--line-strong)";
  const fillColor = accentFill
    ? "var(--accent)"
    : highlighted
      ? "var(--surface-2)"
      : "var(--surface)";
  const titleColor = accentFill ? "var(--accent-ink)" : "var(--ink)";
  const subColor = accentFill ? "var(--accent-ink)" : "var(--muted)";

  return (
    <g
      style={{
        opacity: dimmed ? 0.42 : 1,
        transition: "opacity 240ms ease",
      }}
    >
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={12}
        fill={fillColor}
        stroke={strokeColor}
        strokeWidth={highlighted ? 2 : 1.25}
      />
      <text
        x={x + w / 2}
        y={subtitle ? y + h / 2 - 5 : y + h / 2 + 5}
        textAnchor="middle"
        fill={titleColor}
        fontSize="13.5"
        fontWeight="600"
        fontFamily="var(--font-sans)"
      >
        {title}
      </text>
      {subtitle && (
        <text
          x={x + w / 2}
          y={y + h / 2 + 14}
          textAnchor="middle"
          fill={subColor}
          fontSize="10.5"
          fontFamily="var(--font-mono)"
          opacity={accentFill ? 0.88 : 1}
        >
          {subtitle}
        </text>
      )}
    </g>
  );
}

interface PacketTrackProps {
  points: Array<[number, number]>;
  animateActive: boolean;
  delay?: number;
  duration?: number;
  highlighted?: boolean;
}

function PacketTrack({
  points,
  animateActive,
  delay = 0,
  duration = 3.2,
  highlighted = false,
}: PacketTrackProps) {
  const pathD = points
    .map(([px, py], idx) => `${idx === 0 ? "M" : "L"} ${px} ${py}`)
    .join(" ");

  const xs = points.map((p) => p[0]);
  const ys = points.map((p) => p[1]);

  return (
    <g>
      <path
        d={pathD}
        fill="none"
        stroke={highlighted ? "var(--accent)" : "var(--line-strong)"}
        strokeWidth={highlighted ? 1.8 : 1.25}
        strokeDasharray="4 4"
      />
      {animateActive ? (
        <m.g
          initial={{ x: xs[0], y: ys[0], opacity: 0 }}
          animate={{
            x: xs,
            y: ys,
            opacity: [0, 1, 1, 0],
          }}
          transition={{
            duration,
            delay,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          <circle r="4" fill="var(--accent)" />
        </m.g>
      ) : (
        <circle
          cx={xs[Math.floor(xs.length / 2)]}
          cy={ys[Math.floor(ys.length / 2)]}
          r="3.5"
          fill="var(--accent)"
        />
      )}
    </g>
  );
}

function AskcoreSvg({
  animateActive,
  activeStep,
}: {
  animateActive: boolean;
  activeStep: number | null;
}) {
  const isStep = (step: number) => activeStep === step;
  const hasFilter = activeStep !== null;

  return (
    <svg
      viewBox="0 0 880 340"
      role="img"
      aria-label="Diagram showing how Askcore turns a question into an answer by checking saved answers, then searching databases and documents."
      className="h-auto w-full select-none"
    >
      {/* 1. Your question -> Saved answers */}
      <PacketTrack
        points={[
          [140, 71],
          [162, 71],
        ]}
        animateActive={animateActive}
        duration={1.6}
        highlighted={isStep(0)}
      />

      {/* 2. Saved answer hit bypass -> Answer */}
      <PacketTrack
        points={[
          [304, 58],
          [786, 58],
          [786, 156],
        ]}
        animateActive={animateActive}
        delay={0.3}
        duration={3.1}
        highlighted={isStep(0) || isStep(4)}
      />

      {/* 3. No saved match -> AI agent */}
      <PacketTrack
        points={[
          [233, 100],
          [233, 156],
        ]}
        animateActive={animateActive}
        delay={0.4}
        duration={1.5}
        highlighted={isStep(0) || isStep(1)}
      />

      {/* 4. AI agent -> Database branch */}
      <PacketTrack
        points={[
          [304, 174],
          [326, 174],
          [326, 145],
          [348, 145],
        ]}
        animateActive={animateActive}
        delay={0.6}
        duration={2.0}
        highlighted={isStep(1) || isStep(2)}
      />
      <PacketTrack
        points={[
          [486, 145],
          [522, 145],
        ]}
        animateActive={animateActive}
        delay={0.9}
        duration={1.6}
        highlighted={isStep(2)}
      />
      {/* Query retry loop */}
      <PacketTrack
        points={[
          [630, 116],
          [630, 96],
          [558, 96],
          [558, 116],
        ]}
        animateActive={animateActive}
        delay={1.1}
        duration={2.0}
        highlighted={isStep(2)}
      />
      <PacketTrack
        points={[
          [666, 145],
          [690, 145],
          [690, 178],
          [712, 178],
        ]}
        animateActive={animateActive}
        delay={1.2}
        duration={2.0}
        highlighted={isStep(2) || isStep(4)}
      />

      {/* 5. AI agent -> Documents branch */}
      <PacketTrack
        points={[
          [304, 204],
          [326, 204],
          [326, 247],
          [348, 247],
        ]}
        animateActive={animateActive}
        delay={0.7}
        duration={2.0}
        highlighted={isStep(1) || isStep(3)}
      />
      <PacketTrack
        points={[
          [486, 247],
          [522, 247],
        ]}
        animateActive={animateActive}
        delay={1.0}
        duration={1.6}
        highlighted={isStep(3)}
      />
      <PacketTrack
        points={[
          [668, 247],
          [690, 247],
          [690, 204],
          [712, 204],
        ]}
        animateActive={animateActive}
        delay={1.3}
        duration={2.0}
        highlighted={isStep(3) || isStep(4)}
      />

      {/* Annotations */}
      <text
        x="544"
        y="48"
        textAnchor="middle"
        fill="var(--muted)"
        fontSize="10"
        fontFamily="var(--font-mono)"
      >
        SAVED ANSWER FOUND (SKIPS AI)
      </text>
      <text
        x="246"
        y="132"
        fill="var(--muted)"
        fontSize="9.5"
        fontFamily="var(--font-mono)"
      >
        NO MATCH
      </text>
      <text
        x="594"
        y="89"
        textAnchor="middle"
        fill="var(--accent)"
        fontSize="9.5"
        fontFamily="var(--font-mono)"
      >
        UP TO 2 QUERY FIXES
      </text>
      <text
        x="440"
        y="314"
        textAnchor="middle"
        fill="var(--muted)"
        fontSize="10"
        fontFamily="var(--font-mono)"
      >
        BACKGROUND FILE INDEXING · MEANING &amp; KEYWORD SEARCH · SAFE READ-ONLY QUERIES
      </text>

      {/* Nodes */}
      <DiagramNode
        x={14}
        y={42}
        w={126}
        h={58}
        title="Your question"
        subtitle="Sent to the server"
        highlighted={isStep(0)}
        dimmed={hasFilter && !isStep(0)}
      />
      <DiagramNode
        x={162}
        y={42}
        w={142}
        h={58}
        title="Saved answers"
        subtitle="Reused if similar"
        highlighted={isStep(0)}
        dimmed={hasFilter && !isStep(0)}
      />
      <DiagramNode
        x={162}
        y={156}
        w={142}
        h={66}
        title="AI agent"
        subtitle="Picks the right tool"
        highlighted={isStep(1)}
        dimmed={hasFilter && !isStep(1)}
      />

      {/* Database Branch */}
      <DiagramNode
        x={348}
        y={116}
        w={138}
        h={58}
        title="Find tables"
        subtitle="Picks relevant data"
        highlighted={isStep(2)}
        dimmed={hasFilter && !isStep(2)}
      />
      <DiagramNode
        x={522}
        y={116}
        w={144}
        h={58}
        title="Safety check"
        subtitle="Read-only queries"
        highlighted={isStep(2)}
        dimmed={hasFilter && !isStep(2)}
      />

      {/* Document Search Branch */}
      <DiagramNode
        x={348}
        y={218}
        w={138}
        h={58}
        title="File indexing"
        subtitle="Docs and Drive"
        highlighted={isStep(3)}
        dimmed={hasFilter && !isStep(3)}
      />
      <DiagramNode
        x={522}
        y={218}
        w={146}
        h={58}
        title="Document search"
        subtitle="Meaning and keywords"
        highlighted={isStep(3)}
        dimmed={hasFilter && !isStep(3)}
      />

      {/* Output */}
      <DiagramNode
        x={712}
        y={156}
        w={148}
        h={66}
        title="Answer"
        subtitle="Text, table or chart"
        accentFill={isStep(4)}
        highlighted={isStep(4)}
        dimmed={hasFilter && !isStep(4)}
      />
    </svg>
  );
}

function ShiftlySvg({
  animateActive,
  activeStep,
}: {
  animateActive: boolean;
  activeStep: number | null;
}) {
  const isStep = (step: number) => activeStep === step;
  const hasFilter = activeStep !== null;

  return (
    <svg
      viewBox="0 0 880 340"
      role="img"
      aria-label="Diagram showing how Shiftly plans a database migration in the cloud while moving all private data inside the customer's own network."
      className="h-auto w-full select-none"
    >
      {/* Left Zone: Cloud Planner (Structure Only) */}
      <rect
        x="14"
        y="18"
        width="354"
        height="304"
        rx="16"
        fill="var(--surface)"
        fillOpacity="0.45"
        stroke="var(--line-strong)"
        strokeWidth="1"
      />
      <text
        x="28"
        y="40"
        fill="var(--muted)"
        fontSize="10.5"
        fontFamily="var(--font-mono)"
      >
        CLOUD PLANNER (STRUCTURE ONLY)
      </text>

      {/* Right Zone: Customer Network (Private) */}
      <rect
        x="424"
        y="18"
        width="440"
        height="304"
        rx="16"
        fill="var(--surface)"
        fillOpacity="0.45"
        stroke="var(--accent)"
        strokeWidth="1.25"
        strokeDasharray="6 4"
      />
      <text
        x="440"
        y="40"
        fill="var(--accent)"
        fontSize="10.5"
        fontFamily="var(--font-mono)"
      >
        CUSTOMER NETWORK (PRIVATE)
      </text>

      {/* Dashed Vertical Boundary & Privacy Guard Label */}
      <line
        x1="396"
        y1="14"
        x2="396"
        y2="326"
        stroke="var(--accent)"
        strokeWidth="1.75"
        strokeDasharray="5 5"
      />

      {/* Step 0: Local agent reads source structure */}
      <PacketTrack
        points={[
          [616, 106],
          [512, 106],
          [512, 136],
        ]}
        animateActive={animateActive}
        duration={2.0}
        highlighted={isStep(0)}
      />

      {/* Step 0 -> 1: Structure metadata crosses boundary to AI planner */}
      <PacketTrack
        points={[
          [440, 152],
          [374, 152],
          [374, 114],
          [354, 114],
        ]}
        animateActive={animateActive}
        delay={0.3}
        duration={2.1}
        highlighted={isStep(0) || isStep(1)}
      />

      {/* Step 1: AI planner <-> Plan checker loop */}
      <PacketTrack
        points={[
          [266, 134],
          [266, 198],
        ]}
        animateActive={animateActive}
        delay={0.5}
        duration={1.8}
        highlighted={isStep(1)}
      />
      <PacketTrack
        points={[
          [298, 198],
          [298, 134],
        ]}
        animateActive={animateActive}
        delay={0.8}
        duration={1.8}
        highlighted={isStep(1)}
      />

      {/* Step 2: Human review loop & approved plan dispatched across boundary */}
      <PacketTrack
        points={[
          [190, 96],
          [208, 96],
        ]}
        animateActive={animateActive}
        delay={0.6}
        duration={1.5}
        highlighted={isStep(2)}
      />
      <PacketTrack
        points={[
          [190, 118],
          [199, 118],
          [199, 184],
          [440, 184],
        ]}
        animateActive={animateActive}
        delay={0.9}
        duration={2.4}
        highlighted={isStep(2)}
      />

      {/* Step 3: Local agent moves data from source to target database */}
      <PacketTrack
        points={[
          [584, 162],
          [600, 162],
          [600, 114],
          [616, 114],
        ]}
        animateActive={animateActive}
        delay={1.0}
        duration={2.0}
        highlighted={isStep(3)}
      />
      <PacketTrack
        points={[
          [732, 134],
          [732, 198],
        ]}
        animateActive={animateActive}
        delay={1.2}
        duration={1.8}
        highlighted={isStep(3)}
      />
      <PacketTrack
        points={[
          [584, 180],
          [600, 180],
          [600, 228],
          [616, 228],
        ]}
        animateActive={animateActive}
        delay={1.3}
        duration={2.0}
        highlighted={isStep(3)}
      />

      {/* Step 4: Live progress & recovery updates back to Web app */}
      <PacketTrack
        points={[
          [512, 196],
          [512, 272],
          [108, 272],
          [108, 258],
        ]}
        animateActive={animateActive}
        delay={1.4}
        duration={2.7}
        highlighted={isStep(4)}
      />
      <PacketTrack
        points={[
          [108, 198],
          [108, 134],
        ]}
        animateActive={animateActive}
        delay={1.6}
        duration={1.9}
        highlighted={isStep(4)}
      />
      <PacketTrack
        points={[
          [190, 224],
          [202, 224],
          [202, 108],
          [208, 108],
        ]}
        animateActive={animateActive}
        delay={1.8}
        duration={2.2}
        highlighted={isStep(4)}
      />

      {/* Boundary pill overlays so dashed line stays crisp behind labels */}
      <rect
        x="342"
        y="141"
        width="108"
        height="18"
        rx="9"
        fill="var(--bg)"
        stroke="var(--line-strong)"
        strokeWidth="1"
      />
      <text
        x="396"
        y="153"
        textAnchor="middle"
        fill="var(--muted)"
        fontSize="8.5"
        fontFamily="var(--font-mono)"
      >
        STRUCTURE ONLY
      </text>

      <rect
        x="344"
        y="175"
        width="104"
        height="18"
        rx="9"
        fill="var(--bg)"
        stroke="var(--line-strong)"
        strokeWidth="1"
      />
      <text
        x="396"
        y="187"
        textAnchor="middle"
        fill="var(--muted)"
        fontSize="8.5"
        fontFamily="var(--font-mono)"
      >
        APPROVED PLAN
      </text>

      <rect
        x="312"
        y="289"
        width="168"
        height="22"
        rx="11"
        fill="var(--bg)"
        stroke="var(--accent)"
        strokeWidth="1"
      />
      <text
        x="396"
        y="304"
        textAnchor="middle"
        fill="var(--accent)"
        fontSize="9.5"
        fontWeight="600"
        fontFamily="var(--font-mono)"
      >
        RAW DATA NEVER LEAVES
      </text>

      {/* Cloud Planner Nodes */}
      <DiagramNode
        x={26}
        y={74}
        w={164}
        h={60}
        title="Web app"
        subtitle="Review and live progress"
        highlighted={isStep(0) || isStep(2) || isStep(4)}
        dimmed={hasFilter && !isStep(0) && !isStep(2) && !isStep(4)}
      />
      <DiagramNode
        x={208}
        y={74}
        w={146}
        h={60}
        title="AI planner"
        subtitle="Drafts the plan"
        highlighted={isStep(1) || isStep(2)}
        dimmed={hasFilter && !isStep(1) && !isStep(2)}
      />
      <DiagramNode
        x={208}
        y={198}
        w={146}
        h={60}
        title="Plan checker"
        subtitle="Finds errors early"
        highlighted={isStep(1)}
        dimmed={hasFilter && !isStep(1)}
      />
      <DiagramNode
        x={26}
        y={198}
        w={164}
        h={60}
        title="Recovery"
        subtitle="Retries and re-plans"
        highlighted={isStep(4)}
        dimmed={hasFilter && !isStep(4)}
      />

      {/* Customer Network Nodes */}
      <DiagramNode
        x={440}
        y={136}
        w={144}
        h={60}
        title="Local agent"
        subtitle="Runs in your network"
        highlighted={isStep(0) || isStep(2) || isStep(3) || isStep(4)}
        dimmed={
          hasFilter && !isStep(0) && !isStep(2) && !isStep(3) && !isStep(4)
        }
      />
      <DiagramNode
        x={616}
        y={74}
        w={232}
        h={60}
        title="Source data"
        subtitle="Your databases"
        highlighted={isStep(0) || isStep(3)}
        dimmed={hasFilter && !isStep(0) && !isStep(3)}
      />
      <DiagramNode
        x={616}
        y={198}
        w={232}
        h={60}
        title="Target database"
        subtitle="Final merged data"
        accentFill={isStep(3)}
        highlighted={isStep(3)}
        dimmed={hasFilter && !isStep(3)}
      />
    </svg>
  );
}

function QuoteForgeSvg({
  animateActive,
  activeStep,
}: {
  animateActive: boolean;
  activeStep: number | null;
}) {
  const isStep = (step: number) => activeStep === step;
  const hasFilter = activeStep !== null;

  return (
    <svg
      viewBox="0 0 880 340"
      role="img"
      aria-label="Diagram showing how QuoteForge collects marketplace inquiries, scores leads with AI, matches catalog products, lets staff review quotes, and exports PDFs."
      className="h-auto w-full select-none"
    >
      {/* 1. Inquiries -> Secure storage */}
      <PacketTrack
        points={[
          [162, 180],
          [194, 180],
        ]}
        animateActive={animateActive}
        duration={1.8}
        highlighted={isStep(0)}
      />

      {/* 2. Secure storage <-> AI lead scoring */}
      <PacketTrack
        points={[
          [248, 148],
          [248, 92],
        ]}
        animateActive={animateActive}
        delay={0.25}
        duration={1.8}
        highlighted={isStep(1)}
      />
      <PacketTrack
        points={[
          [280, 92],
          [280, 148],
        ]}
        animateActive={animateActive}
        delay={0.5}
        duration={1.8}
        highlighted={isStep(1)}
      />

      {/* 3. Scored lead -> Product match */}
      <PacketTrack
        points={[
          [334, 180],
          [372, 180],
        ]}
        animateActive={animateActive}
        delay={0.65}
        duration={1.8}
        highlighted={isStep(1) || isStep(2)}
      />

      {/* 4. Product catalog -> Product match */}
      <PacketTrack
        points={[
          [444, 92],
          [444, 148],
        ]}
        animateActive={animateActive}
        delay={0.8}
        duration={1.8}
        highlighted={isStep(2)}
      />

      {/* 5. Draft quote + reply -> Quote editor */}
      <PacketTrack
        points={[
          [516, 180],
          [554, 180],
        ]}
        animateActive={animateActive}
        delay={0.95}
        duration={1.8}
        highlighted={isStep(2) || isStep(3)}
      />

      {/* 6. Custom variation saved back to catalog */}
      <PacketTrack
        points={[
          [594, 148],
          [594, 92],
        ]}
        animateActive={animateActive}
        delay={1.1}
        duration={1.8}
        highlighted={isStep(3)}
      />

      {/* 7. Quote editor -> PDF quote */}
      <PacketTrack
        points={[
          [700, 180],
          [738, 180],
        ]}
        animateActive={animateActive}
        delay={1.2}
        duration={1.8}
        highlighted={isStep(3) || isStep(4)}
      />

      {/* 8. Saved template -> PDF quote */}
      <PacketTrack
        points={[
          [620, 62],
          [800, 62],
          [800, 148],
        ]}
        animateActive={animateActive}
        delay={1.35}
        duration={2.4}
        highlighted={isStep(4)}
      />

      <text
        x="440"
        y="286"
        textAnchor="middle"
        fill="var(--muted)"
        fontSize="10"
        fontFamily="var(--font-mono)"
      >
        COLLECT INQUIRIES → SCORE LEAD → MATCH PRODUCTS → EDIT QUOTE → EXPORT PDF
      </text>

      {/* Upper Nodes: AI lead scoring + Product catalog */}
      <DiagramNode
        x={176}
        y={32}
        w={178}
        h={60}
        title="AI lead scoring"
        subtitle="Score and summary"
        highlighted={isStep(1)}
        dimmed={hasFilter && !isStep(1)}
      />
      <DiagramNode
        x={410}
        y={32}
        w={210}
        h={60}
        title="Product catalog"
        subtitle="Items and templates"
        highlighted={isStep(2) || isStep(3) || isStep(4)}
        dimmed={hasFilter && !isStep(2) && !isStep(3) && !isStep(4)}
      />

      {/* Main 5 Pipeline Stages */}
      <DiagramNode
        x={16}
        y={148}
        w={146}
        h={64}
        title="Inquiries"
        subtitle="IndiaMART and manual"
        highlighted={isStep(0)}
        dimmed={hasFilter && !isStep(0)}
      />
      <DiagramNode
        x={194}
        y={148}
        w={140}
        h={64}
        title="Secure storage"
        subtitle="Removes duplicates"
        highlighted={isStep(0) || isStep(1)}
        dimmed={hasFilter && !isStep(0) && !isStep(1)}
      />
      <DiagramNode
        x={372}
        y={148}
        w={144}
        h={64}
        title="Product match"
        subtitle="Prices and tax"
        highlighted={isStep(2)}
        dimmed={hasFilter && !isStep(2)}
      />
      <DiagramNode
        x={554}
        y={148}
        w={146}
        h={64}
        title="Quote editor"
        subtitle="Edit and reuse items"
        highlighted={isStep(3)}
        dimmed={hasFilter && !isStep(3)}
      />
      <DiagramNode
        x={738}
        y={148}
        w={124}
        h={64}
        title="PDF quote"
        subtitle="Ready to send"
        accentFill={isStep(4)}
        highlighted={isStep(4)}
        dimmed={hasFilter && !isStep(4)}
      />
    </svg>
  );
}

export function ProjectArchitectureDiagram({
  project,
  activeStep = null,
  compact = false,
  className = "",
}: ProjectArchitectureDiagramProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [inView, setInView] = useState(true);
  const [tabActive, setTabActive] = useState(true);

  useEffect(() => {
    const el = wrapperRef.current;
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

  if (project.cover && project.cover.trim().length > 0) {
    return (
      <div
        ref={wrapperRef}
        className={`relative overflow-hidden rounded-2xl border border-line bg-surface ${
          compact ? "aspect-[16/9]" : "aspect-[16/10]"
        } ${className}`}
      >
        <Image
          src={project.cover}
          alt={`${project.title} preview`}
          fill
          sizes="(max-width: 768px) 92vw, 760px"
          className="object-cover"
        />
      </div>
    );
  }

  const animateActive = !shouldReduceMotion && inView && tabActive;

  return (
    <div
      ref={wrapperRef}
      className={`overflow-hidden rounded-2xl border border-line bg-bg/80 p-3 sm:p-4 ${className}`}
    >
      {project.slug === "askcore" ? (
        <AskcoreSvg
          animateActive={animateActive}
          activeStep={activeStep}
        />
      ) : project.slug === "shiftly" ? (
        <ShiftlySvg
          animateActive={animateActive}
          activeStep={activeStep}
        />
      ) : (
        <QuoteForgeSvg
          animateActive={animateActive}
          activeStep={activeStep}
        />
      )}
    </div>
  );
}
