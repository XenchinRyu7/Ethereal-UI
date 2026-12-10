import * as React from "react"
import { AreaStatisticChart } from "../../charts/area-chart"
import { FunnelChart } from "../../charts/funnel-chart"
import type { DealItem } from "./types"

export interface ForecastViewProps {
  deals: DealItem[]
}

export const ForecastView: React.FC<ForecastViewProps> = ({ deals }) => {
  const totalPipeline = deals.reduce((s, d) => s + d.valueArr, 0)
  const weightedArr = deals.reduce((s, d) => s + d.valueArr * (d.probability / 100), 0)
  const closedWonArr = deals
    .filter((d) => d.stage === "closed-won")
    .reduce((s, d) => s + d.valueArr, 0)

  return (
    <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-border bg-card p-4">
          <div className="text-[11px] text-muted-foreground">Total Active Pipeline</div>
          <div className="mt-1 font-mono text-2xl font-bold">
            ${totalPipeline.toLocaleString()}
          </div>
          <div className="mt-1 text-[11px] text-muted-foreground">
            Across {deals.length} active deals
          </div>
        </div>
        <div className="rounded-2xl border border-border bg-card p-4">
          <div className="text-[11px] text-muted-foreground">Weighted Forecast ARR</div>
          <div className="mt-1 font-mono text-2xl font-bold text-primary">
            ${Math.round(weightedArr).toLocaleString()}
          </div>
          <div className="mt-1 text-[11px] text-emerald-600 dark:text-emerald-400">
            Probability-adjusted Q4 projection
          </div>
        </div>
        <div className="rounded-2xl border border-border bg-card p-4">
          <div className="text-[11px] text-muted-foreground">Closed Won (QTD)</div>
          <div className="mt-1 font-mono text-2xl font-bold text-emerald-600 dark:text-emerald-400">
            ${closedWonArr.toLocaleString()}
          </div>
          <div className="mt-1 text-[11px] text-muted-foreground">
            {deals.filter((d) => d.stage === "closed-won").length} signed enterprise contracts
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <AreaStatisticChart
          title="Projected ARR Velocity"
          subtitle="Closed-won + weighted pipeline expansion trajectory"
          value={`$${Math.round(weightedArr).toLocaleString()}`}
          change="+22.4%"
        />
        <FunnelChart />
      </div>
    </div>
  )
}
