import * as React from "react"
import { ArrowRight, Building2, Calendar, Plus, Search, Trash2, X } from "lucide-react"
import { cn } from "../../utils/cn"
import { DEAL_STAGES } from "./data"
import type { DealItem, DealStage } from "./types"

export interface PipelineViewProps {
  deals: DealItem[]
  search: string
  selectedDealId: string | null
  newDealTitle: string
  newDealCompany: string
  newDealValue: string
  onSearchChange: (val: string) => void
  onSelectDeal: (id: string | null) => void
  onMoveDealStage: (dealId: string, stage: DealStage) => void
  onDeleteDeal: (dealId: string) => void
  onNewDealTitleChange: (val: string) => void
  onNewDealCompanyChange: (val: string) => void
  onNewDealValueChange: (val: string) => void
  onCreateDeal: (e: React.FormEvent) => void
}

export const PipelineView: React.FC<PipelineViewProps> = ({
  deals,
  search,
  selectedDealId,
  newDealTitle,
  newDealCompany,
  newDealValue,
  onSearchChange,
  onSelectDeal,
  onMoveDealStage,
  onDeleteDeal,
  onNewDealTitleChange,
  onNewDealCompanyChange,
  onNewDealValueChange,
  onCreateDeal,
}) => {
  const filteredDeals = React.useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return deals
    return deals.filter(
      (d) =>
        d.title.toLowerCase().includes(q) ||
        d.company.toLowerCase().includes(q) ||
        d.owner.toLowerCase().includes(q)
    )
  }, [deals, search])

  const selectedDeal = deals.find((d) => d.id === selectedDealId) ?? null

  return (
    <div className="flex min-h-0 flex-1">
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Toolbar + Quick Create Deal */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-border bg-card/50 p-3 sm:px-4">
          <div className="relative w-full sm:w-56">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search deals or accounts..."
              className="h-8 w-full rounded-lg border border-border bg-background pl-8 pr-2.5 text-xs focus:border-ring focus:outline-none"
            />
          </div>

          <form onSubmit={onCreateDeal} className="flex flex-wrap items-center gap-1.5">
            <input
              type="text"
              value={newDealTitle}
              onChange={(e) => onNewDealTitleChange(e.target.value)}
              placeholder="Deal title..."
              className="h-8 w-36 rounded-lg border border-border bg-background px-2.5 text-xs focus:border-ring focus:outline-none"
            />
            <input
              type="text"
              value={newDealCompany}
              onChange={(e) => onNewDealCompanyChange(e.target.value)}
              placeholder="Company..."
              className="h-8 w-32 rounded-lg border border-border bg-background px-2.5 text-xs focus:border-ring focus:outline-none"
            />
            <input
              type="number"
              min={1000}
              step={500}
              value={newDealValue}
              onChange={(e) => onNewDealValueChange(e.target.value)}
              placeholder="ARR ($)"
              className="h-8 w-24 rounded-lg border border-border bg-background px-2.5 font-mono text-xs focus:border-ring focus:outline-none"
            />
            <button
              type="submit"
              disabled={!newDealTitle.trim() || !newDealCompany.trim()}
              className="inline-flex h-8 items-center gap-1 rounded-lg bg-primary px-3 text-xs font-medium text-primary-foreground hover:opacity-90 disabled:opacity-40 cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              Add Deal
            </button>
          </form>
        </div>

        {/* Horizontal Kanban Pipeline */}
        <div className="flex-1 overflow-x-auto p-3 sm:p-4">
          <div className="grid min-w-[960px] grid-cols-5 gap-3">
            {DEAL_STAGES.map((stage, stageIdx) => {
              const stageDeals = filteredDeals.filter((d) => d.stage === stage.id)
              const stageSum = stageDeals.reduce((sum, d) => sum + d.valueArr, 0)
              const nextStage = DEAL_STAGES[stageIdx + 1]

              return (
                <div
                  key={stage.id}
                  className="flex flex-col rounded-2xl border border-border bg-card/60 p-2.5"
                >
                  <div className="mb-2.5 flex items-center justify-between px-1">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <span className={cn("h-2 w-2 rounded-full shrink-0", stage.dotClass)} />
                      <span className="truncate text-xs font-semibold">{stage.label}</span>
                      <span className="rounded bg-muted px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
                        {stageDeals.length}
                      </span>
                    </div>
                  </div>
                  <div className="mb-2.5 px-1 font-mono text-[11px] font-semibold text-muted-foreground">
                    ${stageSum.toLocaleString()} ARR
                  </div>

                  <div className="space-y-2">
                    {stageDeals.map((deal) => (
                      <div
                        key={deal.id}
                        role="button"
                        tabIndex={0}
                        onClick={() => onSelectDeal(deal.id)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") onSelectDeal(deal.id)
                        }}
                        className={cn(
                          "rounded-xl border bg-background p-3 text-left transition-all cursor-pointer",
                          selectedDealId === deal.id
                            ? "border-primary ring-1 ring-primary/30"
                            : "border-border hover:border-foreground/30"
                        )}
                      >
                        <div className="flex items-center justify-between gap-1 text-[10px]">
                          <span className="inline-flex items-center gap-1 font-medium text-muted-foreground truncate">
                            <Building2 className="h-3 w-3 shrink-0" />
                            {deal.company}
                          </span>
                          <span
                            className={cn(
                              "rounded px-1.5 py-0.5 font-semibold",
                              deal.priority === "High"
                                ? "bg-rose-500/12 text-rose-600 dark:text-rose-400"
                                : "bg-muted text-muted-foreground"
                            )}
                          >
                            {deal.priority}
                          </span>
                        </div>

                        <div className="mt-1.5 text-xs font-semibold leading-snug text-foreground">
                          {deal.title}
                        </div>

                        <div className="mt-2.5 flex items-center justify-between text-[11px]">
                          <span className="font-mono font-bold text-foreground">
                            ${deal.valueArr.toLocaleString()}
                          </span>
                          <span className="inline-flex items-center gap-1 text-[10px] text-muted-foreground">
                            <Calendar className="h-2.5 w-2.5" />
                            {deal.closeDate}
                          </span>
                        </div>

                        {nextStage && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation()
                              onMoveDealStage(deal.id, nextStage.id)
                            }}
                            className="mt-2.5 flex w-full items-center justify-center gap-1 rounded-lg border border-border bg-card py-1 text-[10px] font-medium text-muted-foreground hover:bg-accent hover:text-foreground cursor-pointer"
                          >
                            Move to {nextStage.label}
                            <ArrowRight className="h-2.5 w-2.5" />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Right Deal Inspector Drawer */}
      {selectedDeal && (
        <aside className="hidden xl:flex w-80 shrink-0 flex-col border-l border-border bg-card">
          <div className="flex h-12 items-center justify-between border-b border-border px-4">
            <span className="text-xs font-semibold">Deal Inspector</span>
            <button
              type="button"
              aria-label="Close deal inspector"
              onClick={() => onSelectDeal(null)}
              className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-muted-foreground hover:bg-accent cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4 text-xs">
            <div>
              <div className="text-[11px] text-muted-foreground">{selectedDeal.company}</div>
              <h3 className="mt-0.5 text-sm font-bold">{selectedDeal.title}</h3>
              <div className="mt-2 font-mono text-xl font-bold text-primary">
                ${selectedDeal.valueArr.toLocaleString()} ARR
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="text-[11px] font-medium text-muted-foreground">Pipeline Stage</div>
              <div className="flex flex-wrap gap-1">
                {DEAL_STAGES.map((st) => (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => onMoveDealStage(selectedDeal.id, st.id)}
                    className={cn(
                      "rounded-lg border px-2 py-1 text-[10px] font-medium cursor-pointer",
                      selectedDeal.stage === st.id
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-border bg-background text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {st.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-border bg-background p-3 space-y-1.5">
              <div className="flex justify-between text-[11px]">
                <span className="text-muted-foreground">Win Probability</span>
                <span className="font-mono font-semibold">{selectedDeal.probability}%</span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-primary transition-all"
                  style={{ width: `${selectedDeal.probability}%` }}
                />
              </div>
              <div className="flex justify-between pt-1 text-[11px] text-muted-foreground">
                <span>Owner: {selectedDeal.owner}</span>
                <span>Target: {selectedDeal.closeDate}</span>
              </div>
            </div>

            <div className="rounded-xl border border-border bg-background p-3 space-y-1">
              <div className="text-[11px] font-semibold">Deal Notes</div>
              <p className="text-[11px] leading-relaxed text-muted-foreground">
                {selectedDeal.notes}
              </p>
            </div>
          </div>

          <div className="border-t border-border p-3">
            <button
              type="button"
              onClick={() => onDeleteDeal(selectedDeal.id)}
              className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-rose-500/30 bg-rose-500/10 py-2 text-xs font-medium text-rose-600 hover:bg-rose-500/20 dark:text-rose-400 cursor-pointer"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Archive Deal
            </button>
          </div>
        </aside>
      )}
    </div>
  )
}
