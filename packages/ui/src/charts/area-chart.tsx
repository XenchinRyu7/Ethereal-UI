import * as React from "react"
import { ArrowUpRight, TrendingUp } from "lucide-react"
import { cn } from "../utils/cn"

export interface ChartDataPoint {
  label: string
  value: number
  secondary?: number
}

const DEFAULT_AREA_SERIES: Record<string, ChartDataPoint[]> = {
  "7d": [
    { label: "Mon", value: 14200, secondary: 11800 },
    { label: "Tue", value: 16800, secondary: 13200 },
    { label: "Wed", value: 15900, secondary: 14100 },
    { label: "Thu", value: 19400, secondary: 15600 },
    { label: "Fri", value: 22100, secondary: 17200 },
    { label: "Sat", value: 24600, secondary: 18900 },
    { label: "Sun", value: 28400, secondary: 21400 },
  ],
  "30d": [
    { label: "Oct 05", value: 64000, secondary: 52000 },
    { label: "Oct 10", value: 72000, secondary: 58000 },
    { label: "Oct 15", value: 69500, secondary: 61000 },
    { label: "Oct 20", value: 84200, secondary: 67500 },
    { label: "Oct 25", value: 96800, secondary: 74200 },
    { label: "Oct 30", value: 112400, secondary: 82900 },
    { label: "Nov 05", value: 128430, secondary: 94100 },
  ],
  "90d": [
    { label: "Aug", value: 195000, secondary: 162000 },
    { label: "Sep", value: 248000, secondary: 198000 },
    { label: "Oct", value: 312000, secondary: 244000 },
    { label: "Nov", value: 384500, secondary: 289000 },
  ],
}

export interface AreaStatisticChartProps {
  title?: string
  subtitle?: string
  value?: string
  change?: string
  data?: ChartDataPoint[]
  className?: string
}

