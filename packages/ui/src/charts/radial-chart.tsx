import * as React from "react"
import { Gauge } from "lucide-react"
import { cn } from "../utils/cn"

export const RadialStatisticChart: React.FC<{
  title?: string
  score?: number
  className?: string
}> = ({
  title = "Workspace Health & SLA Score",
  score = 98,
  className,
}) => {
  return (
    <div
      className={cn(
        "w-full rounded-2xl border border-zinc-200 bg-white p-5 shadow-2xs dark:border-zinc-800 dark:bg-zinc-900",
        className
      )}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Gauge className="h-4 w-4 text-blue-600 dark:text-blue-400" />
          <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
            {title}
          </h3>
        </div>
        <span className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
          Excellent
        </span>
      </div>

      <div className="mt-5 flex flex-col items-center gap-6 sm:flex-row sm:justify-around">
        {/* Concentric Activity Rings */}
        <div className="relative flex h-36 w-36 items-center justify-center shrink-0">
          <svg className="h-36 w-36 -rotate-90" viewBox="0 0 128 128">
            <circle
              cx="64"
              cy="64"
              r="52"
              fill="none"
              stroke="currentColor"
              strokeWidth="10"
              className="text-zinc-100 dark:text-zinc-800"
            />
            <circle
              cx="64"
              cy="64"
              r="52"
              fill="none"
              stroke="var(--primary)"
              strokeWidth="10"
              strokeDasharray="326"
              strokeDashoffset="22"
              strokeLinecap="round"
            />
            <circle
              cx="64"
              cy="64"
              r="38"
              fill="none"
              stroke="currentColor"
              strokeWidth="10"
              className="text-zinc-100 dark:text-zinc-800"
            />
            <circle
              cx="64"
              cy="64"
              r="38"
              fill="none"
              stroke="var(--chart-2, #10b981)"
              strokeWidth="10"
              strokeDasharray="238"
              strokeDashoffset="28"
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-2xl font-bold text-zinc-900 dark:text-white">
              {score}
            </span>
            <span className="text-[10px] text-zinc-400">/ 100</span>
          </div>
        </div>

        <div className="w-full max-w-xs space-y-3 text-xs">
          <div className="space-y-1">
            <div className="flex justify-between">
              <span className="text-zinc-500">Global Uptime SLA</span>
              <span className="font-mono font-semibold text-zinc-900 dark:text-white">
                99.98%
              </span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-zinc-100 dark:bg-zinc-800">
              <div className="h-full w-[98%] rounded-full bg-blue-600" />
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex justify-between">
              <span className="text-zinc-500">Edge Cache Hit Ratio</span>
              <span className="font-mono font-semibold text-zinc-900 dark:text-white">
                94.2%
              </span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-zinc-100 dark:bg-zinc-800">
              <div className="h-full w-[94%] rounded-full bg-emerald-500" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
