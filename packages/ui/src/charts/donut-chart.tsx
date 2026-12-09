import * as React from "react"
import { PieChart as PieChartIcon } from "lucide-react"
import { cn } from "../utils/cn"

export interface DonutSegment {
  label: string
  value: number
  color: string
  dotClass: string
}

const DEFAULT_DONUT_SEGMENTS: DonutSegment[] = [
  { label: "Enterprise Cloud", value: 48, color: "var(--primary)", dotClass: "bg-blue-600" },
  { label: "Growth Team", value: 32, color: "var(--chart-2, #8b5cf6)", dotClass: "bg-violet-500" },
  { label: "Self-Serve Pro", value: 20, color: "var(--chart-3, #10b981)", dotClass: "bg-emerald-500" },
]

export const DonutStatisticChart: React.FC<{
  title?: string
  segments?: DonutSegment[]
  className?: string
}> = ({
  title = "Revenue Distribution by Tier",
  segments = DEFAULT_DONUT_SEGMENTS,
  className,
}) => {
  const [activeSegment, setActiveSegment] = React.useState<number | null>(null)
  const total = segments.reduce((acc, s) => acc + s.value, 0)
  const radius = 50
  const circumference = 2 * Math.PI * radius
  let cumulativePercent = 0

  const current = activeSegment !== null ? segments[activeSegment] : null

  return (
    <div
      className={cn(
        "w-full rounded-2xl border border-zinc-200 bg-white p-5 shadow-2xs dark:border-zinc-800 dark:bg-zinc-900",
        className
      )}
    >
      <div className="flex items-center gap-2">
        <PieChartIcon className="h-4 w-4 text-blue-600 dark:text-blue-400" />
        <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
          {title}
        </h3>
      </div>

      <div className="mt-5 flex flex-col items-center gap-6 sm:flex-row sm:justify-around">
        <div className="relative flex h-36 w-36 items-center justify-center shrink-0">
          <svg className="h-36 w-36 -rotate-90" viewBox="0 0 128 128">
            <circle
              cx="64"
              cy="64"
              r={radius}
              fill="none"
              stroke="currentColor"
              strokeWidth="14"
              className="text-zinc-100 dark:text-zinc-800"
            />
            {segments.map((seg, idx) => {
              const strokeDasharray = `${(seg.value / total) * circumference} ${circumference}`
              const strokeDashoffset = -cumulativePercent * circumference
              cumulativePercent += seg.value / total

              return (
                <circle
                  key={seg.label}
                  cx="64"
                  cy="64"
                  r={radius}
                  fill="none"
                  stroke={seg.color}
                  strokeWidth={activeSegment === idx ? "17" : "14"}
                  strokeDasharray={strokeDasharray}
                  strokeDashoffset={strokeDashoffset}
                  className="transition-all duration-200 cursor-pointer"
                  onMouseEnter={() => setActiveSegment(idx)}
                  onMouseLeave={() => setActiveSegment(null)}
                />
              )
            })}
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
            <span className="text-xl font-bold text-zinc-900 dark:text-white">
              {current ? `${current.value}%` : "100%"}
            </span>
            <span className="text-[10px] text-zinc-400">
              {current ? current.label : "Total Share"}
            </span>
          </div>
        </div>

        <div className="w-full max-w-xs space-y-2.5">
          {segments.map((seg, idx) => (
            <div
              key={seg.label}
              onMouseEnter={() => setActiveSegment(idx)}
              onMouseLeave={() => setActiveSegment(null)}
              className={cn(
                "flex items-center justify-between rounded-xl border px-3 py-2 text-xs transition-colors cursor-pointer",
                activeSegment === idx
                  ? "border-blue-500/40 bg-zinc-50 dark:bg-zinc-800/70"
                  : "border-zinc-200/70 dark:border-zinc-800"
              )}
            >
              <span className="flex items-center gap-2 font-medium text-zinc-700 dark:text-zinc-200">
                <span className={cn("h-2.5 w-2.5 rounded-full", seg.dotClass)} />
                {seg.label}
              </span>
              <span className="font-mono font-semibold text-zinc-900 dark:text-white">
                {seg.value}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
