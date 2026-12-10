import type {
  AgentWorkflow,
  AiConversation,
  AiMessage,
  AiToolCall,
  ApiKeyEntry,
  KnowledgeSource,
  PromptTemplateItem,
} from "./types"

export const MODELS = [
  { id: "claude-3.7-sonnet", name: "Claude 3.7 Sonnet", badge: "Reasoning", costPer1M: "$3.00" },
  { id: "gemini-2.5-pro", name: "Gemini 2.5 Pro", badge: "1M Context", costPer1M: "$1.25" },
  { id: "gpt-4.1", name: "GPT-4.1", badge: "Fast", costPer1M: "$2.00" },
  { id: "deepseek-r1", name: "DeepSeek R1", badge: "Open Weights", costPer1M: "$0.55" },
] as const

export const SAMPLE_ATTACHMENTS = [
  "schema.prisma",
  "revenue-q4.csv",
  "auth-middleware.ts",
  "incident-log.json",
]

export const STARTER_PROMPTS = [
  {
    title: "Edge Rate Limiter",
    prompt: "Write a sliding-window Redis rate limiter middleware in TypeScript.",
    tag: "Backend",
  },
  {
    title: "SaaS NDR SQL",
    prompt: "Write a PostgreSQL query to compute monthly net dollar retention (NDR).",
    tag: "Analytics",
  },
  {
    title: "React Table Perf",
    prompt: "How do I optimize a 10,000-row React data table without jank?",
    tag: "Frontend",
  },
  {
    title: "PR Security Audit",
    prompt: "Audit our JWT session rotation flow for token replay vulnerabilities.",
    tag: "Security",
  },
]

