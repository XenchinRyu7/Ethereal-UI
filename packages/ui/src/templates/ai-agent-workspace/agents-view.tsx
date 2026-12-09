import * as React from "react"
import { Activity, Pause, Play, Plus } from "lucide-react"
import { cn } from "../../utils/cn"
import type { AgentWorkflow } from "./types"

export interface AgentsViewProps {
  agents: AgentWorkflow[]
  newAgentName: string
  onNewAgentNameChange: (val: string) => void
  onCreateAgent: (e: React.FormEvent) => void
  onToggleAgent: (id: string) => void
  onRunAgent: (id: string) => void
}

export const AgentsView: React.FC<AgentsViewProps> = ({
  agents,
  newAgentName,
  onNewAgentNameChange,
  onCreateAgent,
  onToggleAgent,
  onRunAgent,
}) => (
  <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
    <form
      onSubmit={onCreateAgent}
      className="flex flex-col sm:flex-row gap-2 rounded-2xl border border-border bg-card p-3.5"
    >
      <input
        type="text"
        value={newAgentName}
        onChange={(e) => onNewAgentNameChange(e.target.value)}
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
            <span className="text-[11px] text-muted-foreground">Last run: {agent.lastRun}</span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onToggleAgent(agent.id)}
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
                onClick={() => onRunAgent(agent.id)}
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
)
