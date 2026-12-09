import * as React from "react"
import {
  Activity,
  BarChart3,
  BookOpen,
  Bot,
  Check,
  ChevronDown,
  ChevronRight,
  Code2,
  Copy,
  Cpu,
  Database,
  Eye,
  FileCode2,
  GitBranch,
  Globe,
  KeyRound,
  Menu,
  MessageSquare,
  PanelRightClose,
  PanelRightOpen,
  Paperclip,
  Pause,
  Play,
  Plus,
  RefreshCw,
  Search,
  SendHorizontal,
  Sparkles,
  Terminal,
  Trash2,
  User,
  Wrench,
  X,
} from "lucide-react"
import { cn } from "../utils/cn"

export interface AiArtifact {
  id: string
  title: string
  filename: string
  language: string
  version: string
  code: string
  diff?: string
  previewSummary?: string
}

export interface AiToolCall {
  id: string
  tool: string
  args: string
  latencyMs: number
  status: "done" | "running"
}

export interface AiMessage {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: string
  attachments?: string[]
  thinking?: {
    duration: string
    steps: string[]
    tools?: AiToolCall[]
  }
  artifact?: AiArtifact
}

export interface AiConversation {
  id: string
  title: string
  updatedAt: string
  model: string
  messages: AiMessage[]
}

interface AgentWorkflow {
  id: string
  name: string
  description: string
  model: string
  trigger: string
  enabled: boolean
  runs: number
  successRate: string
  lastRun: string
  status: "idle" | "running"
  logs: string[]
}

interface PromptTemplateItem {
  id: string
  title: string
  category: "Engineering" | "Analytics" | "Security" | "Product"
  description: string
  prompt: string
}

interface KnowledgeSource {
  id: string
  name: string
  type: string
  chunks: number
  lastSynced: string
  syncing?: boolean
}

interface ApiKeyEntry {
  id: string
  name: string
  prefix: string
  scope: "Full Access" | "Read Only" | "Agents Only"
  created: string
  lastUsed: string
}

export interface AiAgentWorkspaceTemplateProps {
  workspaceName?: string
  className?: string
}

type WorkspaceView = "chat" | "agents" | "knowledge" | "usage"

const MODELS = [
  { id: "claude-3.7-sonnet", name: "Claude 3.7 Sonnet", badge: "Reasoning", costPer1M: "$3.00" },
  { id: "gemini-2.5-pro", name: "Gemini 2.5 Pro", badge: "1M Context", costPer1M: "$1.25" },
  { id: "gpt-4.1", name: "GPT-4.1", badge: "Fast", costPer1M: "$2.00" },
  { id: "deepseek-r1", name: "DeepSeek R1", badge: "Open Weights", costPer1M: "$0.55" },
] as const

const SAMPLE_ATTACHMENTS = [
  "schema.prisma",
  "revenue-q4.csv",
  "auth-middleware.ts",
  "incident-log.json",
]

