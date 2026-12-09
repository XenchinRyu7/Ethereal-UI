import * as React from "react"
import { Database, RefreshCw, Sparkles } from "lucide-react"
import { cn } from "../../utils/cn"
import { PROMPT_LIBRARY } from "./data"
import type { KnowledgeSource } from "./types"

export interface KnowledgeViewProps {
  promptFilter: string
  onPromptFilterChange: (cat: string) => void
  knowledgeSources: KnowledgeSource[]
  onUsePromptInChat: (promptText: string) => void
  onReindexSource: (id: string) => void
}

export const KnowledgeView: React.FC<KnowledgeViewProps> = ({
  promptFilter,
  onPromptFilterChange,
  knowledgeSources,
  onUsePromptInChat,
  onReindexSource,
}) => (
  <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-sm font-semibold">Reusable Prompt Templates</h3>
        <div className="flex items-center gap-1">
          {["All", "Engineering", "Analytics", "Security"].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => onPromptFilterChange(cat)}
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
              onClick={() => onUsePromptInChat(item.prompt)}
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
              onClick={() => onReindexSource(src.id)}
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
)
