export interface DiagramStepInfo {
  id: string;
  label: string;
  caption: string;
  tech?: string;
}

export const DIAGRAM_STEPS_BY_SLUG: Record<string, DiagramStepInfo[]> = {
  askcore: [
    {
      id: "cache",
      label: "Question and saved answers",
      caption:
        "Every incoming question is checked against saved past answers before calling an AI model.",
      tech: "POST /conversations/chat checked against 2-tier Redis + pgvector semantic cache",
    },
    {
      id: "agent",
      label: "The AI agent decides",
      caption:
        "If no saved answer matches, the AI agent reviews your company's rules and picks the right tool.",
      tech: "LangGraph ReAct orchestrator with organization-scoped safety checks and file inventory",
    },
    {
      id: "sql",
      label: "Safe database queries",
      caption:
        "For database questions, it finds the right tables, runs a read-only query, and retries twice if needed.",
      tech: "pgvector schema retrieval, AST read-only SQL validation, and up to 2 self-correction retries",
    },
    {
      id: "rag",
      label: "Document search",
      caption:
        "Files from uploads and Google Drive are indexed so the assistant can match meaning and exact keywords.",
      tech: "Celery + Redis indexing into pgvector + GIN index; rag_search merges with Reciprocal Rank Fusion",
    },
    {
      id: "emit",
      label: "Answer and save",
      caption:
        "The final reply streams as text, tables or charts, and gets saved so future repeats skip the AI.",
      tech: "emit_ui_blocks (Markdown, tables, charts) persisted back to Redis + pgvector cache",
    },
  ],
  shiftly: [
    {
      id: "introspect",
      label: "Read the structure only",
      caption:
        "A small program inside the customer's network reads table and column names without copying raw rows.",
      tech: "On-premise Docker agent inspects PostgreSQL, MySQL, MongoDB, Oracle, MSSQL, and files",
    },
    {
      id: "planner",
      label: "Draft and check the plan",
      caption:
        "The AI planner builds a step-by-step plan and checks data types and table links automatically.",
      tech: "9-node LangGraph StateGraph produces TransformationPlanAST with up to 3 auto-correction loops",
    },
    {
      id: "hitl",
      label: "Human approval",
      caption:
        "The system pauses so an engineer can inspect the visual plan, request changes, and approve it.",
      tech: "LangGraph interrupt() pauses for React Flow review and natural-language or manual edits",
    },
    {
      id: "etl",
      label: "Move the data",
      caption:
        "Inside the customer's network, data streams in small batches, transforms safely, and loads into one target.",
      tech: "Keyset pagination, Polars transforms, disk-backed DuckDB staging merges, and Pre/Post DDL",
    },
    {
      id: "telemetry",
      label: "Live progress and recovery",
      caption:
        "Engineers watch live progress in the web app while automatic retries and checkpoints handle failures.",
      tech: "Monotonic checkpoints, SKIP LOCKED scheduling, WebSocket updates, and RecoveryRouter replanning",
    },
  ],
  quoteforge: [
    {
      id: "intake",
      label: "Collect inquiries",
      caption:
        "Buyer messages from IndiaMART and manual channels are pulled in safely with duplicates removed.",
      tech: "Fernet-encrypted IndiaMART CRM API sync plus TradeIndia, JustDial, and manual leads in PostgreSQL",
    },
    {
      id: "scoring",
      label: "Score the lead",
      caption:
        "AI reads each inquiry, picks out what the buyer needs, scores urgency, and suggests a reply.",
      tech: "LangChain + Gemini 2.5 Flash structured JSON scoring (0–100) with token and latency logs",
    },
    {
      id: "matcher",
      label: "Match products and prices",
      caption:
        "The app matches requested items against the product catalog, adds 18% GST tax, and drafts a quote.",
      tech: "Deterministic priority-weighted keyword matching (2x product name weight), 18% GST total, QT draft",
    },
    {
      id: "builder",
      label: "Review and edit the quote",
      caption:
        "Sales staff search products, adjust quantities and prices, and save custom product changes for later quotes.",
      tech: "Next.js Command-K search, inline item edits, and reusable product variations in PostgreSQL",
    },
    {
      id: "pdf",
      label: "Export a branded PDF",
      caption:
        "Saved quote templates fill in item lists and tax totals to export a clean, print-ready PDF.",
      tech: "HTML and Tailwind placeholder templates with item loops and CGST/SGST/IGST print-ready PDF",
    },
  ],
};

export function getDiagramSteps(slug: string): DiagramStepInfo[] {
  return DIAGRAM_STEPS_BY_SLUG[slug] ?? [];
}