export const AreaStatisticChart: React.FC<AreaStatisticChartProps> = ({
  title = "Net Revenue & MRR Velocity",
  subtitle = "Real-time settled volume vs previous billing cycle",
  value = "$128,430",
  change = "+18.4%",
  data,
  className,
}) => {
  const [range, setRange] = React.useState<"7d" | "30d" | "90d">("30d")
  const [hoverIdx, setHoverIdx] = React.useState<number | null>(null)

  const series = data || DEFAULT_AREA_SERIES[range]
  const maxVal = Math.max(...series.map((d) => Math.max(d.value, d.secondary || 0)), 1)
  const width = 540
  const height = 160
  const padX = 16
  const padY = 18

  const getCoords = (val: number, idx: number) => {
    const x = padX + (idx / Math.max(series.length - 1, 1)) * (width - padX * 2)
    const y = height - padY - (val / maxVal) * (height - padY * 2)
    return { x, y }
  }

  const primaryPoints = series.map((d, i) => getCoords(d.value, i))
  const secondaryPoints = series.map((d, i) =>
    getCoords(d.secondary ?? d.value * 0.75, i)
  )

  const linePath = primaryPoints
    .map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)},${p.y.toFixed(1)}`)
    .join(" ")

  const secondaryPath = secondaryPoints
    .map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)},${p.y.toFixed(1)}`)
    .join(" ")

  const areaPath = `${linePath} L${primaryPoints[primaryPoints.length - 1].x.toFixed(
    1
  )},${height - padY} L${primaryPoints[0].x.toFixed(1)},${height - padY} Z`

  const activePoint = hoverIdx !== null ? series[hoverIdx] : series[series.length - 1]

  return (
    <div
      className={cn(
        "w-full rounded-2xl border border-zinc-200 bg-white p-5 shadow-2xs dark:border-zinc-800 dark:bg-zinc-900",
        className
      )}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-blue-600 dark:text-blue-400" />
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              {title}
            </h3>
          </div>
          <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
            {subtitle}
          </p>
        </div>

        <div className="inline-flex items-center rounded-xl border border-zinc-200 bg-zinc-50 p-0.5 dark:border-zinc-800 dark:bg-zinc-950 self-start">
          {(["7d", "30d", "90d"] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => {
                setRange(r)
                setHoverIdx(null)
              }}
              className={cn(
                "rounded-lg px-2.5 py-1 text-[11px] font-semibold uppercase transition-all cursor-pointer",
                range === r
                  ? "bg-white text-zinc-900 shadow-2xs dark:bg-zinc-800 dark:text-white"
                  : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200"
              )}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      {/* Live KPI Readout */}
      <div className="mt-4 flex flex-wrap items-baseline justify-between gap-4 border-b border-zinc-100 pb-4 dark:border-zinc-800/80">
        <div className="flex items-baseline gap-2.5">
          <span className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-white">
            {hoverIdx !== null
              ? `$${activePoint.value.toLocaleString()}`
              : value}
          </span>
          <span className="inline-flex items-center gap-0.5 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
            <ArrowUpRight className="h-3 w-3" />
            {change}
          </span>
          <span className="text-xs text-zinc-400">
            {hoverIdx !== null ? `on ${activePoint.label}` : "current period"}
          </span>
        </div>

        <div className="flex items-center gap-4 text-[11px] text-zinc-500 dark:text-zinc-400">
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-blue-600" />
            Current (${activePoint.value.toLocaleString()})
          </span>
          {activePoint.secondary !== undefined && (
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-zinc-300 dark:bg-zinc-600" />
              Previous (${activePoint.secondary.toLocaleString()})
            </span>
          )}
        </div>
      </div>

      {/* Interactive SVG Area Canvas */}
      <div className="mt-4">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="h-44 w-full overflow-visible select-none"
          onMouseLeave={() => setHoverIdx(null)}
        >
          <defs>
            <linearGradient id="etherealAreaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.28" />
              <stop offset="100%" stopColor="var(--primary)" stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {[0.2, 0.5, 0.8].map((ratio) => (
            <line
              key={ratio}
              x1={padX}
              x2={width - padX}
              y1={height * ratio}
              y2={height * ratio}
              stroke="currentColor"
              strokeDasharray="3 3"
              className="text-zinc-200 dark:text-zinc-800"
            />
          ))}

          <path
            d={secondaryPath}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeDasharray="4 4"
            className="text-zinc-300 dark:text-zinc-700"
          />

          <path d={areaPath} fill="url(#etherealAreaGrad)" />
          <path
            d={linePath}
            fill="none"
            stroke="var(--primary)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {primaryPoints.map((pt, idx) => {
            const isHovered = hoverIdx === idx
            return (
              <g
                key={series[idx].label}
                className="cursor-pointer"
                onMouseEnter={() => setHoverIdx(idx)}
              >
                {isHovered && (
                  <line
                    x1={pt.x}
                    x2={pt.x}
                    y1={padY}
                    y2={height - padY}
                    stroke="var(--primary)"
                    strokeWidth="1"
                    strokeDasharray="2 2"
                  />
                )}
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={isHovered ? 5 : 3.5}
                  className={cn(
                    "transition-all",
                    isHovered
                      ? "fill-blue-600 stroke-white dark:stroke-zinc-900 stroke-2"
                      : "fill-white dark:fill-zinc-900 stroke-blue-600 stroke-2"
                  )}
                />
                <rect
                  x={pt.x - 24}
                  y={0}
                  width={48}
                  height={height}
                  fill="transparent"
                />
              </g>
            )
          })}
        </svg>

        <div className="mt-2 flex items-center justify-between px-2 text-[11px] font-mono text-zinc-400">
          {series.map((item, idx) => (
            <span
              key={item.label}
              className={cn(
                hoverIdx === idx && "font-semibold text-blue-600 dark:text-blue-400"
              )}
            >
              {item.label}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
