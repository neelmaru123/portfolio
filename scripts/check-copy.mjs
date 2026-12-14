import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import vm from "node:vm";
import ts from "typescript";

const rootDir = process.cwd();
const require = createRequire(import.meta.url);

function loadTsModule(relPath, mocks = {}) {
  const absPath = path.join(rootDir, relPath);
  const source = fs.readFileSync(absPath, "utf8");
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
      esModuleInterop: true,
    },
    fileName: absPath,
  });

  const mod = { exports: {} };
  const localRequire = (specifier) => {
    if (mocks[specifier]) return mocks[specifier];
    return require(specifier);
  };

  const wrapped = `(function(exports, require, module, __filename, __dirname) {\n${outputText}\n})`;
  const fn = vm.runInThisContext(wrapped, { filename: absPath });
  fn(mod.exports, localRequire, mod, absPath, path.dirname(absPath));
  return mod.exports;
}

const portfolioMod = loadTsModule("data/portfolio.ts");
const diagramStepsMod = loadTsModule("lib/diagram-steps.ts");
const portfolioUtilsMod = loadTsModule("lib/portfolio-utils.ts", {
  "@/data/portfolio": portfolioMod,
});

const PORTFOLIO_DATA = portfolioMod.PORTFOLIO_DATA;
const DIAGRAM_STEPS_BY_SLUG = diagramStepsMod.DIAGRAM_STEPS_BY_SLUG;

const JARGON_PATTERNS = [
  { label: "ship/shipped", re: /\bship(?:s|ped|ping)?\b/i },
  { label: "production", re: /\bproduction(?:-ready|-focused)?\b/i },
  { label: "agentic", re: /\bagentic\b/i },
  { label: "autonomous agent(s)", re: /\bautonomous\s+agents?\b/i },
  { label: "orchestration", re: /\borchestrat(?:e|es|ed|ing|ion|or)\b/i },
  { label: "low-latency", re: /\blow-latency\b/i },
  { label: "high-concurrency", re: /\bhigh-concurrency\b/i },
  { label: "telemetry", re: /\btelemetry\b/i },
  { label: "heterogeneous", re: /\bheterogeneous\b/i },
  { label: "ETL", re: /\betl\b/i },
  { label: "VPC", re: /\bvpcs?\b/i },
  { label: "HITL", re: /\bhitl\b/i },
  { label: "hallucinate", re: /\bhallucinat(?:e|es|ed|ing|ion|ions)\b/i },
  { label: "guardrails", re: /\bguardrails?\b/i },
  { label: "grounded in", re: /\bgrounded\s+in\b/i },
  { label: "multi-tenant", re: /\bmulti-tenant\b/i },
  { label: "SKU", re: /\bskus?\b/i },
  { label: "bottleneck", re: /\bbottlenecks?\b/i },
  { label: "pipeline", re: /\bpipelines?\b/i },
  { label: "leverage", re: /\bleverag(?:e|es|ed|ing)\b/i },
  { label: "reach out", re: /\breach\s+out\b/i },
  { label: "walkthrough", re: /\bwalkthroughs?\b/i },
  { label: "under the hood", re: /\bunder\s+the\s+hood\b/i },
  { label: "human-centered", re: /\bhuman-centered\b/i },
  { label: "stack (standalone)", re: /(?<!full-)\bstack\b/i },
];

// Always-allowed plain acronyms or defined after first mention across plain fields.
const GLOBAL_ALLOWED_ACRONYMS = new Set(["AI", "PDF"]);

function splitSentences(text) {
  const cleaned = String(text ?? "")
    .replace(/\s+/g, " ")
    .trim();
  if (!cleaned) return [];

  // Temporarily protect decimal numbers (8.00) and dotted names (Node.js, B.Tech, Next.js)
  const protectedText = cleaned
    .replace(/(\d)\.(\d)/g, "$1<DOT>$2")
    .replace(/\bB\.Tech\b/g, "B<DOT>Tech")
    .replace(/\b([A-Za-z0-9-]+)\.(js|ts|py|md|com)\b/g, "$1<DOT>$2");

  const parts = protectedText
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.replace(/<DOT>/g, ".").trim())
    .filter(Boolean);

  return parts;
}

