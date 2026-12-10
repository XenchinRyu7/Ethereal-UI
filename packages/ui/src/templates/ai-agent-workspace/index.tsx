import * as React from "react"
import {
  BarChart3,
  BookOpen,
  Bot,
  ChevronDown,
  Cpu,
  Menu,
  MessageSquare,
  PanelRightClose,
  PanelRightOpen,
  Plus,
  Search,
  Sparkles,
  Trash2,
  X,
} from "lucide-react"
import { cn } from "../../utils/cn"
import { AgentsView } from "./agents-view"
import { ChatView } from "./chat-view"
import {
  INITIAL_AGENTS,
  INITIAL_API_KEYS,
  INITIAL_CONVERSATIONS,
  INITIAL_KNOWLEDGE,
  MODELS,
  SAMPLE_ATTACHMENTS,
  buildDummyReply,
} from "./data"
import { KnowledgeView } from "./knowledge-view"
import type {
  AgentWorkflow,
  AiAgentWorkspaceTemplateProps,
  AiArtifact,
  AiConversation,
  AiMessage,
  ApiKeyEntry,
  KnowledgeSource,
  WorkspaceView,
} from "./types"
import { UsageView } from "./usage-view"

export type {
  AiAgentWorkspaceTemplateProps,
  AiArtifact,
  AiConversation,
  AiMessage,
  AiToolCall,
} from "./types"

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

  const [agents, setAgents] = React.useState<AgentWorkflow[]>(INITIAL_AGENTS)
  const [newAgentName, setNewAgentName] = React.useState("")
  const [knowledgeSources, setKnowledgeSources] = React.useState<KnowledgeSource[]>(INITIAL_KNOWLEDGE)
  const [promptFilter, setPromptFilter] = React.useState<string>("All")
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
      prev.map((c) =>
        c.id === targetConvId
          ? {
              ...c,
              title: c.messages.length === 0 ? trimmed.slice(0, 38) : c.title,
              updatedAt: "Just now",
              messages: [...c.messages, userMsg],
            }
          : c
      )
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
    setAgents((prev) => [
      {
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
      },
      ...prev,
    ])
    setNewAgentName("")
  }

  const handleUsePromptInChat = (promptText: string) => {
    const newId = `conv-${Date.now()}`
    setConversations((prev) => [
      { id: newId, title: promptText.slice(0, 36), updatedAt: "Just now", model: selectedModel, messages: [] },
      ...prev,
    ])
    setActiveConvId(newId)
    setActiveView("chat")
    setDraft(promptText)
  }

  const handleReindexSource = (id: string) => {
    setKnowledgeSources((prev) => prev.map((s) => (s.id === id ? { ...s, syncing: true } : s)))
    window.setTimeout(() => {
      setKnowledgeSources((prev) =>
        prev.map((s) =>
          s.id === id ? { ...s, syncing: false, chunks: s.chunks + 14, lastSynced: "Just now" } : s
        )
      )
    }, 500)
  }

  const handleGenerateKey = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newKeyName.trim()) return
    const rand = Math.random().toString(16).slice(2, 6)
    setApiKeys((prev) => [
      {
        id: `key-${Date.now()}`,
        name: newKeyName.trim(),
        prefix: `sk-eth-live-${rand}...${rand}`,
        scope: "Full Access",
        created: "Today",
        lastUsed: "Never",
      },
      ...prev,
    ])
    setNewKeyName("")
  }

  const navItems: Array<{ id: WorkspaceView; label: string; icon: React.ReactNode; badge?: string }> = [
    { id: "chat", label: "Chat & Artifacts", icon: <MessageSquare className="h-3.5 w-3.5" /> },
    { id: "agents", label: "Agent Fleet", icon: <Cpu className="h-3.5 w-3.5" />, badge: String(agents.filter((a) => a.enabled).length) },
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
      {sidebarOpen && (
        <div className="fixed inset-0 z-20 bg-black/40 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Left Sidebar */}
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
            className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-muted-foreground hover:bg-accent lg:hidden cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-2.5 space-y-1 border-b border-border">
          <button
            type="button"
            onClick={handleNewChat}
            className="mb-2 flex w-full items-center justify-center gap-1.5 rounded-xl bg-primary px-3 py-2 text-xs font-medium text-primary-foreground shadow-2xs hover:opacity-90 cursor-pointer"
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

        <div className="p-2.5 pb-1">
          <div className="relative">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter threads..."
              className="h-8 w-full rounded-lg border border-border bg-background pl-8 pr-2.5 text-xs focus:border-ring focus:outline-none"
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
                  isActive ? "bg-accent text-foreground font-medium" : "text-muted-foreground hover:bg-accent/60 hover:text-foreground"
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
                  className="opacity-0 group-hover:opacity-100 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-muted-foreground hover:bg-background hover:text-rose-500 cursor-pointer"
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
              <span>Context Budget</span>
              <span className="font-mono text-emerald-600 dark:text-emerald-400">91% cache</span>
            </div>
            <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-muted">
              <div className="h-full w-[42%] rounded-full bg-primary" />
            </div>
            <p className="mt-1.5 text-[10px] text-muted-foreground">84k / 200k tokens · Enterprise Plan</p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col bg-background">
        <header className="flex h-14 shrink-0 items-center justify-between gap-2 border-b border-border px-3 sm:px-5">
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open workspace sidebar"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-card hover:bg-accent lg:hidden cursor-pointer"
            >
              <Menu className="h-4 w-4" />
            </button>

            {activeView === "chat" ? (
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setModelMenuOpen((v) => !v)}
                  className="inline-flex h-8 items-center gap-1.5 rounded-xl border border-border bg-card px-2.5 text-xs font-medium hover:bg-accent cursor-pointer"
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
                          "flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-xs cursor-pointer",
                          selectedModel === m.name ? "bg-accent font-medium" : "text-muted-foreground hover:bg-accent/60"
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
              <span className="text-sm font-semibold">
                {activeView === "agents"
                  ? "Autonomous Agent Fleet"
                  : activeView === "knowledge"
                  ? "Prompt Library & RAG Sources"
                  : "Usage Telemetry & API Keys"}
              </span>
            )}
          </div>

          {activeView === "chat" && activeArtifact && (
            <button
              type="button"
              onClick={() => setArtifactPanelOpen((v) => !v)}
              className="inline-flex h-8 items-center gap-1.5 rounded-xl border border-border bg-card px-2.5 text-xs font-medium hover:bg-accent cursor-pointer"
            >
              {artifactPanelOpen ? <PanelRightClose className="h-3.5 w-3.5" /> : <PanelRightOpen className="h-3.5 w-3.5" />}
              <span className="hidden sm:inline">Artifact</span>
            </button>
          )}
        </header>

        {activeView === "chat" && (
          <ChatView
            conversation={activeConversation}
            selectedModel={selectedModel}
            draft={draft}
            attachments={attachments}
            deepThink={deepThink}
            webSearch={webSearch}
            mcpEnabled={mcpEnabled}
            isGenerating={isGenerating}
            expandedThinking={expandedThinking}
            activeArtifact={activeArtifact}
            artifactTab={artifactTab}
            artifactPanelOpen={artifactPanelOpen}
            copiedArtifact={copiedArtifact}
            messagesEndRef={messagesEndRef}
            onDraftChange={setDraft}
            onSubmitPrompt={submitPrompt}
            onCycleAttachment={() => {
              const nextFile = SAMPLE_ATTACHMENTS.find((f) => !attachments.includes(f))
              if (nextFile) setAttachments((prev) => [...prev, nextFile])
            }}
            onRemoveAttachment={(file) => setAttachments((prev) => prev.filter((f) => f !== file))}
            onToggleDeepThink={() => setDeepThink((v) => !v)}
            onToggleWebSearch={() => setWebSearch((v) => !v)}
            onToggleMcp={() => setMcpEnabled((v) => !v)}
            onToggleThinking={(msgId) =>
              setExpandedThinking((prev) => ({ ...prev, [msgId]: !prev[msgId] }))
            }
            onInspectArtifact={(art) => {
              setActiveArtifact(art)
              setArtifactPanelOpen(true)
            }}
            onArtifactTabChange={setArtifactTab}
            onCopyArtifact={() => {
              if (!activeArtifact) return
              navigator.clipboard?.writeText(activeArtifact.code).catch(() => {})
              setCopiedArtifact(true)
              window.setTimeout(() => setCopiedArtifact(false), 1800)
            }}
            onCloseArtifact={() => setArtifactPanelOpen(false)}
          />
        )}

        {activeView === "agents" && (
          <AgentsView
            agents={agents}
            newAgentName={newAgentName}
            onNewAgentNameChange={setNewAgentName}
            onCreateAgent={handleCreateAgent}
            onToggleAgent={(id) =>
              setAgents((prev) => prev.map((a) => (a.id === id ? { ...a, enabled: !a.enabled } : a)))
            }
            onRunAgent={handleRunAgent}
          />
        )}

        {activeView === "knowledge" && (
          <KnowledgeView
            promptFilter={promptFilter}
            onPromptFilterChange={setPromptFilter}
            knowledgeSources={knowledgeSources}
            onUsePromptInChat={handleUsePromptInChat}
            onReindexSource={handleReindexSource}
          />
        )}

        {activeView === "usage" && (
          <UsageView
            apiKeys={apiKeys}
            newKeyName={newKeyName}
            copiedKeyId={copiedKeyId}
            onNewKeyNameChange={setNewKeyName}
            onGenerateKey={handleGenerateKey}
            onCopyKey={(id, prefix) => {
              navigator.clipboard?.writeText(prefix).catch(() => {})
              setCopiedKeyId(id)
              window.setTimeout(() => setCopiedKeyId(null), 1500)
            }}
            onRevokeKey={(id) => setApiKeys((prev) => prev.filter((x) => x.id !== id))}
          />
        )}
      </div>
    </div>
  )
}
