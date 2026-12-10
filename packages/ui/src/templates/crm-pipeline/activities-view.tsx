import * as React from "react"
import { Calendar, CheckCircle2, Circle, Plus } from "lucide-react"
import { cn } from "../../utils/cn"
import type { CrmActivity } from "./types"

export interface ActivitiesViewProps {
  activities: CrmActivity[]
  newTaskTitle: string
  filter: "all" | "open" | "done"
  onNewTaskTitleChange: (val: string) => void
  onFilterChange: (f: "all" | "open" | "done") => void
  onAddTask: (e: React.FormEvent) => void
  onToggleTask: (id: string) => void
}

export const ActivitiesView: React.FC<ActivitiesViewProps> = ({
  activities,
  newTaskTitle,
  filter,
  onNewTaskTitleChange,
  onFilterChange,
  onAddTask,
  onToggleTask,
}) => {
  const visible = activities.filter((a) =>
    filter === "all" ? true : filter === "open" ? !a.completed : a.completed
  )

  return (
    <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5">
      <form
        onSubmit={onAddTask}
        className="flex flex-col sm:flex-row gap-2 rounded-2xl border border-border bg-card p-3.5"
      >
        <input
          type="text"
          value={newTaskTitle}
          onChange={(e) => onNewTaskTitleChange(e.target.value)}
          placeholder="Add follow-up task (e.g., Send security whitepaper to Acme)..."
          className="h-9 flex-1 rounded-xl border border-border bg-background px-3 text-xs focus:border-ring focus:outline-none"
        />
        <button
          type="submit"
          disabled={!newTaskTitle.trim()}
          className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl bg-primary px-4 text-xs font-medium text-primary-foreground hover:opacity-90 disabled:opacity-40 cursor-pointer"
        >
          <Plus className="h-3.5 w-3.5" />
          Add Task
        </button>
      </form>

      <div className="flex items-center gap-1.5">
        {(
          [
            { id: "all", label: `All (${activities.length})` },
            { id: "open", label: `Open (${activities.filter((a) => !a.completed).length})` },
            { id: "done", label: `Completed (${activities.filter((a) => a.completed).length})` },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => onFilterChange(tab.id)}
            className={cn(
              "rounded-xl px-3 py-1.5 text-xs font-medium cursor-pointer",
              filter === tab.id
                ? "bg-primary text-primary-foreground"
                : "border border-border bg-card text-muted-foreground hover:text-foreground"
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="divide-y divide-border rounded-2xl border border-border bg-card">
        {visible.map((act) => (
          <div
            key={act.id}
            className="flex items-center justify-between gap-3 p-3.5 text-xs hover:bg-accent/40"
          >
            <button
              type="button"
              onClick={() => onToggleTask(act.id)}
              className="flex items-start gap-3 text-left cursor-pointer"
            >
              {act.completed ? (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
              ) : (
                <Circle className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
              )}
              <div>
                <div
                  className={cn(
                    "font-medium",
                    act.completed && "line-through text-muted-foreground"
                  )}
                >
                  {act.title}
                </div>
                <div className="mt-0.5 flex items-center gap-2 text-[11px] text-muted-foreground">
                  <span>{act.dealCompany}</span>
                  <span>&bull;</span>
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    {act.dueLabel}
                  </span>
                </div>
              </div>
            </button>
            <span className="shrink-0 rounded-md bg-muted px-2 py-0.5 text-[10px] font-semibold text-muted-foreground">
              {act.type}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
