import * as React from "react"
import { cn } from "../utils/cn"

// ==========================================
// 3. RADAR STATISTIC CHART (Spider Web / AI Benchmark)
// ==========================================

export interface RadarSeriesItem {
  name: string
  color: string
  values: number[]
}

const DEFAULT_RADAR_AXES = ["Reasoning", "Coding", "Mathematics", "Multimodal", "Low Latency", "Safety"]
const DEFAULT_RADAR_SERIES: RadarSeriesItem[] = [
  { name: "Gemini 3.1 Pro", color: "#2563eb", values: [95, 92, 88, 96, 90, 94] },
  { name: "Claude 3.5 Sonnet", color: "#f59e0b", values: [94, 95, 86, 89, 85, 96] },
]

export interface RadarStatisticChartProps {
  title?: string
  subtitle?: string
  axes?: string[]
  series?: RadarSeriesItem[]
  className?: string
}

export const RadarStatisticChart: React.FC<RadarStatisticChartProps> = ({
  title = "AI Foundation Model Capability Radar",
  subtitle = "Multi-axis intelligence, speed, and safety benchmark",
  axes = DEFAULT_RADAR_AXES,
  series = DEFAULT_RADAR_SERIES,
  className,
}) => {
  const [hoveredAxis, setHoveredAxis] = React.useState<number | null>(null)

  const size = 320
  const cx = size / 2
  const cy = size / 2
  const radius = 105
  const levels = 5
  const count = axes.length

  const getAxisPoint = (idx: number, dist: number) => {
    const angle = (Math.PI * 2 * idx) / count - Math.PI / 2
    return {
      x: cx + dist * Math.cos(angle),
      y: cy + dist * Math.sin(angle),
    }
  }

  return (
    <div
      className={cn(
        "rounded-2xl border border-zinc-200 bg-white p-5 shadow-xs dark:border-zinc-800 dark:bg-zinc-900 select-none",
        className
      )}
    >
      <div className="border-b border-zinc-100 pb-3 dark:border-zinc-800/80">
        <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
          {title}
        </h3>
        <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
          {subtitle}
        </p>
      </div>

      <div className="relative mt-2 flex flex-col items-center justify-center">
        <svg viewBox={`0 0 ${size} ${size}`} className="w-full max-w-[340px] overflow-visible">
          {/* Concentric Web Polygons */}
          {Array.from({ length: levels }).map((_, lIdx) => {
            const levelRadius = (radius / levels) * (lIdx + 1)
            const polyPoints = Array.from({ length: count })
              .map((_, aIdx) => {
                const pt = getAxisPoint(aIdx, levelRadius)
                return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`
              })
              .join(" ")
            return (
              <polygon
                key={lIdx}
                points={polyPoints}
                fill="none"
                stroke="currentColor"
                strokeDasharray="2 3"
                className="text-zinc-200 dark:text-zinc-800"
              />
            )
          })}

          {/* Radial Spokes */}
          {axes.map((axis, idx) => {
            const end = getAxisPoint(idx, radius)
            const labelPos = getAxisPoint(idx, radius + 22)
            const isHovered = hoveredAxis === idx

            return (
              <g key={idx}>
                <line
                  x1={cx}
                  y1={cy}
                  x2={end.x}
                  y2={end.y}
                  stroke="currentColor"
                  className={cn(
                    "transition-colors",
                    isHovered ? "text-blue-500 stroke-[1.5]" : "text-zinc-200 dark:text-zinc-800"
                  )}
                />
                <text
                  x={labelPos.x}
                  y={labelPos.y}
                  textAnchor="middle"
                  dominantBaseline="central"
                  onMouseEnter={() => setHoveredAxis(idx)}
                  onMouseLeave={() => setHoveredAxis(null)}
                  className={cn(
                    "text-[10px] font-medium transition-colors cursor-pointer select-none",
                    isHovered
                      ? "fill-blue-600 font-bold dark:fill-blue-400"
                      : "fill-zinc-600 dark:fill-zinc-400"
                  )}
                >
                  {axis}
                </text>
              </g>
            )
          })}

          {/* Radar Series Polygons */}
          {series.map((s, sIdx) => {
            const points = s.values.map((v, aIdx) => {
              const pt = getAxisPoint(aIdx, (v / 100) * radius)
              return pt
            })
            const polyStr = points.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ")

            return (
              <g key={sIdx}>
                <polygon
                  points={polyStr}
                  fill={s.color}
                  fillOpacity={0.2}
                  stroke={s.color}
                  strokeWidth={2}
                />
                {points.map((p, pIdx) => (
                  <circle
                    key={pIdx}
                    cx={p.x}
                    cy={p.y}
                    r={3.5}
                    fill={s.color}
                    className="cursor-pointer hover:r-5 transition-all"
                  />
                ))}
              </g>
            )
          })}
        </svg>

        {/* Legend */}
        <div className="mt-2 flex flex-wrap items-center justify-center gap-4 text-xs font-medium">
          {series.map((s, idx) => (
            <div key={idx} className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: s.color }} />
              <span className="text-zinc-700 dark:text-zinc-300">{s.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
export const RadarChart = RadarStatisticChart
