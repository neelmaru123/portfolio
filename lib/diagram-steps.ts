export interface DiagramStepInfo {
  id: string;
  label: string;
  caption: string;
}

export const DIAGRAM_STEPS_BY_SLUG: Record<string, DiagramStepInfo[]> = {
  askcore: [
    {
      id: "cache",
      label: "Query & Semantic Cache",
      caption:
        "Incoming /conversations/chat queries are embedded and checked against a 2-tier Redis + pgvector semantic cache before calling an LLM.",
    },
    {
      id: "agent",
      label: "LangGraph ReAct Agent",
      caption:
        "On a cache miss, a LangGraph ReAct orchestrator loads conversation history, guardrails, and document inventory to select tools.",
    },
    {
      id: "sql",
      label: "NL-to-SQL & Reflection Loop",
      caption:
        "Pgvector schema retrieval picks top-K tables and foreign keys; SQL passes AST read-only guardrails with up to 2 self-correction retries.",
    },
    {
      id: "rag",
      label: "Async Ingestion & Hybrid RRF",
      caption:
        "Celery + Redis index PDF, Office, HTML, and Drive files into pgvector + GIN; rag_search fuses query variants with Reciprocal Rank Fusion.",
    },
    {
      id: "emit",
      label: "emit_ui_blocks & Cache Write",
      caption:
        "The agent emits structured markdown, table, or chart blocks for the UI and writes reusable answers back into the semantic cache.",
    },
  ],
  shiftly: [
    {
      id: "introspect",
      label: "Zero-Raw-Data Introspection",
      caption:
        "The on-premise Docker agent inspects native catalogs across PostgreSQL, MySQL, MongoDB, Oracle, MSSQL, and files—sending only schema metadata to the control plane.",
    },
    {
      id: "planner",
      label: "LangGraph 9-Node AST & Validator",
      caption:
        "A 9-node LangGraph StateGraph synthesizes a strongly typed TransformationPlanAST, validated for type casts and circular FK cycles with up to 3 auto-correction loops.",
    },
    {
      id: "hitl",
      label: "HITL Approval & Plan Dispatch",
      caption:
        "LangGraph pauses via interrupt() for React Flow blueprint review, natural-language or manual edits, then dispatches the versioned plan across the boundary.",
    },
    {
      id: "etl",
      label: "Polars & DuckDB Streaming ETL",
      caption:
        "Inside the customer VPC, keyset pagination chunks data for deterministic Polars transforms, disk-backed DuckDB staging merges, and two-phase Pre/Post DDL.",
    },
    {
      id: "telemetry",
      label: "WebSocket Telemetry & Recovery",
      caption:
        "Monotonic checkpoints, SKIP LOCKED scheduling, and throttled telemetry stream live to the UI while RecoveryRouter handles retries and sanitized replanning.",
    },
  ],
  quoteforge: [
    {
      id: "intake",
      label: "IndiaMART & Multi-Channel Intake",
      caption:
        "Fernet-encrypted IndiaMART CRM API sync pulls buyer inquiries alongside TradeIndia, JustDial, and manual leads—deduplicated into multi-tenant PostgreSQL.",
    },
    {
      id: "scoring",
      label: "LangChain + Gemini Lead Scoring",
      caption:
        "A structured LangChain + Gemini 2.5 Flash pipeline extracts product intent, sentiment, a 0–100 lead score, and a pitch while logging token cost and latency.",
    },
    {
      id: "matcher",
      label: "Priority-Weighted Catalog Match",
      caption:
        "Deterministic keyword matching weights requested product names double over inquiry text, maps active catalog SKUs, computes 18% GST, and drafts QT quotes + replies.",
    },
    {
      id: "builder",
      label: "Command-K Builder & Variations",
      caption:
        "Sales teams refine line items, quantities, pricing, and HTML specs in Next.js, saving modified descriptions back as reusable product variations.",
    },
    {
      id: "pdf",
      label: "Custom Templates & Branded PDF",
      caption:
        "Dynamic HTML/Tailwind placeholder templates compile item loops, HSN codes, and CGST/SGST/IGST breakdowns into one-click print-ready PDF quotations.",
    },
  ],
};

export function getDiagramSteps(slug: string): DiagramStepInfo[] {
  return DIAGRAM_STEPS_BY_SLUG[slug] ?? [];
}