export const INITIAL_CONVERSATIONS: AiConversation[] = [
  {
    id: "conv-auth",
    title: "Edge Rate Limiter Middleware",
    updatedAt: "2m ago",
    model: "Claude 3.7 Sonnet",
    messages: [
      {
        id: "m-1",
        role: "user",
        content:
          "Build a sliding-window rate limiter middleware for our Edge API routes with standard X-RateLimit headers and Retry-After.",
        timestamp: "10:14 AM",
        attachments: ["auth-middleware.ts"],
      },
      {
        id: "m-2",
        role: "assistant",
        timestamp: "10:14 AM",
        thinking: {
          duration: "1.4s",
          steps: [
            "Inspected Edge Runtime Web Crypto & Map compatibility",
            "Added X-RateLimit-Limit, X-RateLimit-Remaining, and Retry-After headers",
            "Generated zero-dependency TypeScript middleware artifact + diff",
          ],
          tools: [
            { id: "t1", tool: "read_file", args: "auth-middleware.ts", latencyMs: 42, status: "done" },
            { id: "t2", tool: "typecheck_snippet", args: "strict: true", latencyMs: 118, status: "done" },
          ],
        },
        content:
          "I built a sliding-window rate limiter tailored for Edge runtimes. It tracks per-IP request timestamps, injects standard `X-RateLimit-*` response headers, and returns `429 Too Many Requests` with a calculated `Retry-After` interval.\n\nOpen the Artifact Inspector on the right to switch between **Code**, **Summary**, and **Diff**.",
        artifact: {
          id: "art-ratelimit",
          title: "Sliding Window Rate Limiter",
          filename: "middleware/rate-limit.ts",
          language: "typescript",
          version: "v2",
          previewSummary:
            "Exports checkRateLimit(key, config) → { allowed, remaining, retryAfterSec }. Zero external dependencies, O(n) window pruning, Edge & Node 22 compatible.",
          code: `export interface RateLimitConfig {
  windowMs: number
  maxRequests: number
}

const buckets = new Map<string, number[]>()

export function checkRateLimit(
  key: string,
  { windowMs = 60_000, maxRequests = 100 }: Partial<RateLimitConfig> = {}
) {
  const now = Date.now()
  const cutoff = now - windowMs
  const timestamps = (buckets.get(key) ?? []).filter((t) => t > cutoff)

  if (timestamps.length >= maxRequests) {
    const retryAfterSec = Math.ceil((timestamps[0] + windowMs - now) / 1000)
    return { allowed: false, remaining: 0, retryAfterSec }
  }

  timestamps.push(now)
  buckets.set(key, timestamps)
  return {
    allowed: true,
    remaining: maxRequests - timestamps.length,
    retryAfterSec: 0,
  }
}`,
          diff: `@@ -12,6 +12,11 @@ export function checkRateLimit(
   const cutoff = now - windowMs
   const timestamps = (buckets.get(key) ?? []).filter((t) => t > cutoff)
 
+  if (timestamps.length >= maxRequests) {
+    const retryAfterSec = Math.ceil((timestamps[0] + windowMs - now) / 1000)
+    return { allowed: false, remaining: 0, retryAfterSec }
+  }
+
   timestamps.push(now)
   buckets.set(key, timestamps)`,
        },
      },
    ],
  },
  {
    id: "conv-sql",
    title: "Q4 Net Dollar Retention SQL",
    updatedAt: "1h ago",
    model: "Gemini 2.5 Pro",
    messages: [
      {
        id: "m-sql-1",
        role: "user",
        content:
          "Write a PostgreSQL query to calculate monthly Net Dollar Retention (NDR) across enterprise cohorts.",
        timestamp: "09:05 AM",
        attachments: ["revenue-q4.csv"],
      },
      {
        id: "m-sql-2",
        role: "assistant",
        timestamp: "09:05 AM",
        thinking: {
          duration: "1.1s",
          steps: [
            "Aggregated paid invoices per account per billing month",
            "Joined prior-month active cohorts with NULLIF division guard",
          ],
          tools: [
            { id: "t3", tool: "inspect_schema", args: "public.invoices", latencyMs: 65, status: "done" },
          ],
        },
        content:
          "This query groups recurring paid invoices by `account_id` and `billing_month`, comparing each cohort's current MRR against its prior-month baseline to output exact NDR percentage.",
        artifact: {
          id: "art-sql",
          title: "Monthly Net Dollar Retention",
          filename: "queries/monthly-ndr.sql",
          language: "sql",
          version: "v1",
          previewSummary:
            "Returns 2 columns: month (timestamptz) and ndr_pct (numeric). Safe against zero-baseline cohorts via NULLIF.",
          code: `WITH monthly_mrr AS (
  SELECT
    account_id,
    date_trunc('month', paid_at) AS month,
    SUM(amount_cents) / 100.0 AS mrr
  FROM invoices
  WHERE status = 'paid'
  GROUP BY 1, 2
)
SELECT
  curr.month,
  ROUND(SUM(curr.mrr) / NULLIF(SUM(prev.mrr), 0) * 100, 2) AS ndr_pct
FROM monthly_mrr prev
LEFT JOIN monthly_mrr curr
  ON curr.account_id = prev.account_id
  AND curr.month = prev.month + INTERVAL '1 month'
GROUP BY 1
ORDER BY 1 DESC;`,
        },
      },
    ],
  },
]

