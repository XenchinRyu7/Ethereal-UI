import * as React from "react"
import { Activity } from "lucide-react"
import { cn } from "../utils/cn"

export interface ChartDataPoint {
  label: string
  value: number
  secondary?: number
}

export interface BarStatisticChartProps {
  title?: string
  subtitle?: string
  data?: ChartDataPoint[]
  className?: string
}

const DEFAULT_BAR_DATA: ChartDataPoint[] = [
  { label: "Jan", value: 68, secondary: 52 },
  { label: "Feb", value: 74, secondary: 58 },
  { label: "Mar", value: 64, secondary: 60 },
  { label: "Apr", value: 82, secondary: 66 },
  { label: "May", value: 89, secondary: 72 },
  { label: "Jun", value: 96, secondary: 78 },
]

export const BarStatisticChart: React.FC<BarStatisticChartProps> = ({
  title = "Monthly Cohort Conversion",
  subtitle = "Enterprise vs self-serve onboarding completion (%)",
  data = DEFAULT_BAR_DATA,
  className,
}) => {
  const [activeIdx, setActiveIdx] = React.useState<number | null>(null)

  return (
    <div
      className={cn(
        "w-full rounded-2xl border border-zinc-200 bg-white p-5 shadow-2xs dark:border-zinc-800 dark:bg-zinc-900",
        className
      )}
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
            <Activity className="h-4 w-4 text-blue-600 dark:text-blue-400 shrink-0" />
            {title}
          </h3>
          <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
            {subtitle}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 text-[11px] text-zinc-500">
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-xs bg-blue-600" />
            Enterprise
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-xs bg-zinc-200 dark:bg-zinc-700" />
            Self-Serve
          </span>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-6 items-end gap-1.5 sm:gap-3 h-44 pt-6 px-1 sm:px-2">
        {data.map((d, idx) => {
          const isHovered = activeIdx === idx
          return (
            <div
              key={d.label}
              onMouseEnter={() => setActiveIdx(idx)}
              onMouseLeave={() => setActiveIdx(null)}
              className="group relative flex flex-col items-center gap-2 h-full justify-end cursor-pointer"
            >
              {isHovered && (
                <div className="absolute -top-6 rounded-md bg-zinc-900 px-2 py-0.5 font-mono text-[10px] text-white shadow-sm dark:bg-zinc-100 dark:text-zinc-900">
                  {d.value}%
                </div>
              )}
              <div className="w-full flex items-end justify-center gap-1.5 h-full">
                <div
                  style={{ height: `${d.value}%` }}
                  className="w-full max-w-[18px] rounded-t-md bg-blue-600 transition-all duration-300 group-hover:bg-blue-500"
                />
                {d.secondary !== undefined && (
                  <div
                    style={{ height: `${d.secondary}%` }}
                    className="w-full max-w-[14px] rounded-t-md bg-zinc-200 transition-all duration-300 dark:bg-zinc-700"
                  />
                )}
              </div>
              <span className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
                {d.label}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
