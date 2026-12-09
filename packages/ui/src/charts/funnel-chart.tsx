import * as React from "react"
import { Filter } from "lucide-react"
import { cn } from "../utils/cn"

// ==========================================
// 4. FUNNEL STATISTIC CHART (SaaS Conversion)
// ==========================================

export interface FunnelStageItem {
  name: string
  count: number
  value?: string
}

const DEFAULT_FUNNEL_STAGES: FunnelStageItem[] = [
  { name: "Website Visitors", count: 120000, value: "$0" },
  { name: "Free Trial Signups", count: 42000, value: "$0" },
  { name: "Product Qualified Leads", count: 18500, value: "$185k ARR pipeline" },
  { name: "Sales Demo & Trial", count: 6200, value: "$920k ARR pipeline" },
  { name: "Closed Won Customers", count: 2450, value: "$1.42M Net ARR" },
]

export interface FunnelStatisticChartProps {
  title?: string
  subtitle?: string
  stages?: FunnelStageItem[]
  className?: string
}

export const FunnelStatisticChart: React.FC<FunnelStatisticChartProps> = ({
  title = "Enterprise Sales & Conversion Funnel",
  subtitle = "End-to-end customer journey drop-off and conversion benchmarks",
  stages = DEFAULT_FUNNEL_STAGES,
  className,
}) => {
  const [hoveredIdx, setHoveredIdx] = React.useState<number | null>(null)
  const topCount = stages[0]?.count || 1

  return (
    <div
      className={cn(
        "rounded-2xl border border-zinc-200 bg-white p-5 shadow-xs dark:border-zinc-800 dark:bg-zinc-900 select-none",
        className
      )}
    >
      <div className="flex items-center justify-between border-b border-zinc-100 pb-3 dark:border-zinc-800/80">
        <div>
          <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
            <Filter className="h-4 w-4 text-blue-500" />
            {title}
          </h3>
          <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
            {subtitle}
          </p>
        </div>
        <div className="text-right">
          <span className="text-[10px] font-semibold uppercase text-zinc-400">Overall Win Rate</span>
          <div className="font-mono text-sm font-bold text-emerald-600 dark:text-emerald-400">
            {((stages[stages.length - 1].count / topCount) * 100).toFixed(1)}%
          </div>
        </div>
      </div>

      <div className="mt-5 space-y-3">
        {stages.map((stage, idx) => {
          const pctOfTop = (stage.count / topCount) * 100
          const prevCount = idx > 0 ? stages[idx - 1].count : null
          const dropoffPct = prevCount ? ((prevCount - stage.count) / prevCount) * 100 : null

          return (
            <div
              key={stage.name}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              className={cn(
                "rounded-xl border p-3 transition-all cursor-pointer",
                hoveredIdx === idx
                  ? "border-blue-500 bg-blue-50/40 shadow-xs dark:border-blue-500/60 dark:bg-blue-950/20"
                  : "border-zinc-100 bg-zinc-50/60 dark:border-zinc-800/70 dark:bg-zinc-800/30"
              )}
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 text-xs mb-2">
                <span className="font-semibold text-zinc-900 dark:text-zinc-100">
                  {idx + 1}. {stage.name}
                </span>
                <div className="flex items-center gap-2 font-mono">
                  <span className="font-bold text-zinc-900 dark:text-zinc-100">
                    {stage.count.toLocaleString()}
                  </span>
                  <span className="text-[11px] text-zinc-400">
                    ({pctOfTop.toFixed(1)}%)
                  </span>
                  {dropoffPct !== null && (
                    <span className="text-[10px] font-medium text-rose-500">
                      -{dropoffPct.toFixed(0)}% drop
                    </span>
                  )}
                </div>
              </div>

              {/* Progressive width bar */}
              <div className="h-2.5 w-full rounded-full bg-zinc-200/70 dark:bg-zinc-800 overflow-hidden">
                <div
                  className="h-full rounded-full bg-linear-to-r from-blue-600 to-indigo-500 transition-all duration-500"
                  style={{ width: `${Math.max(pctOfTop, 3)}%` }}
                />
              </div>

              {stage.value && (
                <div className="mt-1.5 text-right font-mono text-[10px] text-zinc-400">
                  {stage.value}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
export const FunnelChart = FunnelStatisticChart