function tokenizeWords(text) {
  return String(text ?? "")
    .replace(/[^\w\s'-]/g, " ")
    .split(/\s+/)
    .map((w) => w.replace(/^['-]+|['-]+$/g, ""))
    .filter((w) => w.length > 0 && /[A-Za-z0-9]/.test(w));
}

function countSyllables(word) {
  const clean = word.toLowerCase().replace(/[^a-z]/g, "");
  if (!clean) return 1;
  if (clean.length <= 3) return 1;

  const trimmed = clean
    .replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, "")
    .replace(/^y/, "");
  const matches = trimmed.match(/[aeiouy]{1,2}/g);
  return Math.max(1, matches ? matches.length : 1);
}

function extractPlainFields() {
  const fields = [];
  const push = (name, value, extraAllowed = []) => {
    if (typeof value === "string" && value.trim().length > 0) {
      fields.push({ name, text: value.trim(), extraAllowed });
    }
  };

  const { profile, sections, projects, skillGroups, timeline } = PORTFOLIO_DATA;

  push("profile.tagline", profile.tagline);
  push("profile.heroSummary", profile.heroSummary);
  push("profile.metaDescription", profile.metaDescription);
  push("profile.availability", profile.availability);
  push("profile.specialtyLine", profile.specialtyLine, ["RAG"]);

  for (const [key, sec] of Object.entries(sections)) {
    if (!sec || typeof sec !== "object") continue;
    if ("title" in sec) push(`sections.${key}.title`, sec.title);
    if ("description" in sec) push(`sections.${key}.description`, sec.description);
    if ("footnote" in sec) push(`sections.${key}.footnote`, sec.footnote);
    if ("helper" in sec) push(`sections.${key}.helper`, sec.helper);
    if ("badgeLabel" in sec) push(`sections.${key}.badgeLabel`, sec.badgeLabel);
  }

  // Ask answers: prefer authored sections.ask.answers if present; fallback to getAskQuestions()
  if (Array.isArray(sections.ask?.answers)) {
    sections.ask.answers.forEach((item, idx) => {
      push(`sections.ask.answers[${idx}].label`, item.label);
      push(`sections.ask.answers[${idx}].answer`, item.answer);
    });
  } else if (typeof portfolioUtilsMod.getAskQuestions === "function") {
    for (const q of portfolioUtilsMod.getAskQuestions()) {
      push(`ask.${q.id}.label`, q.label);
      push(`ask.${q.id}.answer`, q.answer);
    }
  }

  for (const project of projects) {
    const id = project.slug || project.id;
    push(`projects.${id}.subtitle`, project.subtitle);
    if (project.summary) push(`projects.${id}.summary`, project.summary);
    if (project.oneLiner) push(`projects.${id}.oneLiner`, project.oneLiner);
    push(`projects.${id}.problem`, project.problem);
    if (project.solution) push(`projects.${id}.solution`, project.solution);
    if (project.idea) push(`projects.${id}.idea`, project.idea);
    if (project.result) push(`projects.${id}.result`, project.result);
    if (project.impact) push(`projects.${id}.impact`, project.impact);
  }

  for (const group of skillGroups) {
    push(`skillGroups.${group.id}.category`, group.category, ["API"]);
    push(`skillGroups.${group.id}.description`, group.description);
  }

  for (const item of timeline) {
    push(`timeline.${item.id}.role`, item.role);
    push(`timeline.${item.id}.locationOrMeta`, item.locationOrMeta);
    push(`timeline.${item.id}.summary`, item.summary);
    if (Array.isArray(item.highlights)) {
      item.highlights.forEach((h, idx) =>
        push(`timeline.${item.id}.highlights[${idx}]`, h)
      );
    }
  }

  for (const [slug, steps] of Object.entries(DIAGRAM_STEPS_BY_SLUG)) {
    steps.forEach((step, idx) => {
      push(`diagramSteps.${slug}[${idx}].label`, step.label);
      push(`diagramSteps.${slug}[${idx}].caption`, step.caption);
    });
  }

  return fields;
}

function findUnexplainedAcronyms(text, extraAllowed = [], seenGlobalDefined) {
  const violations = [];
  // Normalize known proper product strings before checking 2+ caps
  const sanitized = text
    .replace(/Microsoft SQL Server/g, "Microsoft Sql Server")
    .replace(/IndiaMART/g, "IndiaMart");

  const tokens = sanitized.match(/\b[A-Z]{2,}(?:s)?\b/g) ?? [];
  for (const raw of tokens) {
    const base = raw.endsWith("s") && raw.length >= 3 ? raw.slice(0, -1) : raw;
    if (GLOBAL_ALLOWED_ACRONYMS.has(base)) continue;
    if (extraAllowed.includes(base)) continue;

    // Defined inside the same field in parentheses: "... (SQL)" or "... (APIs)" or "..., or B2B,"
    const definedInline =
      new RegExp(`\\(${base}s?\\)`).test(sanitized) ||
      new RegExp(`\\b${raw}\\s*\\([^)]{4,}\\)`).test(sanitized) ||
      new RegExp(`\\bor\\s+${raw}\\b`).test(sanitized);

    if (definedInline) {
      seenGlobalDefined.add(base);
      continue;
    }

    if (seenGlobalDefined.has(base)) continue;

    violations.push(raw);
  }
  return violations;
}

// Track acronyms after first explicit definition in plain prose order
const seenDefinedAcronyms = new Set();
const fields = extractPlainFields();

let totalWords = 0;
let totalSentences = 0;
let totalSyllables = 0;
let longestSentence = { words: 0, field: "", text: "" };

const longSentences = [];
const jargonHits = [];
const acronymHits = [];

for (const field of fields) {
  const sentences = splitSentences(field.text);
  for (const sentence of sentences) {
    const words = tokenizeWords(sentence);
    if (words.length === 0) continue;
    totalSentences += 1;
    totalWords += words.length;
    for (const w of words) {
      totalSyllables += countSyllables(w);
    }
    if (words.length > longestSentence.words) {
      longestSentence = { words: words.length, field: field.name, text: sentence };
    }
    if (words.length > 25) {
      longSentences.push({ field: field.name, words: words.length, text: sentence });
    }
  }

  for (const { label, re } of JARGON_PATTERNS) {
    const match = field.text.match(re);
    if (match) {
      jargonHits.push({ field: field.name, term: label, matched: match[0] });
    }
  }

  const badAcronyms = findUnexplainedAcronyms(
    field.text,
    field.extraAllowed,
    seenDefinedAcronyms
  );
  if (badAcronyms.length > 0) {
    acronymHits.push({ field: field.name, acronyms: badAcronyms });
  }
}

const avgWordsPerSentence = totalSentences > 0 ? totalWords / totalSentences : 0;
const syllablesPerWord = totalWords > 0 ? totalSyllables / totalWords : 0;
const fkGrade = 0.39 * avgWordsPerSentence + 11.8 * syllablesPerWord - 15.59;
const readingEase = 206.835 - 1.015 * avgWordsPerSentence - 84.6 * syllablesPerWord;

console.log("=== Copy Readability & Plain-Language Report ===");
console.log(`Plain fields checked : ${fields.length}`);
console.log(`Total sentences      : ${totalSentences}`);
console.log(`Total words          : ${totalWords}`);
console.log(`Avg sentence length  : ${avgWordsPerSentence.toFixed(2)} words`);
console.log(`Longest sentence     : ${longestSentence.words} words (${longestSentence.field})`);
console.log(`  "${longestSentence.text}"`);
console.log(`Flesch-Kincaid Grade : ${fkGrade.toFixed(2)} (limit <= 9.0)`);
console.log(`Flesch Reading Ease  : ${readingEase.toFixed(2)} (target >= 60.0)`);

if (longSentences.length > 0) {
  console.log(`\n[FAIL] Sentences over 25 words (${longSentences.length}):`);
  for (const item of longSentences) {
    console.log(`  - ${item.field} (${item.words}w): "${item.text}"`);
  }
}

if (jargonHits.length > 0) {
  console.log(`\n[FAIL] Jargon / swap-table matches (${jargonHits.length}):`);
  for (const hit of jargonHits) {
    console.log(`  - ${hit.field}: "${hit.matched}" (${hit.term})`);
  }
}

if (acronymHits.length > 0) {
  console.log(`\n[FAIL] Undefined acronyms (${acronymHits.length} fields):`);
  for (const hit of acronymHits) {
    console.log(`  - ${hit.field}: ${hit.acronyms.join(", ")}`);
  }
}

const failed =
  longSentences.length > 0 ||
  jargonHits.length > 0 ||
  acronymHits.length > 0 ||
  fkGrade > 9.0;

console.log(`\nStatus: ${failed ? "FAILED" : "PASSED"}`);
process.exit(failed ? 1 : 0);
