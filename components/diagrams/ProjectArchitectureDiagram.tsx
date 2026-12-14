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
      aria-label="Askcore real production workflow: semantic cache, LangGraph ReAct orchestrator, guarded NL-to-SQL reflection loop, hybrid RRF RAG, and emit_ui_blocks"
      className="h-auto w-full select-none"
    >
      {/* 1. User Query -> Semantic Cache */}
      <PacketTrack
        points={[
          [128, 71],
          [168, 71],
        ]}
        animateActive={animateActive}
        duration={1.6}
        highlighted={isStep(0)}
      />

      {/* 2. Semantic Cache Hit Bypass -> emit_ui_blocks */}
      <PacketTrack
        points={[
          [300, 58],
          [786, 58],
          [786, 156],
        ]}
        animateActive={animateActive}
        delay={0.3}
        duration={3.1}
        highlighted={isStep(0) || isStep(4)}
      />

      {/* 3. Semantic Cache Miss -> LangGraph ReAct */}
      <PacketTrack
        points={[
          [234, 98],
          [234, 156],
        ]}
        animateActive={animateActive}
        delay={0.4}
        duration={1.5}
        highlighted={isStep(0) || isStep(1)}
      />

      {/* 4. ReAct -> SQL Branch */}
      <PacketTrack
        points={[
          [300, 174],
          [324, 174],
          [324, 145],
          [348, 145],
        ]}
        animateActive={animateActive}
        delay={0.6}
        duration={2.0}
        highlighted={isStep(1) || isStep(2)}
      />
      <PacketTrack
        points={[
          [484, 145],
          [522, 145],
        ]}
        animateActive={animateActive}
        delay={0.9}
        duration={1.6}
        highlighted={isStep(2)}
      />
      {/* SQL Reflection Retry Loop */}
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

      {/* 5. ReAct -> RAG / Ingestion Branch */}
      <PacketTrack
        points={[
          [300, 204],
          [324, 204],
          [324, 247],
          [348, 247],
        ]}
        animateActive={animateActive}
        delay={0.7}
        duration={2.0}
        highlighted={isStep(1) || isStep(3)}
      />
      <PacketTrack
        points={[
          [484, 247],
          [522, 247],
        ]}
        animateActive={animateActive}
        delay={1.0}
        duration={1.6}
        highlighted={isStep(3)}
      />
      <PacketTrack
        points={[
          [666, 247],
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
        SEMANTIC CACHE HIT (BYPASS LLM)
      </text>
      <text
        x="252"
        y="132"
        fill="var(--muted)"
        fontSize="9.5"
        fontFamily="var(--font-mono)"
      >
        MISS
      </text>
      <text
        x="594"
        y="89"
        textAnchor="middle"
        fill="var(--accent)"
        fontSize="9.5"
        fontFamily="var(--font-mono)"
      >
        2x SQL SELF-CORRECTION
      </text>
      <text
        x="440"
        y="314"
        textAnchor="middle"
        fill="var(--muted)"
        fontSize="10"
        fontFamily="var(--font-mono)"
      >
        ASYNC CELERY + REDIS INDEXING · PGVECTOR HNSW + GIN · READ-ONLY AST VALIDATION
      </text>

      {/* Nodes */}
      <DiagramNode
        x={18}
        y={42}
        w={110}
        h={58}
        title="User Query"
        subtitle="FastAPI /chat"
        highlighted={isStep(0)}
        dimmed={hasFilter && !isStep(0)}
      />
      <DiagramNode
        x={168}
        y={42}
        w={132}
        h={58}
        title="Semantic Cache"
        subtitle="Redis · pgvector"
        highlighted={isStep(0)}
        dimmed={hasFilter && !isStep(0)}
      />
      <DiagramNode
        x={168}
        y={156}
        w={132}
        h={66}
        title="LangGraph ReAct"
        subtitle="Guardrails · Tools"
        highlighted={isStep(1)}
        dimmed={hasFilter && !isStep(1)}
      />

      {/* SQL Branch */}
      <DiagramNode
        x={348}
        y={116}
        w={136}
        h={58}
        title="Schema Vector"
        subtitle="Top-K Tables · FK"
        highlighted={isStep(2)}
        dimmed={hasFilter && !isStep(2)}
      />
      <DiagramNode
        x={522}
        y={116}
        w={144}
        h={58}
        title="SQL Guardrail"
        subtitle="AST · Read-Only DB"
        highlighted={isStep(2)}
        dimmed={hasFilter && !isStep(2)}
      />

      {/* RAG Branch */}
      <DiagramNode
        x={348}
        y={218}
        w={136}
        h={58}
        title="Celery + Redis"
        subtitle="Docs & Drive Sync"
        highlighted={isStep(3)}
        dimmed={hasFilter && !isStep(3)}
      />
      <DiagramNode
        x={522}
        y={218}
        w={144}
        h={58}
        title="Hybrid RRF"
        subtitle="pgvector + GIN"
        highlighted={isStep(3)}
        dimmed={hasFilter && !isStep(3)}
      />

      {/* Output */}
      <DiagramNode
        x={712}
        y={156}
        w={148}
        h={66}
        title="emit_ui_blocks"
        subtitle="MD · Table · Chart"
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
      aria-label="Shiftly split control plane and customer VPC Docker data plane architecture diagram"
      className="h-auto w-full select-none"
    >
      {/* Left Zone: Control Plane (Cloud · Metadata Only) */}
      <rect
        x="18"
        y="18"
        width="350"
        height="304"
        rx="16"
        fill="var(--surface)"
        fillOpacity="0.45"
        stroke="var(--line-strong)"
        strokeWidth="1"
      />
      <text
        x="34"
        y="40"
        fill="var(--muted)"
        fontSize="10.5"
        fontFamily="var(--font-mono)"
      >
        CONTROL PLANE (METADATA ONLY)
      </text>

      {/* Right Zone: Customer VPC (On-Premise Data Plane) */}
      <rect
        x="424"
        y="18"
        width="438"
        height="304"
        rx="16"
        fill="var(--surface)"
        fillOpacity="0.45"
        stroke="var(--accent)"
        strokeWidth="1.25"
        strokeDasharray="6 4"
      />
      <text
        x="442"
        y="40"
        fill="var(--accent)"
        fontSize="10.5"
        fontFamily="var(--font-mono)"
      >
        CUSTOMER VPC (DOCKER DATA PLANE)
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

      {/* Step 0: Docker Agent reads native source catalogs */}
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

      {/* Step 0 -> 1: Metadata-only AST crosses boundary to LangGraph Planner */}
      <PacketTrack
        points={[
          [442, 152],
          [374, 152],
          [374, 114],
          [356, 114],
        ]}
        animateActive={animateActive}
        delay={0.3}
        duration={2.1}
        highlighted={isStep(0) || isStep(1)}
      />

      {/* Step 1: LangGraph 9-node StateGraph <-> Schema Validator auto-correct loop */}
      <PacketTrack
        points={[
          [268, 134],
          [268, 198],
        ]}
        animateActive={animateActive}
        delay={0.5}
        duration={1.8}
        highlighted={isStep(1)}
      />
      <PacketTrack
        points={[
          [300, 198],
          [300, 134],
        ]}
        animateActive={animateActive}
        delay={0.8}
        duration={1.8}
        highlighted={isStep(1)}
      />

      {/* Step 2: HITL review loop & approved Plan AST dispatch across boundary */}
      <PacketTrack
        points={[
          [180, 96],
          [212, 96],
        ]}
        animateActive={animateActive}
        delay={0.6}
        duration={1.5}
        highlighted={isStep(2)}
      />
      <PacketTrack
        points={[
          [180, 118],
          [194, 118],
          [194, 184],
          [442, 184],
        ]}
        animateActive={animateActive}
        delay={0.9}
        duration={2.4}
        highlighted={isStep(2)}
      />

      {/* Step 3: Local Keyset + Polars ETL -> DuckDB staging & Pre/Post DDL target */}
      <PacketTrack
        points={[
          [582, 162],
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
          [582, 180],
          [600, 180],
          [600, 228],
          [616, 228],
        ]}
        animateActive={animateActive}
        delay={1.3}
        duration={2.0}
        highlighted={isStep(3)}
      />

      {/* Step 4: Throttled telemetry & checkpoint state -> Recovery & WebSocket UI */}
      <PacketTrack
        points={[
          [512, 196],
          [512, 272],
          [106, 272],
          [106, 258],
        ]}
        animateActive={animateActive}
        delay={1.4}
        duration={2.7}
        highlighted={isStep(4)}
      />
      <PacketTrack
        points={[
          [106, 198],
          [106, 134],
        ]}
        animateActive={animateActive}
        delay={1.6}
        duration={1.9}
        highlighted={isStep(4)}
      />
      <PacketTrack
        points={[
          [180, 224],
          [202, 224],
          [202, 108],
          [212, 108],
        ]}
        animateActive={animateActive}
        delay={1.8}
        duration={2.2}
        highlighted={isStep(4)}
      />

      {/* Boundary pill overlays so dashed line stays crisp behind labels */}
      <rect
        x="346"
        y="141"
        width="100"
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
        METADATA AST
      </text>

      <rect
        x="348"
        y="175"
        width="96"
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
        SIGNED PLAN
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
        RAW DATA NEVER CROSSES
      </text>

      {/* Control Plane Nodes */}
      <DiagramNode
        x={32}
        y={74}
        w={148}
        h={60}
        title="Next.js & FastAPI"
        subtitle="React Flow · HITL · WS"
        highlighted={isStep(0) || isStep(2) || isStep(4)}
        dimmed={hasFilter && !isStep(0) && !isStep(2) && !isStep(4)}
      />
      <DiagramNode
        x={212}
        y={74}
        w={144}
        h={60}
        title="LangGraph Planner"
        subtitle="9-node AST & Gemini"
        highlighted={isStep(1) || isStep(2)}
        dimmed={hasFilter && !isStep(1) && !isStep(2)}
      />
      <DiagramNode
        x={212}
        y={198}
        w={144}
        h={60}
        title="Schema Validator"
        subtitle="Feasibility & FK DFS"
        highlighted={isStep(1)}
        dimmed={hasFilter && !isStep(1)}
      />
      <DiagramNode
        x={32}
        y={198}
        w={148}
        h={60}
        title="Recovery & DAG"
        subtitle="SKIP LOCKED · Replan"
        highlighted={isStep(4)}
        dimmed={hasFilter && !isStep(4)}
      />

      {/* Customer VPC Data Plane Nodes */}
      <DiagramNode
        x={442}
        y={136}
        w={140}
        h={60}
        title="Docker Agent"
        subtitle="Token · Checkpoints"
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
        title="Sources & Polars ETL"
        subtitle="PG · MySQL · Mongo · Oracle"
        highlighted={isStep(0) || isStep(3)}
        dimmed={hasFilter && !isStep(0) && !isStep(3)}
      />
      <DiagramNode
        x={616}
        y={198}
        w={232}
        h={60}
        title="DuckDB & Target DB"
        subtitle="Disk merge · Pre/Post DDL"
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
      aria-label="QuoteForge architecture: encrypted IndiaMART intake, LangChain and Gemini lead scoring, priority catalog matcher, Command-K builder with product variations, and branded GST PDF export"
      className="h-auto w-full select-none"
    >
      {/* 1. Intake -> FastAPI & PostgreSQL */}
      <PacketTrack
        points={[
          [154, 180],
          [192, 180],
        ]}
        animateActive={animateActive}
        duration={1.8}
        highlighted={isStep(0)}
      />

      {/* 2. FastAPI <-> LangChain + Gemini Scoring */}
      <PacketTrack
        points={[
          [246, 148],
          [246, 92],
        ]}
        animateActive={animateActive}
        delay={0.25}
        duration={1.8}
        highlighted={isStep(1)}
      />
      <PacketTrack
        points={[
          [278, 92],
          [278, 148],
        ]}
        animateActive={animateActive}
        delay={0.5}
        duration={1.8}
        highlighted={isStep(1)}
      />

      {/* 3. Scored Lead -> Priority Catalog Matcher */}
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

      {/* 4. Catalog & Templates -> Priority Matcher */}
      <PacketTrack
        points={[
          [446, 92],
          [446, 148],
        ]}
        animateActive={animateActive}
        delay={0.8}
        duration={1.8}
        highlighted={isStep(2)}
      />

      {/* 5. Draft Quote + Reply -> Command-K Builder */}
      <PacketTrack
        points={[
          [520, 180],
          [558, 180],
        ]}
        animateActive={animateActive}
        delay={0.95}
        duration={1.8}
        highlighted={isStep(2) || isStep(3)}
      />

      {/* 6. Custom variation saved back to Catalog */}
      <PacketTrack
        points={[
          [596, 148],
          [596, 92],
        ]}
        animateActive={animateActive}
        delay={1.1}
        duration={1.8}
        highlighted={isStep(3)}
      />

      {/* 7. Builder -> Branded PDF */}
      <PacketTrack
        points={[
          [704, 180],
          [742, 180],
        ]}
        animateActive={animateActive}
        delay={1.2}
        duration={1.8}
        highlighted={isStep(3) || isStep(4)}
      />

      {/* 8. HTML Template Compiler -> Branded PDF */}
      <PacketTrack
        points={[
          [620, 62],
          [801, 62],
          [801, 148],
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
        INDIAMART SYNC → LANGCHAIN SCORING → PRIORITY MATCHING → CMD+K BUILDER → BRANDED PDF
      </text>

      {/* Upper Nodes: AI Scoring + Catalog & Variations/Templates */}
      <DiagramNode
        x={176}
        y={32}
        w={178}
        h={60}
        title="LangChain & Gemini"
        subtitle="Score · Pitch · UsageLog"
        highlighted={isStep(1)}
        dimmed={hasFilter && !isStep(1)}
      />
      <DiagramNode
        x={410}
        y={32}
        w={210}
        h={60}
        title="Catalog & Templates"
        subtitle="SKUs · Variations · HTML"
        highlighted={isStep(2) || isStep(3) || isStep(4)}
        dimmed={hasFilter && !isStep(2) && !isStep(3) && !isStep(4)}
      />

      {/* Main 5 Pipeline Stages */}
      <DiagramNode
        x={18}
        y={148}
        w={136}
        h={64}
        title="Lead Channels"
        subtitle="IndiaMART · Manual"
        highlighted={isStep(0)}
        dimmed={hasFilter && !isStep(0)}
      />
      <DiagramNode
        x={192}
        y={148}
        w={142}
        h={64}
        title="FastAPI & PG"
        subtitle="Dedup · Fernet keys"
        highlighted={isStep(0) || isStep(1)}
        dimmed={hasFilter && !isStep(0) && !isStep(1)}
      />
      <DiagramNode
        x={372}
        y={148}
        w={148}
        h={64}
        title="Catalog Matcher"
        subtitle="2x weight · 18% GST"
        highlighted={isStep(2)}
        dimmed={hasFilter && !isStep(2)}
      />
      <DiagramNode
        x={558}
        y={148}
        w={146}
        h={64}
        title="Quote Builder"
        subtitle="Cmd+K · Variations"
        highlighted={isStep(3)}
        dimmed={hasFilter && !isStep(3)}
      />
      <DiagramNode
        x={742}
        y={148}
        w={118}
        h={64}
        title="Branded PDF"
        subtitle="GST Print Export"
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
