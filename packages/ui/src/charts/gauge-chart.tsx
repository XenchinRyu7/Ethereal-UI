import * as React from "react"
import { Gauge } from "lucide-react"
import { cn } from "../utils/cn"

// ==========================================
// 5. GAUGE STATISTIC CHART (Speedometer/Capacity)
// ==========================================

export interface GaugeStatisticChartProps {
  title?: string
  subtitle?: string
  value?: number
  min?: number
  max?: number
  unit?: string
  statusLabel?: string
  className?: string
}

export const GaugeStatisticChart: React.FC<GaugeStatisticChartProps> = ({
  title = "Cluster Compute & GPU Pressure",
  subtitle = "Real-time AI inference capacity load",
  value = 78,
  min = 0,
  max = 100,
  unit = "%",
  statusLabel = "Elevated",
  className,
}) => {
  const radius = 80
  const cx = 130
  const cy = 110
  const clampedVal = Math.min(Math.max(value, min), max)
  const pct = (clampedVal - min) / (max - min)

  // -180 deg to 0 deg
  const needleAngle = -180 + pct * 180
  const needleRad = (needleAngle * Math.PI) / 180
  const needleX = cx + (radius - 16) * Math.cos(needleRad)
  const needleY = cy + (radius - 16) * Math.sin(needleRad)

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
            <Gauge className="h-4 w-4 text-amber-500" />
            {title}
          </h3>
          <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
            {subtitle}
          </p>
        </div>
        <span
          className={cn(
            "rounded-md px-2 py-0.5 text-[11px] font-semibold",
            pct < 0.6
              ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300"
              : pct < 0.85
              ? "bg-amber-100 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300"
              : "bg-rose-100 text-rose-800 dark:bg-rose-950/40 dark:text-rose-300"
          )}
        >
          {statusLabel}
        </span>
      </div>

      <div className="relative mt-2 flex flex-col items-center justify-center">
        <svg viewBox="0 0 260 140" className="w-full max-w-[280px] overflow-visible">
          {/* Background Arc */}
          <path
            d={`M ${cx - radius} ${cy} A ${radius} ${radius} 0 0 1 ${cx + radius} ${cy}`}
            fill="none"
            stroke="currentColor"
            strokeWidth={14}
            strokeLinecap="round"
            className="text-zinc-100 dark:text-zinc-800"
          />

          {/* Safe Zone (0-60%) Emerald */}
          <path
            d={`M ${cx - radius} ${cy} A ${radius} ${radius} 0 0 1 ${cx - radius * 0.3} ${cy - radius * 0.95}`}
            fill="none"
            stroke="#10b981"
            strokeWidth={14}
            strokeLinecap="round"
            opacity={0.8}
          />

          {/* Elevated Zone (60-85%) Amber */}
          <path
            d={`M ${cx - radius * 0.25} ${cy - radius * 0.96} A ${radius} ${radius} 0 0 1 ${cx + radius * 0.58} ${cy - radius * 0.81}`}
            fill="none"
            stroke="#f59e0b"
            strokeWidth={14}
            opacity={0.8}
          />

          {/* Critical Zone (85-100%) Rose */}
          <path
            d={`M ${cx + radius * 0.62} ${cy - radius * 0.78} A ${radius} ${radius} 0 0 1 ${cx + radius} ${cy}`}
            fill="none"
            stroke="#f43f5e"
            strokeWidth={14}
            strokeLinecap="round"
            opacity={0.8}
          />

          {/* Needle */}
          <line
            x1={cx}
            y1={cy}
            x2={needleX}
            y2={needleY}
            stroke="currentColor"
            strokeWidth={3}
            strokeLinecap="round"
            className="text-zinc-800 dark:text-zinc-100 transition-all duration-500"
          />

          {/* Pivot Dot */}
          <circle cx={cx} cy={cy} r={6} className="fill-zinc-800 dark:fill-zinc-100" />
          <circle cx={cx} cy={cy} r={3} fill="#fff" />

          {/* Min/Max indicators */}
          <text x={cx - radius} y={cy + 16} textAnchor="middle" className="fill-zinc-400 text-[10px] font-mono">
            {min}
          </text>
          <text x={cx + radius} y={cy + 16} textAnchor="middle" className="fill-zinc-400 text-[10px] font-mono">
            {max}
          </text>
        </svg>

        {/* Center Big Number */}
        <div className="-mt-2 text-center">
          <div className="font-mono text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100">
            {clampedVal}
            <span className="text-base font-normal text-zinc-400">{unit}</span>
          </div>
          <div className="text-[11px] text-zinc-500 dark:text-zinc-400">Current Workload Index</div>
        </div>
      </div>
    </div>
  )
}
export const GaugeChart = GaugeStatisticChart