export const INITIAL_AGENTS: AgentWorkflow[] = [
  {
    id: "ag-pr",
    name: "PR Code & Security Reviewer",
    description: "Audits pull requests for TypeScript regressions, SQL injection, and missing unit tests.",
    model: "Claude 3.7 Sonnet",
    trigger: "On GitHub PR Opened",
    enabled: true,
    runs: 342,
    successRate: "99.1%",
    lastRun: "6m ago",
    status: "idle",
    logs: [
      "[09:42:01] Fetched PR #128 diff (14 files changed)",
      "[09:42:03] Verified ESLint + strict tsc checks passed",
      "[09:42:05] Posted 2 inline review suggestions",
    ],
  },
  {
    id: "ag-sql",
    name: "Executive SQL Digest Copilot",
    description: "Compiles daily MRR, churn, and cohort expansion summaries from read-replica Postgres.",
    model: "Gemini 2.5 Pro",
    trigger: "Daily 08:00 UTC",
    enabled: true,
    runs: 118,
    successRate: "100%",
    lastRun: "3h ago",
    status: "idle",
    logs: [
      "[08:00:02] Executed monthly_ndr.sql (142ms)",
      "[08:00:04] Dispatched Slack executive digest",
    ],
  },
  {
    id: "ag-triage",
    name: "Production Incident Triage Bot",
    description: "Correlates Sentry stack traces with recent commits and drafts rollback PRs.",
    model: "GPT-4.1",
    trigger: "Webhook: PagerDuty P1",
    enabled: false,
    runs: 47,
    successRate: "95.7%",
    lastRun: "2d ago",
    status: "idle",
    logs: [
      "[2d ago] Correlated 502 spike with edge-cache deploy #882",
      "[2d ago] Drafted rollback PR #119",
    ],
  },
]

export const PROMPT_LIBRARY: PromptTemplateItem[] = [
  {
    id: "pl-1",
    title: "Production Incident Postmortem",
    category: "Engineering",
    description: "Generates a blameless timeline, root cause analysis, and action items from raw logs.",
    prompt: "Draft a blameless incident postmortem with timeline, root cause, and 5 remediation action items.",
  },
  {
    id: "pl-2",
    title: "Cohort NDR & Expansion SQL",
    category: "Analytics",
    description: "Produces a clean PostgreSQL CTE query for monthly Net Dollar Retention.",
    prompt: "Write a PostgreSQL query to compute monthly net dollar retention (NDR) by customer tier.",
  },
  {
    id: "pl-3",
    title: "React Performance Profiler",
    category: "Engineering",
    description: "Diagnoses unnecessary re-renders and suggests virtualization + memoization patterns.",
    prompt: "How do I optimize a 10,000-row React data table without jank?",
  },
  {
    id: "pl-4",
    title: "JWT & OAuth Threat Model",
    category: "Security",
    description: "Reviews token storage, rotation, and CSRF/replay attack mitigations.",
    prompt: "Audit our JWT session rotation flow for token replay and CSRF vulnerabilities.",
  },
]

export const INITIAL_KNOWLEDGE: KnowledgeSource[] = [
  { id: "ks-1", name: "XenchinRyu7/Ethereal-UI", type: "GitHub Repository", chunks: 4820, lastSynced: "12m ago" },
  { id: "ks-2", name: "prod-analytics-warehouse", type: "PostgreSQL Schema", chunks: 1290, lastSynced: "1h ago" },
  { id: "ks-3", name: "Engineering RFCs & Runbooks", type: "Notion Workspace", chunks: 2640, lastSynced: "4h ago" },
]

export const INITIAL_API_KEYS: ApiKeyEntry[] = [
  { id: "key-1", name: "Production CI Runner", prefix: "sk-eth-live-9f3a...81c2", scope: "Agents Only", created: "Nov 14, 2026", lastUsed: "4m ago" },
  { id: "key-2", name: "Local Dev CLI", prefix: "sk-eth-dev-4b10...e7a9", scope: "Full Access", created: "Dec 01, 2026", lastUsed: "2h ago" },
]

