import * as React from "react"
import { LineChart as LineChartIcon } from "lucide-react"
import { cn } from "../utils/cn"

export interface LineStatisticChartProps {
  title?: string
  subtitle?: string
  className?: string
}

const DEFAULT_LINE_TELEMETRY = [
  { time: "00:00", p95: 22, p50: 11 },
  { time: "04:00", p95: 19, p50: 10 },
  { time: "08:00", p95: 28, p50: 14 },
  { time: "12:00", p95: 34, p50: 16 },
  { time: "16:00", p95: 25, p50: 12 },
  { time: "20:00", p95: 21, p50: 11 },
  { time: "24:00", p95: 18, p50: 9 },
]

export const LineStatisticChart: React.FC<LineStatisticChartProps> = ({
  title = "Edge API Response Latency (ms)",
  subtitle = "P95 vs P50 global edge worker response time over 24 hours",
  className,
}) => {
  const [hoverIdx, setHoverIdx] = React.useState<number | null>(null)
  const width = 520
  const height = 150
  const padX = 18
  const padY = 18
  const maxVal = 45

  const toPoint = (val: number, i: number) => ({
    x: padX + (i / (DEFAULT_LINE_TELEMETRY.length - 1)) * (width - padX * 2),
    y: height - padY - (val / maxVal) * (height - padY * 2),
  })

  const p95Pts = DEFAULT_LINE_TELEMETRY.map((d, i) => toPoint(d.p95, i))
  const p50Pts = DEFAULT_LINE_TELEMETRY.map((d, i) => toPoint(d.p50, i))

  const p95Path = p95Pts
    .map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)},${p.y.toFixed(1)}`)
    .join(" ")
  const p50Path = p50Pts
    .map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)},${p.y.toFixed(1)}`)
    .join(" ")

  const current =
    hoverIdx !== null
      ? DEFAULT_LINE_TELEMETRY[hoverIdx]
      : DEFAULT_LINE_TELEMETRY[DEFAULT_LINE_TELEMETRY.length - 1]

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
            <LineChartIcon className="h-4 w-4 text-blue-600 dark:text-blue-400" />
            {title}
          </h3>
          <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
            {subtitle}
          </p>
        </div>

        <div className="flex items-center gap-4 text-xs">
          <span className="flex items-center gap-1.5 font-mono text-zinc-700 dark:text-zinc-200">
            <span className="h-2 w-2 rounded-full bg-blue-600" />
            P95: <strong>{current.p95}ms</strong>
          </span>
          <span className="flex items-center gap-1.5 font-mono text-zinc-700 dark:text-zinc-200">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            P50: <strong>{current.p50}ms</strong>
          </span>
        </div>
      </div>

      <div className="mt-4">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="h-40 w-full overflow-visible select-none"
          onMouseLeave={() => setHoverIdx(null)}
        >
          {[0.25, 0.5, 0.75].map((r) => (
            <line
              key={r}
              x1={padX}
              x2={width - padX}
              y1={height * r}
              y2={height * r}
              stroke="currentColor"
              strokeDasharray="3 3"
              className="text-zinc-200 dark:text-zinc-800"
            />
          ))}

          <path
            d={p95Path}
            fill="none"
            stroke="var(--primary)"
            strokeWidth="2.25"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d={p50Path}
            fill="none"
            stroke="var(--chart-2, #10b981)"
            strokeWidth="2.25"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {p95Pts.map((pt, i) => (
            <g
              key={DEFAULT_LINE_TELEMETRY[i].time}
              className="cursor-pointer"
              onMouseEnter={() => setHoverIdx(i)}
            >
              <circle
                cx={pt.x}
                cy={pt.y}
                r={hoverIdx === i ? 5 : 3}
                className="fill-blue-600 stroke-white dark:stroke-zinc-900 stroke-2"
              />
              <circle
                cx={p50Pts[i].x}
                cy={p50Pts[i].y}
                r={hoverIdx === i ? 5 : 3}
                className="fill-emerald-500 stroke-white dark:stroke-zinc-900 stroke-2"
              />
              <rect
                x={pt.x - 24}
                y={0}
                width={48}
                height={height}
                fill="transparent"
              />
            </g>
          ))}
        </svg>

        <div className="mt-2 flex justify-between px-2 font-mono text-[11px] text-zinc-400">
          {DEFAULT_LINE_TELEMETRY.map((d, i) => (
            <span
              key={d.time}
              className={cn(
                hoverIdx === i && "font-semibold text-blue-600 dark:text-blue-400"
              )}
            >
              {d.time}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
