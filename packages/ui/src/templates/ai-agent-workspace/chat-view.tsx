import * as React from "react"
import {
  Bot,
  Check,
  ChevronDown,
  ChevronRight,
  Code2,
  Copy,
  Eye,
  FileCode2,
  GitBranch,
  Globe,
  Paperclip,
  SendHorizontal,
  Sparkles,
  Terminal,
  User,
  Wrench,
  X,
} from "lucide-react"
import { cn } from "../../utils/cn"
import { STARTER_PROMPTS } from "./data"
import type { AiArtifact, AiConversation } from "./types"

export interface ChatViewProps {
  conversation: AiConversation
  selectedModel: string
  draft: string
  attachments: string[]
  deepThink: boolean
  webSearch: boolean
  mcpEnabled: boolean
  isGenerating: boolean
  expandedThinking: Record<string, boolean>
  activeArtifact: AiArtifact | null
  artifactTab: "code" | "preview" | "diff"
  artifactPanelOpen: boolean
  copiedArtifact: boolean
  messagesEndRef: React.RefObject<HTMLDivElement | null>
  onDraftChange: (val: string) => void
  onSubmitPrompt: (text: string) => void
  onCycleAttachment: () => void
  onRemoveAttachment: (file: string) => void
  onToggleDeepThink: () => void
  onToggleWebSearch: () => void
  onToggleMcp: () => void
  onToggleThinking: (msgId: string) => void
  onInspectArtifact: (artifact: AiArtifact) => void
  onArtifactTabChange: (tab: "code" | "preview" | "diff") => void
  onCopyArtifact: () => void
  onCloseArtifact: () => void
}

export const ChatView: React.FC<ChatViewProps> = ({
  conversation,
  selectedModel,
  draft,
  attachments,
  deepThink,
  webSearch,
  mcpEnabled,
  isGenerating,
  expandedThinking,
  activeArtifact,
  artifactTab,
  artifactPanelOpen,
  copiedArtifact,
  messagesEndRef,
  onDraftChange,
  onSubmitPrompt,
  onCycleAttachment,
  onRemoveAttachment,
  onToggleDeepThink,
  onToggleWebSearch,
  onToggleMcp,
  onToggleThinking,
  onInspectArtifact,
  onArtifactTabChange,
  onCopyArtifact,
  onCloseArtifact,
}) => (
  <div className="flex min-h-0 flex-1">
    <div className="flex min-w-0 flex-1 flex-col">
      <div className="flex-1 overflow-y-auto px-4 py-5 sm:px-6">
        <div className="mx-auto max-w-2xl space-y-5">
          {conversation.messages.length === 0 ? (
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
                    onClick={() => onSubmitPrompt(item.prompt)}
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
            conversation.messages.map((msg) => {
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
                          onClick={() => onToggleThinking(msg.id)}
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
                        onClick={() => onInspectArtifact(msg.artifact!)}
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
            onSubmitPrompt(draft)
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
                    onClick={() => onRemoveAttachment(file)}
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
            onChange={(e) => onDraftChange(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault()
                onSubmitPrompt(draft)
              }
            }}
            placeholder={`Message ${selectedModel}...`}
            className="w-full resize-none bg-transparent px-1.5 py-1 text-xs sm:text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
          />

          <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={onCycleAttachment}
                className="inline-flex h-7 items-center gap-1 rounded-lg border border-border bg-background px-2 text-[11px] font-medium text-muted-foreground hover:text-foreground cursor-pointer"
              >
                <Paperclip className="h-3 w-3" />
                Attach
              </button>
              <button
                type="button"
                onClick={onToggleDeepThink}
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
                onClick={onToggleWebSearch}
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
                onClick={onToggleMcp}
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

    {/* Right Code / Summary / Diff Artifact Panel */}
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
              onClick={onCopyArtifact}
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
              onClick={onCloseArtifact}
              className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-muted-foreground hover:bg-accent hover:text-foreground cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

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
              onClick={() => onArtifactTabChange(t.id)}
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
)