export function buildDummyReply(
  prompt: string,
  model: string,
  deepThink: boolean,
  webSearch: boolean
): AiMessage {
  const lower = prompt.toLowerCase()
  const nowLabel = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })

  const tools: AiToolCall[] = []
  if (webSearch) {
    tools.push({ id: `ws-${Date.now()}`, tool: "web_search", args: prompt.slice(0, 32), latencyMs: 184, status: "done" })
  }

  if (lower.includes("sql") || lower.includes("retention") || lower.includes("ndr") || lower.includes("query")) {
    tools.push({ id: `sq-${Date.now()}`, tool: "inspect_schema", args: "public.subscriptions", latencyMs: 58, status: "done" })
    return {
      id: `msg-${Date.now()}`,
      role: "assistant",
      timestamp: nowLabel,
      thinking: deepThink
        ? {
            duration: "1.5s",
            steps: [
              `Analyzed cohort aggregation schema with ${model}`,
              "Added NULLIF division-by-zero protection for new cohorts",
            ],
            tools,
          }
        : undefined,
      content:
        "I generated a cohort-safe PostgreSQL query that calculates Net Dollar Retention while guarding against zero-baseline months. Inspect or copy it from the Artifact panel.",
      artifact: {
        id: `art-${Date.now()}`,
        title: "Cohort Retention Query",
        filename: "analytics/cohort-ndr.sql",
        language: "sql",
        version: "v1",
        previewSummary: "Aggregates active subscription cohorts by month with average MRR and account counts.",
        code: `SELECT
  date_trunc('month', created_at) AS cohort_month,
  COUNT(DISTINCT account_id) AS active_accounts,
  ROUND(AVG(mrr_usd), 2) AS avg_mrr_usd
FROM subscriptions
WHERE status = 'active'
GROUP BY 1
ORDER BY 1 DESC;`,
      },
    }
  }

  if (lower.includes("react") || lower.includes("table") || lower.includes("perf")) {
    tools.push({ id: `rf-${Date.now()}`, tool: "profile_render_tree", args: "DataTable.tsx", latencyMs: 92, status: "done" })
    return {
      id: `msg-${Date.now()}`,
      role: "assistant",
      timestamp: nowLabel,
      thinking: deepThink
        ? {
            duration: "1.2s",
            steps: [
              `Evaluated virtualization & memoization strategies on ${model}`,
              "Generated reusable useDeferredFilter hook",
            ],
            tools,
          }
        : undefined,
      content:
        "To keep a 10,000-row React table at 60fps:\n\n1. Virtualize visible rows so only ~25 DOM nodes mount at once.\n2. Defer search filtering with `React.useDeferredValue` so typing never stalls.\n3. Keep column definitions memoized outside render.\n\nI attached the `useDeferredFilter` hook artifact on the right.",
      artifact: {
        id: `art-${Date.now()}`,
        title: "Deferred Table Filter Hook",
        filename: "hooks/use-deferred-filter.ts",
        language: "typescript",
        version: "v1",
        previewSummary: "Non-blocking React 19 filter hook using useDeferredValue + useMemo.",
        code: `import * as React from "react"

export function useDeferredFilter<T>(
  items: T[],
  query: string,
  predicate: (item: T, q: string) => boolean
) {
  const deferredQuery = React.useDeferredValue(query.trim().toLowerCase())
  return React.useMemo(() => {
    if (!deferredQuery) return items
    return items.filter((item) => predicate(item, deferredQuery))
  }, [items, deferredQuery, predicate])
}`,
      },
    }
  }

  tools.push({ id: `gen-${Date.now()}`, tool: "synthesize_plan", args: model, latencyMs: 110, status: "done" })
  return {
    id: `msg-${Date.now()}`,
    role: "assistant",
    timestamp: nowLabel,
    thinking: deepThink
      ? {
          duration: "1.1s",
          steps: [
            `Parsed request intent using ${model}`,
            "Generated typed implementation module & verification checklist",
          ],
          tools,
        }
      : undefined,
    content: `Structured response from **${model}**:\n\n- **Objective**: ${prompt}\n- **Architecture**: Isolate side effects behind a typed service boundary and validate inputs at the edge.\n- **Next step**: Review the starter module in the Artifact panel or ask for unit tests.`,
    artifact: {
      id: `art-${Date.now()}`,
      title: "Generated Service Module",
      filename: "src/service-handler.ts",
      language: "typescript",
      version: "v1",
      previewSummary: "Typed async handler with latency instrumentation and structured result envelope.",
      code: `export async function executeTask(input: string) {
  const startedAt = Date.now()
  return {
    status: "ok" as const,
    input,
    elapsedMs: Date.now() - startedAt,
  }
}`,
    },
  }
}
