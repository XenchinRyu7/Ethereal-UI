import * as React from "react"
import {
  Bot,
  Check,
  ChevronDown,
  ChevronRight,
  Code2,
  Copy,
  FileCode2,
  Globe,
  Menu,
  MessageSquare,
  PanelRightClose,
  PanelRightOpen,
  Plus,
  Search,
  SendHorizontal,
  Sparkles,
  Terminal,
  Trash2,
  User,
  X,
} from "lucide-react"
import { cn } from "../utils/cn"

export interface AiArtifact {
  id: string
  title: string
  filename: string
  language: string
  code: string
}

export interface AiMessage {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: string
  thinking?: {
    duration: string
    steps: string[]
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

export interface AiAgentWorkspaceTemplateProps {
  workspaceName?: string
  className?: string
}

const MODELS = [
  { id: "claude-3.7-sonnet", name: "Claude 3.7 Sonnet", badge: "Reasoning" },
  { id: "gemini-2.5-pro", name: "Gemini 2.5 Pro", badge: "1M Context" },
  { id: "gpt-4.1", name: "GPT-4.1", badge: "Fast" },
] as const

const STARTER_PROMPTS = [
  {
    title: "API Rate Limiter",
    prompt: "Write a sliding-window Redis rate limiter middleware in TypeScript.",
    tag: "Backend",
  },
  {
    title: "SaaS Revenue SQL",
    prompt: "Write a PostgreSQL query to compute monthly net dollar retention (NDR).",
    tag: "Analytics",
  },
  {
    title: "React Table Perf",
    prompt: "How do I optimize a 10,000-row React data table without jank?",
    tag: "Frontend",
  },
  {
    title: "Release Changelog",
    prompt: "Draft concise v1.1 release notes for our UI component library.",
    tag: "Product",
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
          "Can you build a clean sliding-window rate limiter middleware for our Next.js / Edge API routes with custom headers?",
        timestamp: "10:14 AM",
      },
      {
        id: "m-2",
        role: "assistant",
        timestamp: "10:14 AM",
        thinking: {
          duration: "1.4s",
          steps: [
            "Checked Edge Runtime Web Crypto & Map compatibility",
            "Added X-RateLimit-Limit, X-RateLimit-Remaining, and Retry-After headers",
            "Generated zero-dependency TypeScript middleware artifact",
          ],
        },
        content:
          "Here is a production-ready sliding-window rate limiter designed for Edge runtimes. It tracks per-IP request buckets, injects standard `X-RateLimit-*` response headers, and returns `429 Too Many Requests` with a `Retry-After` hint when exceeded.\n\nClick the artifact card below to inspect or copy the full TypeScript file.",
        artifact: {
          id: "art-ratelimit",
          title: "Sliding Window Rate Limiter",
          filename: "middleware/rate-limit.ts",
          language: "typescript",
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
      },
      {
        id: "m-sql-2",
        role: "assistant",
        timestamp: "09:05 AM",
        thinking: {
          duration: "1.1s",
          steps: [
            "Aggregated MRR per account per billing month",
            "Joined prior-month active accounts to isolate expansion vs churn",
          ],
        },
        content:
          "This query groups recurring invoices by `account_id` and `billing_month`, then compares each cohort's current MRR against its prior-month baseline to output exact NDR percentage.",
        artifact: {
          id: "art-sql",
          title: "Monthly Net Dollar Retention",
          filename: "queries/monthly-ndr.sql",
          language: "sql",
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
  {
    id: "conv-audit",
    title: "Design System Accessibility Audit",
    updatedAt: "Yesterday",
    model: "Claude 3.7 Sonnet",
    messages: [
      {
        id: "m-a11y-1",
        role: "user",
        content: "Give me a quick checklist for WCAG AA compliance on dashboard tables.",
        timestamp: "Yesterday",
      },
      {
        id: "m-a11y-2",
        role: "assistant",
        timestamp: "Yesterday",
        content:
          "Key WCAG 2.1 AA checks for enterprise data tables:\n\n1. Use semantic `<thead>`, `<tbody>`, and `<th scope=\"col\">` headers.\n2. Ensure sortable column headers are native `<button>` elements with `aria-sort`.\n3. Maintain at least 4.5:1 text contrast in both Light and Dark mode.\n4. Keep horizontal scroll containers keyboard-focusable (`tabIndex={0}`).",
      },
    ],
  },
]

function buildDummyReply(prompt: string, model: string, deepThink: boolean): AiMessage {
  const lower = prompt.toLowerCase()
  const nowLabel = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })

  if (lower.includes("sql") || lower.includes("retention") || lower.includes("ndr") || lower.includes("query")) {
    return {
      id: `msg-${Date.now()}`,
      role: "assistant",
      timestamp: nowLabel,
      thinking: deepThink
        ? {
            duration: "1.6s",
            steps: [
              `Model ${model} analyzed cohort aggregation schema`,
              "Validated division-by-zero protection with NULLIF",
            ],
          }
        : undefined,
      content:
        "I generated a cohort-safe PostgreSQL query that calculates Net Dollar Retention while guarding against zero-baseline months. Open the artifact panel to copy it directly.",
      artifact: {
        id: `art-${Date.now()}`,
        title: "Cohort Retention Query",
        filename: "analytics/cohort-ndr.sql",
        language: "sql",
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

  if (lower.includes("react") || lower.includes("table") || lower.includes("perf") || lower.includes("component")) {
    return {
      id: `msg-${Date.now()}`,
      role: "assistant",
      timestamp: nowLabel,
      thinking: deepThink
        ? {
            duration: "1.2s",
            steps: [
              `Evaluated virtualization & memoization strategies on ${model}`,
              "Prepared lightweight React hook snippet",
            ],
          }
        : undefined,
      content:
        "To keep a 10,000-row table at 60fps:\n\n1. Virtualize visible rows so only ~25 DOM nodes mount at once.\n2. Memoize row cells and keep filter input state debounced (`useDeferredValue`).\n3. Avoid inline object/function allocations in column definitions.\n\nI attached a `useDeferredValue` filter hook artifact on the right.",
      artifact: {
        id: `art-${Date.now()}`,
        title: "Deferred Table Filter Hook",
        filename: "hooks/use-deferred-filter.ts",
        language: "typescript",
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

  return {
    id: `msg-${Date.now()}`,
    role: "assistant",
    timestamp: nowLabel,
    thinking: deepThink
      ? {
          duration: "1.1s",
          steps: [
            `Parsed request intent using ${model}`,
            "Structured actionable steps and code example",
          ],
        }
      : undefined,
    content: `Here is a structured response from **${model}** for your request:\n\n- **Goal**: ${prompt}\n- **Recommended approach**: Break the implementation into composable, strictly-typed modules with automated unit tests.\n- **Next step**: Open the generated starter snippet in the Artifact panel or send a follow-up to refine edge cases.`,
    artifact: {
      id: `art-${Date.now()}`,
      title: "Generated Starter Module",
      filename: "src/handler.ts",
      language: "typescript",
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
  const [conversations, setConversations] = React.useState<AiConversation[]>(INITIAL_CONVERSATIONS)
  const [activeConvId, setActiveConvId] = React.useState<string>(INITIAL_CONVERSATIONS[0].id)
  const [selectedModel, setSelectedModel] = React.useState<string>(MODELS[0].name)
  const [modelMenuOpen, setModelMenuOpen] = React.useState(false)
  const [sidebarOpen, setSidebarOpen] = React.useState(false)
  const [searchQuery, setSearchQuery] = React.useState("")
  const [draft, setDraft] = React.useState("")
  const [deepThink, setDeepThink] = React.useState(true)
  const [webSearch, setWebSearch] = React.useState(false)
  const [isGenerating, setIsGenerating] = React.useState(false)
  const [expandedThinking, setExpandedThinking] = React.useState<Record<string, boolean>>({})
  const [activeArtifact, setActiveArtifact] = React.useState<AiArtifact | null>(
    INITIAL_CONVERSATIONS[0].messages[1].artifact ?? null
  )
  const [artifactPanelOpen, setArtifactPanelOpen] = React.useState(true)
  const [copiedArtifact, setCopiedArtifact] = React.useState(false)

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
    setSidebarOpen(false)
  }

  const handleSelectConversation = (conv: AiConversation) => {
    setActiveConvId(conv.id)
    const lastArtifact = [...conv.messages].reverse().find((m) => m.artifact)?.artifact ?? null
    setActiveArtifact(lastArtifact)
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
    }

    const targetConvId = activeConversation.id
    setDraft("")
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
      const reply = buildDummyReply(trimmed, selectedModel, deepThink)
      setConversations((prev) =>
        prev.map((c) =>
          c.id === targetConvId
            ? { ...c, updatedAt: "Just now", messages: [...c.messages, reply] }
            : c
        )
      )
      if (reply.artifact) {
        setActiveArtifact(reply.artifact)
        setArtifactPanelOpen(true)
      }
      setIsGenerating(false)
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
    }, 320)
  }

  const handleCopyArtifact = () => {
    if (!activeArtifact) return
    navigator.clipboard?.writeText(activeArtifact.code).catch(() => {})
    setCopiedArtifact(true)
    window.setTimeout(() => setCopiedArtifact(false), 1800)
  }

  return (
    <div
      className={cn(
        "relative flex h-[740px] max-h-[85vh] min-h-[580px] w-full overflow-hidden rounded-2xl border border-border bg-background text-foreground shadow-sm",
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

      {/* Left Conversation History Sidebar */}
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
            <span className="truncate text-sm font-semibold tracking-tight">
              {workspaceName}
            </span>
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

        <div className="p-3 space-y-2.5">
          <button
            type="button"
            onClick={handleNewChat}
            className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-primary px-3 py-2 text-xs font-medium text-primary-foreground shadow-2xs transition-opacity hover:opacity-90 cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" />
            New Chat
          </button>

          <div className="relative">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search chats..."
              className="h-8 w-full rounded-lg border border-border bg-background pl-8 pr-2.5 text-xs text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-2 pb-3 space-y-1">
          <div className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
            Recent Threads
          </div>
          {filteredConversations.map((conv) => {
            const isActive = conv.id === activeConversation.id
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
                <div className="flex items-center gap-2 min-w-0">
                  <MessageSquare className="h-3.5 w-3.5 shrink-0 opacity-70" />
                  <div className="min-w-0">
                    <div className="truncate">{conv.title}</div>
                    <div className="text-[10px] text-muted-foreground">{conv.updatedAt}</div>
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

        <div className="border-t border-border p-3">
          <div className="rounded-xl border border-border bg-background p-2.5">
            <div className="flex items-center justify-between text-[11px] font-medium">
              <span>Context Window</span>
              <span className="font-mono text-muted-foreground">38%</span>
            </div>
            <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-muted">
              <div className="h-full w-[38%] rounded-full bg-primary" />
            </div>
            <p className="mt-1.5 text-[10px] text-muted-foreground">
              76k / 200k tokens · Pro Workspace
            </p>
          </div>
        </div>
      </aside>

      {/* Main Center Chat Area */}
      <div className="flex min-w-0 flex-1 flex-col bg-background">
        {/* Top Chat Header */}
        <header className="flex h-14 shrink-0 items-center justify-between gap-2 border-b border-border px-3 sm:px-5">
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open chat history"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-card text-foreground hover:bg-accent lg:hidden cursor-pointer"
            >
              <Menu className="h-4 w-4" />
            </button>

            {/* Model Switcher */}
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
                <div className="absolute left-0 top-10 z-40 w-56 rounded-xl border border-border bg-card p-1 shadow-lg">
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
                      <span>{m.name}</span>
                      <span className="rounded-md bg-muted px-1.5 py-0.5 text-[10px] font-mono text-muted-foreground">
                        {m.badge}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2">
            {activeArtifact && (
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

        {/* Scrollable Message Stream */}
        <div className="flex-1 overflow-y-auto px-4 py-6 sm:px-6">
          <div className="mx-auto max-w-2xl space-y-6">
            {activeConversation.messages.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-8 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-border bg-card shadow-2xs">
                  <Sparkles className="h-6 w-6 text-primary" />
                </div>
                <h2 className="mt-4 text-lg font-semibold tracking-tight">
                  What are we building today?
                </h2>
                <p className="mt-1 max-w-md text-xs text-muted-foreground">
                  Ask {selectedModel} to generate TypeScript modules, write SQL queries, or review system architecture.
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
                      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-border bg-card text-primary mt-0.5">
                        <Bot className="h-3.5 w-3.5" />
                      </div>
                    )}

                    <div
                      className={cn(
                        "max-w-[85%] space-y-2.5",
                        isUser && "flex flex-col items-end"
                      )}
                    >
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
                              Thought for {msg.thinking.duration} · {msg.thinking.steps.length} steps
                            </span>
                          </button>
                          {isTraceOpen && (
                            <ul className="space-y-1 border-t border-border px-3 py-2 text-[11px] text-muted-foreground">
                              {msg.thinking.steps.map((step) => (
                                <li key={step} className="flex items-start gap-1.5">
                                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-primary" />
                                  <span>{step}</span>
                                </li>
                              ))}
                            </ul>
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
                                {msg.artifact.title}
                              </div>
                              <div className="truncate font-mono text-[10px] text-muted-foreground">
                                {msg.artifact.filename}
                              </div>
                            </div>
                          </div>
                          <span className="shrink-0 rounded-md border border-border bg-background px-2 py-0.5 text-[10px] font-medium text-muted-foreground">
                            Open
                          </span>
                        </button>
                      )}
                    </div>

                    {isUser && (
                      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-muted text-foreground mt-0.5">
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
                  {selectedModel} is thinking...
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Bottom Prompt Composer */}
        <div className="shrink-0 border-t border-border bg-background p-3 sm:p-4">
          <form
            onSubmit={(e) => {
              e.preventDefault()
              submitPrompt(draft)
            }}
            className="mx-auto max-w-2xl rounded-2xl border border-zinc-800/80 bg-card p-2.5 shadow-2xs focus-within:border-zinc-950 focus-within:ring-2 focus-within:ring-zinc-950/15 dark:border-zinc-700 dark:focus-within:border-zinc-400 dark:focus-within:ring-zinc-400/20"
          >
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
            <div className="mt-1.5 flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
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

      {/* Right Code / Document Artifact Inspector */}
      {artifactPanelOpen && activeArtifact && (
        <aside className="hidden xl:flex w-[360px] 2xl:w-[420px] shrink-0 flex-col border-l border-border bg-card">
          <div className="flex h-14 items-center justify-between gap-2 border-b border-border px-4">
            <div className="flex items-center gap-2 min-w-0">
              <Code2 className="h-4 w-4 shrink-0 text-primary" />
              <div className="min-w-0">
                <div className="truncate text-xs font-semibold text-foreground">
                  {activeArtifact.title}
                </div>
                <div className="truncate font-mono text-[10px] text-muted-foreground">
                  {activeArtifact.filename}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handleCopyArtifact}
                className="inline-flex h-7 items-center gap-1 rounded-lg border border-border bg-background px-2 text-[11px] font-medium text-foreground hover:bg-accent cursor-pointer"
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

          <div className="flex-1 overflow-auto bg-zinc-950 p-4 font-mono text-[11px] leading-relaxed text-zinc-100">
            <pre className="whitespace-pre-wrap break-words">
              <code>{activeArtifact.code}</code>
            </pre>
          </div>
        </aside>
      )}
    </div>
  )
}