const STARTER_PROMPTS = [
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

const INITIAL_CONVERSATIONS: AiConversation[] = [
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
          "I built a sliding-window rate limiter tailored for Edge runtimes. It tracks per-IP request timestamps, injects standard `X-RateLimit-*` response headers, and returns `429 Too Many Requests` with a calculated `Retry-After` interval.\n\nOpen the Artifact Inspector on the right to switch between **Code**, **Preview**, and **Diff**.",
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

const INITIAL_AGENTS: AgentWorkflow[] = [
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

const PROMPT_LIBRARY: PromptTemplateItem[] = [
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

const INITIAL_KNOWLEDGE: KnowledgeSource[] = [
  { id: "ks-1", name: "XenchinRyu7/Ethereal-UI", type: "GitHub Repository", chunks: 4820, lastSynced: "12m ago" },
  { id: "ks-2", name: "prod-analytics-warehouse", type: "PostgreSQL Schema", chunks: 1290, lastSynced: "1h ago" },
  { id: "ks-3", name: "Engineering RFCs & Runbooks", type: "Notion Workspace", chunks: 2640, lastSynced: "4h ago" },
]

const INITIAL_API_KEYS: ApiKeyEntry[] = [
  { id: "key-1", name: "Production CI Runner", prefix: "sk-eth-live-9f3a...81c2", scope: "Agents Only", created: "Nov 14, 2026", lastUsed: "4m ago" },
  { id: "key-2", name: "Local Dev CLI", prefix: "sk-eth-dev-4b10...e7a9", scope: "Full Access", created: "Dec 01, 2026", lastUsed: "2h ago" },
]

function buildDummyReply(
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

export const AiAgentWorkspaceTemplate: React.FC<AiAgentWorkspaceTemplateProps> = ({
  workspaceName = "Ethereal AI",
  className,
}) => {
  const [activeView, setActiveView] = React.useState<WorkspaceView>("chat")
  const [conversations, setConversations] = React.useState<AiConversation[]>(INITIAL_CONVERSATIONS)
  const [activeConvId, setActiveConvId] = React.useState<string>(INITIAL_CONVERSATIONS[0].id)
  const [selectedModel, setSelectedModel] = React.useState<string>(MODELS[0].name)
  const [modelMenuOpen, setModelMenuOpen] = React.useState(false)
  const [sidebarOpen, setSidebarOpen] = React.useState(false)
  const [searchQuery, setSearchQuery] = React.useState("")
  const [draft, setDraft] = React.useState("")
  const [attachments, setAttachments] = React.useState<string[]>([])
  const [deepThink, setDeepThink] = React.useState(true)
  const [webSearch, setWebSearch] = React.useState(false)
  const [mcpEnabled, setMcpEnabled] = React.useState(true)
  const [isGenerating, setIsGenerating] = React.useState(false)
  const [expandedThinking, setExpandedThinking] = React.useState<Record<string, boolean>>({
    "m-2": true,
  })
  const [activeArtifact, setActiveArtifact] = React.useState<AiArtifact | null>(
    INITIAL_CONVERSATIONS[0].messages[1].artifact ?? null
  )
  const [artifactTab, setArtifactTab] = React.useState<"code" | "preview" | "diff">("code")
  const [artifactPanelOpen, setArtifactPanelOpen] = React.useState(true)
  const [copiedArtifact, setCopiedArtifact] = React.useState(false)

  // Agents Fleet State
  const [agents, setAgents] = React.useState<AgentWorkflow[]>(INITIAL_AGENTS)
  const [newAgentName, setNewAgentName] = React.useState("")

  // Knowledge State
  const [knowledgeSources, setKnowledgeSources] = React.useState<KnowledgeSource[]>(INITIAL_KNOWLEDGE)
  const [promptFilter, setPromptFilter] = React.useState<string>("All")

  // API Keys State
  const [apiKeys, setApiKeys] = React.useState<ApiKeyEntry[]>(INITIAL_API_KEYS)
  const [newKeyName, setNewKeyName] = React.useState("")
  const [copiedKeyId, setCopiedKeyId] = React.useState<string | null>(null)

  const messagesEndRef = React.useRef<HTMLDivElement>(null)

  const activeConversation =
    conversations.find((c) => c.id === activeConvId) ?? conversations[0]

  const filteredConversations = React.useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    if (!q) return conversations
    return conversations.filter((c) => c.title.toLowerCase().includes(q))
  }, [conversations, searchQuery])

  const handleNewChat = () => {
    const newId = `conv-${Date.now()}`
    const newConv: AiConversation = {
      id: newId,
      title: "New Chat",
      updatedAt: "Just now",
      model: selectedModel,
      messages: [],
    }
    setConversations((prev) => [newConv, ...prev])
    setActiveConvId(newId)
    setActiveArtifact(null)
    setActiveView("chat")
    setSidebarOpen(false)
  }

  const handleSelectConversation = (conv: AiConversation) => {
    setActiveConvId(conv.id)
    const lastArtifact = [...conv.messages].reverse().find((m) => m.artifact)?.artifact ?? null
    setActiveArtifact(lastArtifact)
    setArtifactTab("code")
    setActiveView("chat")
    setSidebarOpen(false)
  }

  const handleDeleteConversation = (id: string, e: React.MouseEvent) => {
    e.stopPropagation()
    setConversations((prev) => {
      const next = prev.filter((c) => c.id !== id)
      if (next.length === 0) {
        const fresh: AiConversation = {
          id: `conv-${Date.now()}`,
          title: "New Chat",
          updatedAt: "Just now",
          model: selectedModel,
          messages: [],
        }
        setActiveConvId(fresh.id)
        setActiveArtifact(null)
        return [fresh]
      }
      if (activeConvId === id) {
        setActiveConvId(next[0].id)
        const nextArt = [...next[0].messages].reverse().find((m) => m.artifact)?.artifact ?? null
        setActiveArtifact(nextArt)
      }
      return next
    })
  }

  const submitPrompt = (text: string) => {
    const trimmed = text.trim()
    if (!trimmed || isGenerating) return

    const nowLabel = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    const userMsg: AiMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content: trimmed,
      timestamp: nowLabel,
      attachments: attachments.length > 0 ? [...attachments] : undefined,
    }

    const targetConvId = activeConversation.id
    setDraft("")
    setAttachments([])
    setIsGenerating(true)

    setConversations((prev) =>
      prev.map((c) => {
        if (c.id !== targetConvId) return c
        return {
          ...c,
          title: c.messages.length === 0 ? trimmed.slice(0, 38) : c.title,
          updatedAt: "Just now",
          messages: [...c.messages, userMsg],
        }
      })
    )

    window.setTimeout(() => {
      const reply = buildDummyReply(trimmed, selectedModel, deepThink, webSearch)
      setConversations((prev) =>
        prev.map((c) =>
          c.id === targetConvId
            ? { ...c, updatedAt: "Just now", messages: [...c.messages, reply] }
            : c
        )
      )
      if (reply.artifact) {
        setActiveArtifact(reply.artifact)
        setArtifactTab("code")
        setArtifactPanelOpen(true)
      }
      setIsGenerating(false)
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
    }, 300)
  }

  const handleCycleAttachment = () => {
    const nextFile = SAMPLE_ATTACHMENTS.find((f) => !attachments.includes(f))
    if (nextFile) setAttachments((prev) => [...prev, nextFile])
  }

  const handleCopyArtifact = () => {
    if (!activeArtifact) return
    navigator.clipboard?.writeText(activeArtifact.code).catch(() => {})
    setCopiedArtifact(true)
    window.setTimeout(() => setCopiedArtifact(false), 1800)
  }

  const handleRunAgent = (agentId: string) => {
    setAgents((prev) =>
      prev.map((a) =>
        a.id === agentId
          ? {
              ...a,
              status: "running",
              logs: [`[${new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" })}] Triggered manual execution...`, ...a.logs],
            }
          : a
      )
    )
    window.setTimeout(() => {
      setAgents((prev) =>
        prev.map((a) =>
          a.id === agentId
            ? {
                ...a,
                status: "idle",
                runs: a.runs + 1,
                lastRun: "Just now",
                logs: [
                  `[${new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" })}] Run #${a.runs + 1} completed with 0 errors`,
                  ...a.logs.slice(0, 3),
                ],
              }
            : a
        )
      )
    }, 650)
  }

  const handleCreateAgent = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newAgentName.trim()) return
    const created: AgentWorkflow = {
      id: `ag-${Date.now()}`,
      name: newAgentName.trim(),
      description: "Custom autonomous workflow configured from workspace studio.",
      model: selectedModel,
      trigger: "Manual / Webhook",
      enabled: true,
      runs: 0,
      successRate: "100%",
      lastRun: "Never",
      status: "idle",
      logs: ["Agent initialized and ready for first execution."],
    }
    setAgents((prev) => [created, ...prev])
    setNewAgentName("")
  }

  const handleUsePromptInChat = (promptText: string) => {
    const newId = `conv-${Date.now()}`
    const newConv: AiConversation = {
      id: newId,
      title: promptText.slice(0, 36),
      updatedAt: "Just now",
      model: selectedModel,
      messages: [],
    }
    setConversations((prev) => [newConv, ...prev])
    setActiveConvId(newId)
    setActiveView("chat")
    setDraft(promptText)
  }

  const handleReindexSource = (id: string) => {
    setKnowledgeSources((prev) =>
      prev.map((s) => (s.id === id ? { ...s, syncing: true } : s))
    )
    window.setTimeout(() => {
      setKnowledgeSources((prev) =>
        prev.map((s) =>
          s.id === id
            ? { ...s, syncing: false, chunks: s.chunks + 14, lastSynced: "Just now" }
            : s
        )
      )
    }, 500)
  }

  const handleGenerateKey = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newKeyName.trim()) return
    const rand = Math.random().toString(16).slice(2, 6)
    const entry: ApiKeyEntry = {
      id: `key-${Date.now()}`,
      name: newKeyName.trim(),
      prefix: `sk-eth-live-${rand}...${rand}`,
      scope: "Full Access",
      created: "Today",
      lastUsed: "Never",
    }
    setApiKeys((prev) => [entry, ...prev])
    setNewKeyName("")
  }

  const navItems: Array<{ id: WorkspaceView; label: string; icon: React.ReactNode; badge?: string }> = [
    { id: "chat", label: "Chat & Artifacts", icon: <MessageSquare className="h-3.5 w-3.5" /> },
    {
      id: "agents",
      label: "Agent Fleet",
      icon: <Cpu className="h-3.5 w-3.5" />,
      badge: String(agents.filter((a) => a.enabled).length),
    },
    { id: "knowledge", label: "Prompts & RAG", icon: <BookOpen className="h-3.5 w-3.5" /> },
    { id: "usage", label: "Usage & API Keys", icon: <BarChart3 className="h-3.5 w-3.5" /> },
  ]

  return (
    <div
      className={cn(
        "relative flex h-[780px] max-h-[88vh] min-h-[620px] w-full overflow-hidden rounded-2xl border border-border bg-background text-foreground shadow-sm",
        className
      )}
    >
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-20 bg-black/40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Left Multi-View App Sidebar */}
      <aside
        className={cn(
          "absolute inset-y-0 left-0 z-30 flex w-64 shrink-0 flex-col border-r border-border bg-card transition-transform duration-200 lg:static lg:translate-x-0",
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex h-14 items-center justify-between border-b border-border px-3.5">
          <div className="flex items-center gap-2 min-w-0">
            <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Sparkles className="h-3.5 w-3.5" />
            </div>
            <div className="min-w-0">
              <div className="truncate text-xs font-bold tracking-tight">{workspaceName}</div>
              <div className="text-[10px] text-muted-foreground">Agentic Studio v2</div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
            className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-muted-foreground hover:bg-accent hover:text-foreground lg:hidden cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Workspace Navigation */}
        <div className="p-2.5 space-y-1 border-b border-border">
          <button
            type="button"
            onClick={handleNewChat}
            className="mb-2 flex w-full items-center justify-center gap-1.5 rounded-xl bg-primary px-3 py-2 text-xs font-medium text-primary-foreground shadow-2xs transition-opacity hover:opacity-90 cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" />
            New Chat
          </button>

          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setActiveView(item.id)
                setSidebarOpen(false)
              }}
              className={cn(
                "flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-xs font-medium transition-colors cursor-pointer",
                activeView === item.id
                  ? "bg-accent text-foreground font-semibold"
                  : "text-muted-foreground hover:bg-accent/60 hover:text-foreground"
              )}
            >
              <span className="flex items-center gap-2">
                {item.icon}
                {item.label}
              </span>
              {item.badge && (
                <span className="rounded-md bg-primary/15 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-primary">
                  {item.badge}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Recent Chat Threads */}
        <div className="p-2.5 pb-1">
          <div className="relative">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter threads..."
              className="h-8 w-full rounded-lg border border-border bg-background pl-8 pr-2.5 text-xs text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-2 pb-3 space-y-1">
          <div className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
            Recent Threads ({filteredConversations.length})
          </div>
          {filteredConversations.map((conv) => {
            const isActive = activeView === "chat" && conv.id === activeConversation.id
            return (
              <div
                key={conv.id}
                role="button"
                tabIndex={0}
                onClick={() => handleSelectConversation(conv)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") handleSelectConversation(conv)
                }}
                className={cn(
                  "group flex items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-left text-xs transition-colors cursor-pointer",
                  isActive
                    ? "bg-accent text-foreground font-medium"
                    : "text-muted-foreground hover:bg-accent/60 hover:text-foreground"
                )}
              >
                <div className="min-w-0">
                  <div className="truncate">{conv.title}</div>
                  <div className="text-[10px] text-muted-foreground">
                    {conv.updatedAt} · {conv.messages.length} msgs
                  </div>
                </div>
                <button
                  type="button"
                  aria-label={`Delete ${conv.title}`}
                  onClick={(e) => handleDeleteConversation(conv.id, e)}
                  className="opacity-0 group-hover:opacity-100 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-muted-foreground hover:bg-background hover:text-rose-500 transition-opacity cursor-pointer"
                >
                  <Trash2 className="h-3 w-3" />
                </button>
              </div>
            )
          })}
        </div>

        {/* Bottom Token Quota Pill */}
        <div className="border-t border-border p-3">
          <div className="rounded-xl border border-border bg-background p-2.5">
            <div className="flex items-center justify-between text-[11px] font-medium">
              <span>Context Budget</span>
              <span className="font-mono text-emerald-600 dark:text-emerald-400">91% cache</span>
            </div>
            <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-muted">
              <div className="h-full w-[42%] rounded-full bg-primary" />
            </div>
            <p className="mt-1.5 text-[10px] text-muted-foreground">
              84k / 200k tokens · Enterprise Plan
            </p>
          </div>
        </div>
      </aside>

      {/* Main Content Area (Switches between 4 full views) */}
      <div className="flex min-w-0 flex-1 flex-col bg-background">
        {/* Shared Top Header */}
        <header className="flex h-14 shrink-0 items-center justify-between gap-2 border-b border-border px-3 sm:px-5">
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open workspace sidebar"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-card text-foreground hover:bg-accent lg:hidden cursor-pointer"
            >
              <Menu className="h-4 w-4" />
            </button>

            {activeView === "chat" ? (
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setModelMenuOpen((v) => !v)}
                  className="inline-flex h-8 items-center gap-1.5 rounded-xl border border-border bg-card px-2.5 text-xs font-medium text-foreground hover:bg-accent cursor-pointer"
                >
                  <Bot className="h-3.5 w-3.5 text-primary" />
                  <span className="truncate max-w-[140px] sm:max-w-none">{selectedModel}</span>
                  <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
                </button>

                {modelMenuOpen && (
                  <div className="absolute left-0 top-10 z-40 w-64 rounded-xl border border-border bg-card p-1 shadow-lg">
                    {MODELS.map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => {
                          setSelectedModel(m.name)
                          setModelMenuOpen(false)
                        }}
                        className={cn(
                          "flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-xs transition-colors cursor-pointer",
                          selectedModel === m.name
                            ? "bg-accent font-medium text-foreground"
                            : "text-muted-foreground hover:bg-accent/60 hover:text-foreground"
                        )}
                      >
                        <div>
                          <div className="font-medium text-foreground">{m.name}</div>
                          <div className="text-[10px] text-muted-foreground">{m.costPer1M} / 1M tok</div>
                        </div>
                        <span className="rounded-md bg-muted px-1.5 py-0.5 text-[10px] font-mono text-muted-foreground">
                          {m.badge}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold">
                  {activeView === "agents"
                    ? "Autonomous Agent Fleet"
                    : activeView === "knowledge"
                    ? "Prompt Library & RAG Sources"
                    : "Usage Telemetry & API Keys"}
                </span>
              </div>
            )}
          </div>

          <div className="flex items-center gap-2">
            {activeView === "chat" && activeArtifact && (
              <button
                type="button"
                onClick={() => setArtifactPanelOpen((v) => !v)}
                className="inline-flex h-8 items-center gap-1.5 rounded-xl border border-border bg-card px-2.5 text-xs font-medium text-foreground hover:bg-accent cursor-pointer"
              >
                {artifactPanelOpen ? (
                  <PanelRightClose className="h-3.5 w-3.5" />
                ) : (
                  <PanelRightOpen className="h-3.5 w-3.5" />
                )}
                <span className="hidden sm:inline">Artifact</span>
              </button>
            )}
          </div>
        </header>

        {/* VIEW 1: CHAT & ARTIFACTS */}
        {activeView === "chat" && (
          <div className="flex min-h-0 flex-1">
            <div className="flex min-w-0 flex-1 flex-col">
              <div className="flex-1 overflow-y-auto px-4 py-5 sm:px-6">
                <div className="mx-auto max-w-2xl space-y-5">
                  {activeConversation.messages.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-6 text-center">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-border bg-card shadow-2xs">
                        <Sparkles className="h-6 w-6 text-primary" />
                      </div>
                      <h2 className="mt-4 text-lg font-semibold tracking-tight">
                        What are we building today?
                      </h2>
                      <p className="mt-1 max-w-md text-xs text-muted-foreground">
                        Attach files, toggle MCP tools or Web Search, and iterate on live Code &amp; Diff artifacts with {selectedModel}.
                      </p>

                      <div className="mt-6 grid w-full grid-cols-1 gap-2.5 sm:grid-cols-2">
                        {STARTER_PROMPTS.map((item) => (
                          <button
                            key={item.title}
                            type="button"
                            onClick={() => submitPrompt(item.prompt)}
                            className="flex flex-col items-start rounded-xl border border-border bg-card p-3.5 text-left transition-colors hover:border-foreground/30 hover:bg-accent/50 cursor-pointer"
                          >
                            <span className="rounded-md bg-muted px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground">
                              {item.tag}
                            </span>
                            <span className="mt-2 text-xs font-semibold text-foreground">
                              {item.title}
                            </span>
                            <span className="mt-1 line-clamp-2 text-[11px] text-muted-foreground">
                              {item.prompt}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  ) : (
                    activeConversation.messages.map((msg) => {
                      const isUser = msg.role === "user"
                      const isTraceOpen = Boolean(expandedThinking[msg.id])

                      return (
                        <div
                          key={msg.id}
                          className={cn("flex gap-3", isUser ? "justify-end" : "justify-start")}
                        >
                          {!isUser && (
                            <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-border bg-card text-primary">
                              <Bot className="h-3.5 w-3.5" />
                            </div>
                          )}

                          <div
                            className={cn(
                              "max-w-[88%] space-y-2",
                              isUser && "flex flex-col items-end"
                            )}
                          >
                            {isUser && msg.attachments && msg.attachments.length > 0 && (
                              <div className="flex flex-wrap gap-1.5">
                                {msg.attachments.map((file) => (
                                  <span
                                    key={file}
                                    className="inline-flex items-center gap-1 rounded-md border border-border bg-card px-2 py-0.5 font-mono text-[10px] text-muted-foreground"
                                  >
                                    <Paperclip className="h-2.5 w-2.5" />
                                    {file}
                                  </span>
                                ))}
                              </div>
                            )}

                            {!isUser && msg.thinking && (
                              <div className="rounded-xl border border-border bg-card/70 text-xs">
                                <button
                                  type="button"
                                  onClick={() =>
                                    setExpandedThinking((prev) => ({
                                      ...prev,
                                      [msg.id]: !prev[msg.id],
                                    }))
                                  }
                                  className="flex w-full items-center gap-1.5 px-3 py-1.5 text-[11px] font-medium text-muted-foreground hover:text-foreground cursor-pointer"
                                >
                                  {isTraceOpen ? (
                                    <ChevronDown className="h-3.5 w-3.5" />
                                  ) : (
                                    <ChevronRight className="h-3.5 w-3.5" />
                                  )}
                                  <Terminal className="h-3 w-3" />
                                  <span>
                                    Thought for {msg.thinking.duration} ·{" "}
                                    {msg.thinking.tools?.length ?? 0} tool calls
                                  </span>
                                </button>
                                {isTraceOpen && (
                                  <div className="space-y-2 border-t border-border px-3 py-2 text-[11px]">
                                    <ul className="space-y-1 text-muted-foreground">
                                      {msg.thinking.steps.map((step) => (
                                        <li key={step} className="flex items-start gap-1.5">
                                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-primary" />
                                          <span>{step}</span>
                                        </li>
                                      ))}
                                    </ul>
                                    {msg.thinking.tools && msg.thinking.tools.length > 0 && (
                                      <div className="flex flex-wrap gap-1.5 pt-1">
                                        {msg.thinking.tools.map((t) => (
                                          <span
                                            key={t.id}
                                            className="inline-flex items-center gap-1 rounded-md border border-border bg-background px-2 py-0.5 font-mono text-[10px] text-foreground"
                                          >
                                            <Wrench className="h-2.5 w-2.5 text-primary" />
                                            {t.tool}({t.args})
                                            <span className="text-muted-foreground">{t.latencyMs}ms</span>
                                          </span>
                                        ))}
                                      </div>
                                    )}
                                  </div>
                                )}
                              </div>
                            )}

                            <div
                              className={cn(
                                "rounded-2xl px-4 py-2.5 text-xs sm:text-[13px] leading-relaxed whitespace-pre-line",
                                isUser
                                  ? "bg-primary text-primary-foreground"
                                  : "border border-border bg-card text-foreground"
                              )}
                            >
                              {msg.content}
                            </div>

                            {!isUser && msg.artifact && (
                              <button
                                type="button"
                                onClick={() => {
                                  setActiveArtifact(msg.artifact ?? null)
                                  setArtifactPanelOpen(true)
                                }}
                                className={cn(
                                  "flex w-full items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left transition-colors cursor-pointer",
                                  activeArtifact?.id === msg.artifact.id && artifactPanelOpen
                                    ? "border-primary bg-primary/5"
                                    : "border-border bg-card hover:bg-accent/60"
                                )}
                              >
                                <div className="flex items-center gap-2.5 min-w-0">
                                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-muted text-foreground">
                                    <FileCode2 className="h-4 w-4" />
                                  </div>
                                  <div className="min-w-0">
                                    <div className="truncate text-xs font-semibold text-foreground">
                                      {msg.artifact.title}{" "}
                                      <span className="ml-1 rounded bg-muted px-1 py-0.5 font-mono text-[9px] text-muted-foreground">
                                        {msg.artifact.version}
                                      </span>
                                    </div>
                                    <div className="truncate font-mono text-[10px] text-muted-foreground">
                                      {msg.artifact.filename}
                                    </div>
                                  </div>
                                </div>
                                <span className="shrink-0 rounded-md border border-border bg-background px-2 py-0.5 text-[10px] font-medium text-muted-foreground">
                                  Inspect
                                </span>
                              </button>
                            )}
                          </div>

                          {isUser && (
                            <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-muted text-foreground">
                              <User className="h-3.5 w-3.5" />
                            </div>
                          )}
                        </div>
                      )
                    })
                  )}

                  {isGenerating && (
                    <div className="flex items-center gap-3">
                      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-border bg-card text-primary">
                        <Bot className="h-3.5 w-3.5 animate-pulse" />
                      </div>
                      <div className="rounded-2xl border border-border bg-card px-4 py-2.5 text-xs text-muted-foreground">
                        {selectedModel} is running tools &amp; drafting response...
                      </div>
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </div>
              </div>

              {/* Composer */}
              <div className="shrink-0 border-t border-border bg-background p-3 sm:p-4">
                <form
                  onSubmit={(e) => {
                    e.preventDefault()
                    submitPrompt(draft)
                  }}
                  className="mx-auto max-w-2xl rounded-2xl border border-zinc-800/80 bg-card p-2.5 shadow-2xs focus-within:border-zinc-950 focus-within:ring-2 focus-within:ring-zinc-950/15 dark:border-zinc-700 dark:focus-within:border-zinc-400 dark:focus-within:ring-zinc-400/20"
                >
                  {attachments.length > 0 && (
                    <div className="mb-2 flex flex-wrap gap-1.5 px-1">
                      {attachments.map((file) => (
                        <span
                          key={file}
                          className="inline-flex items-center gap-1 rounded-md border border-border bg-background px-2 py-0.5 font-mono text-[10px] text-foreground"
                        >
                          <Paperclip className="h-2.5 w-2.5 text-primary" />
                          {file}
                          <button
                            type="button"
                            onClick={() =>
                              setAttachments((prev) => prev.filter((f) => f !== file))
                            }
                            aria-label={`Remove ${file}`}
                            className="ml-0.5 text-muted-foreground hover:text-rose-500 cursor-pointer"
                          >
                            <X className="h-2.5 w-2.5" />
                          </button>
                        </span>
                      ))}
                    </div>
                  )}

                  <textarea
                    rows={2}
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && !e.shiftKey) {
                        e.preventDefault()
                        submitPrompt(draft)
                      }
                    }}
                    placeholder={`Message ${selectedModel}...`}
                    className="w-full resize-none bg-transparent px-1.5 py-1 text-xs sm:text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
                  />

                  <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <button
                        type="button"
                        onClick={handleCycleAttachment}
                        className="inline-flex h-7 items-center gap-1 rounded-lg border border-border bg-background px-2 text-[11px] font-medium text-muted-foreground hover:text-foreground cursor-pointer"
                      >
                        <Paperclip className="h-3 w-3" />
                        Attach
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeepThink((v) => !v)}
                        className={cn(
                          "inline-flex h-7 items-center gap-1 rounded-lg border px-2 text-[11px] font-medium transition-colors cursor-pointer",
                          deepThink
                            ? "border-primary/40 bg-primary/10 text-primary"
                            : "border-border bg-background text-muted-foreground hover:text-foreground"
                        )}
                      >
                        <Sparkles className="h-3 w-3" />
                        Deep Think
                      </button>
                      <button
                        type="button"
                        onClick={() => setWebSearch((v) => !v)}
                        className={cn(
                          "inline-flex h-7 items-center gap-1 rounded-lg border px-2 text-[11px] font-medium transition-colors cursor-pointer",
                          webSearch
                            ? "border-primary/40 bg-primary/10 text-primary"
                            : "border-border bg-background text-muted-foreground hover:text-foreground"
                        )}
                      >
                        <Globe className="h-3 w-3" />
                        Search
                      </button>
                      <button
                        type="button"
                        onClick={() => setMcpEnabled((v) => !v)}
                        className={cn(
                          "hidden sm:inline-flex h-7 items-center gap-1 rounded-lg border px-2 text-[11px] font-medium transition-colors cursor-pointer",
                          mcpEnabled
                            ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                            : "border-border bg-background text-muted-foreground hover:text-foreground"
                        )}
                      >
                        <Wrench className="h-3 w-3" />
                        MCP
                      </button>
                    </div>

                    <button
                      type="submit"
                      disabled={!draft.trim() || isGenerating}
                      aria-label="Send message"
                      className="inline-flex h-8 items-center gap-1.5 rounded-xl bg-primary px-3 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-40 cursor-pointer"
                    >
                      <SendHorizontal className="h-3.5 w-3.5" />
                      <span className="hidden sm:inline">Send</span>
                    </button>
                  </div>
                </form>
              </div>
            </div>

            {/* Right Code / Preview / Diff Artifact Panel */}
            {artifactPanelOpen && activeArtifact && (
              <aside className="hidden xl:flex w-[370px] 2xl:w-[430px] shrink-0 flex-col border-l border-border bg-card">
                <div className="flex h-12 items-center justify-between gap-2 border-b border-border px-3.5">
                  <div className="flex items-center gap-2 min-w-0">
                    <Code2 className="h-4 w-4 shrink-0 text-primary" />
                    <div className="min-w-0">
                      <div className="truncate text-xs font-semibold">{activeArtifact.title}</div>
                      <div className="truncate font-mono text-[10px] text-muted-foreground">
                        {activeArtifact.filename}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={handleCopyArtifact}
                      className="inline-flex h-7 items-center gap-1 rounded-lg border border-border bg-background px-2 text-[11px] font-medium hover:bg-accent cursor-pointer"
                    >
                      {copiedArtifact ? (
                        <>
                          <Check className="h-3 w-3 text-emerald-500" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          Copy
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      aria-label="Close artifact panel"
                      onClick={() => setArtifactPanelOpen(false)}
                      className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-muted-foreground hover:bg-accent hover:text-foreground cursor-pointer"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                {/* Artifact Mode Tabs */}
                <div className="flex items-center gap-1 border-b border-border px-3 py-1.5 text-[11px]">
                  {(
                    [
                      { id: "code", label: "Code", icon: <Code2 className="h-3 w-3" /> },
                      { id: "preview", label: "Summary", icon: <Eye className="h-3 w-3" /> },
                      { id: "diff", label: "Diff", icon: <GitBranch className="h-3 w-3" /> },
                    ] as const
                  ).map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setArtifactTab(t.id)}
                      className={cn(
                        "inline-flex items-center gap-1 rounded-md px-2 py-1 font-medium transition-colors cursor-pointer",
                        artifactTab === t.id
                          ? "bg-accent text-foreground"
                          : "text-muted-foreground hover:text-foreground"
                      )}
                    >
                      {t.icon}
                      {t.label}
                    </button>
                  ))}
                </div>

                {artifactTab === "preview" ? (
                  <div className="flex-1 overflow-auto p-4 space-y-3 text-xs">
                    <div className="rounded-xl border border-border bg-background p-3.5 space-y-2">
                      <div className="font-semibold text-foreground">Module Summary</div>
                      <p className="text-muted-foreground leading-relaxed">
                        {activeArtifact.previewSummary ??
                          "Ready-to-drop-in module generated with strict TypeScript types."}
                      </p>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-[11px]">
                      <div className="rounded-lg border border-border bg-background p-2.5">
                        <div className="text-muted-foreground">Language</div>
                        <div className="mt-0.5 font-mono font-semibold uppercase">
                          {activeArtifact.language}
                        </div>
                      </div>
                      <div className="rounded-lg border border-border bg-background p-2.5">
                        <div className="text-muted-foreground">Revision</div>
                        <div className="mt-0.5 font-mono font-semibold">
                          {activeArtifact.version}
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="flex-1 overflow-auto bg-zinc-950 p-4 font-mono text-[11px] leading-relaxed text-zinc-100">
                    <pre className="whitespace-pre-wrap break-words">
                      <code>
                        {artifactTab === "diff"
                          ? activeArtifact.diff ??
                            `+// Created ${activeArtifact.filename}\n${activeArtifact.code
                              .split("\n")
                              .slice(0, 14)
                              .map((l) => `+ ${l}`)
                              .join("\n")}`
                          : activeArtifact.code}
                      </code>
                    </pre>
                  </div>
                )}
              </aside>
            )}
          </div>
        )}

        {/* VIEW 2: AUTONOMOUS AGENT FLEET */}
        {activeView === "agents" && (
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
            <form
              onSubmit={handleCreateAgent}
              className="flex flex-col sm:flex-row gap-2 rounded-2xl border border-border bg-card p-3.5"
            >
              <input
                type="text"
                value={newAgentName}
                onChange={(e) => setNewAgentName(e.target.value)}
                placeholder="New autonomous agent name (e.g., Release Notes Drafter)..."
                className="h-9 flex-1 rounded-xl border border-border bg-background px-3 text-xs text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none"
              />
              <button
                type="submit"
                disabled={!newAgentName.trim()}
                className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl bg-primary px-4 text-xs font-medium text-primary-foreground hover:opacity-90 disabled:opacity-40 cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                Deploy Agent
              </button>
            </form>

            <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
              {agents.map((agent) => (
                <div
                  key={agent.id}
                  className="flex flex-col justify-between gap-4 rounded-2xl border border-border bg-card p-4"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-sm font-semibold">{agent.name}</h3>
                          <span
                            className={cn(
                              "rounded-full px-2 py-0.5 text-[10px] font-semibold",
                              agent.status === "running"
                                ? "bg-blue-500/15 text-blue-600 dark:text-blue-400"
                                : agent.enabled
                                ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                                : "bg-muted text-muted-foreground"
                            )}
                          >
                            {agent.status === "running"
                              ? "Running..."
                              : agent.enabled
                              ? "Active"
                              : "Paused"}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-muted-foreground">{agent.description}</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 text-[11px] font-mono text-muted-foreground">
                      <span className="rounded-md bg-muted px-2 py-0.5">{agent.model}</span>
                      <span className="rounded-md bg-muted px-2 py-0.5">{agent.trigger}</span>
                      <span className="rounded-md bg-muted px-2 py-0.5">
                        {agent.runs} runs · {agent.successRate}
                      </span>
                    </div>

                    <div className="rounded-xl bg-zinc-950 p-2.5 font-mono text-[10px] text-zinc-300 space-y-1">
                      {agent.logs.slice(0, 3).map((line, i) => (
                        <div key={i} className="truncate">
                          {line}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-border pt-3">
                    <span className="text-[11px] text-muted-foreground">
                      Last run: {agent.lastRun}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setAgents((prev) =>
                            prev.map((a) =>
                              a.id === agent.id ? { ...a, enabled: !a.enabled } : a
                            )
                          )
                        }
                        className="inline-flex h-8 items-center gap-1 rounded-lg border border-border bg-background px-2.5 text-xs font-medium hover:bg-accent cursor-pointer"
                      >
                        {agent.enabled ? (
                          <>
                            <Pause className="h-3 w-3" /> Pause
                          </>
                        ) : (
                          <>
                            <Play className="h-3 w-3" /> Resume
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        disabled={agent.status === "running"}
                        onClick={() => handleRunAgent(agent.id)}
                        className="inline-flex h-8 items-center gap-1 rounded-lg bg-primary px-3 text-xs font-medium text-primary-foreground hover:opacity-90 disabled:opacity-50 cursor-pointer"
                      >
                        <Activity className="h-3 w-3" />
                        Run Now
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* VIEW 3: PROMPT LIBRARY & RAG KNOWLEDGE */}
        {activeView === "knowledge" && (
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-semibold">Reusable Prompt Templates</h3>
                <div className="flex items-center gap-1">
                  {["All", "Engineering", "Analytics", "Security"].map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setPromptFilter(cat)}
                      className={cn(
                        "rounded-lg px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer",
                        promptFilter === cat
                          ? "bg-primary text-primary-foreground"
                          : "border border-border bg-card text-muted-foreground hover:text-foreground"
                      )}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                {PROMPT_LIBRARY.filter(
                  (p) => promptFilter === "All" || p.category === promptFilter
                ).map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-col justify-between gap-3 rounded-2xl border border-border bg-card p-4"
                  >
                    <div>
                      <span className="rounded-md bg-muted px-2 py-0.5 text-[10px] font-semibold text-muted-foreground">
                        {item.category}
                      </span>
                      <h4 className="mt-2 text-xs font-semibold">{item.title}</h4>
                      <p className="mt-1 text-[11px] text-muted-foreground">{item.description}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleUsePromptInChat(item.prompt)}
                      className="inline-flex h-8 w-fit items-center gap-1.5 rounded-lg border border-border bg-background px-3 text-xs font-medium hover:bg-accent cursor-pointer"
                    >
                      <Sparkles className="h-3 w-3 text-primary" />
                      Use in Chat &rarr;
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="text-sm font-semibold">Connected RAG Knowledge Bases</h3>
              <div className="divide-y divide-border rounded-2xl border border-border bg-card">
                {knowledgeSources.map((src) => (
                  <div
                    key={src.id}
                    className="flex flex-wrap items-center justify-between gap-3 p-3.5 text-xs"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-muted text-primary">
                        <Database className="h-4 w-4" />
                      </div>
                      <div>
                        <div className="font-semibold">{src.name}</div>
                        <div className="text-[11px] text-muted-foreground">
                          {src.type} · {src.chunks.toLocaleString()} indexed chunks · Synced {src.lastSynced}
                        </div>
                      </div>
                    </div>
                    <button
                      type="button"
                      disabled={src.syncing}
                      onClick={() => handleReindexSource(src.id)}
                      className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-border bg-background px-3 text-xs font-medium hover:bg-accent disabled:opacity-50 cursor-pointer"
                    >
                      <RefreshCw className={cn("h-3 w-3", src.syncing && "animate-spin")} />
                      {src.syncing ? "Syncing..." : "Re-index"}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* VIEW 4: USAGE TELEMETRY & API KEYS */}
        {activeView === "usage" && (
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-border bg-card p-4">
                <div className="text-[11px] text-muted-foreground">Monthly Token Spend</div>
                <div className="mt-1 font-mono text-2xl font-bold">$418.60</div>
                <div className="mt-1 text-[11px] text-emerald-600 dark:text-emerald-400">
                  -14.2% vs last cycle (prompt caching)
                </div>
              </div>
              <div className="rounded-2xl border border-border bg-card p-4">
                <div className="text-[11px] text-muted-foreground">Total Requests (30d)</div>
                <div className="mt-1 font-mono text-2xl font-bold">142,890</div>
                <div className="mt-1 text-[11px] text-muted-foreground">
                  99.94% success · 312ms median latency
                </div>
              </div>
              <div className="rounded-2xl border border-border bg-card p-4">
                <div className="text-[11px] text-muted-foreground">Prompt Cache Hit Rate</div>
                <div className="mt-1 font-mono text-2xl font-bold">91.4%</div>
                <div className="mt-1 text-[11px] text-emerald-600 dark:text-emerald-400">
                  Saved $186.40 this month
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-card p-4 space-y-3">
              <h3 className="text-sm font-semibold">Workspace API Keys</h3>
              <form onSubmit={handleGenerateKey} className="flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  value={newKeyName}
                  onChange={(e) => setNewKeyName(e.target.value)}
                  placeholder="Key label (e.g., Staging Copilot Service)..."
                  className="h-9 flex-1 rounded-xl border border-border bg-background px-3 text-xs focus:border-ring focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={!newKeyName.trim()}
                  className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl bg-primary px-4 text-xs font-medium text-primary-foreground hover:opacity-90 disabled:opacity-40 cursor-pointer"
                >
                  <KeyRound className="h-3.5 w-3.5" />
                  Create Key
                </button>
              </form>

              <div className="divide-y divide-border rounded-xl border border-border bg-background">
                {apiKeys.map((k) => (
                  <div
                    key={k.id}
                    className="flex flex-wrap items-center justify-between gap-2 p-3 text-xs"
                  >
                    <div>
                      <div className="font-semibold">{k.name}</div>
                      <div className="font-mono text-[11px] text-muted-foreground">
                        {k.prefix} · {k.scope} · Last used {k.lastUsed}
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          navigator.clipboard?.writeText(k.prefix).catch(() => {})
                          setCopiedKeyId(k.id)
                          window.setTimeout(() => setCopiedKeyId(null), 1500)
                        }}
                        className="inline-flex h-7 items-center gap-1 rounded-lg border border-border bg-card px-2 text-[11px] hover:bg-accent cursor-pointer"
                      >
                        {copiedKeyId === k.id ? (
                          <Check className="h-3 w-3 text-emerald-500" />
                        ) : (
                          <Copy className="h-3 w-3" />
                        )}
                        {copiedKeyId === k.id ? "Copied" : "Copy"}
                      </button>
                      <button
                        type="button"
                        onClick={() => setApiKeys((prev) => prev.filter((x) => x.id !== k.id))}
                        className="inline-flex h-7 items-center rounded-lg border border-border bg-card px-2 text-[11px] text-rose-600 hover:bg-rose-500/10 dark:text-rose-400 cursor-pointer"
                      >
                        Revoke
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
