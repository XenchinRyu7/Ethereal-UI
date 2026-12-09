import * as React from "react"
import { Grid } from "lucide-react"
import { cn } from "../utils/cn"

const HEATMAP_DATA = [
  1, 2, 3, 2, 1, 0, 2, 3, 4, 3, 2, 1, 3, 4, 2, 3,
  2, 3, 4, 3, 2, 1, 3, 4, 2, 1, 3, 2, 4, 3, 1, 2,
  0, 1, 2, 4, 3, 2, 1, 3, 4, 4, 3, 2, 3, 4, 3, 4,
  2, 3, 1, 2, 3, 4, 2, 1, 3, 2, 4, 3, 2, 1, 4, 3,
]

export const HeatmapStatisticChart: React.FC<{
  title?: string
  subtitle?: string
  className?: string
}> = ({
  title = "Deployment & Commit Frequency Heatmap",
  subtitle = "64-day production release intensity across workspace repositories",
  className,
}) => {
  const [hoveredCell, setHoveredCell] = React.useState<number | null>(null)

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
            <Grid className="h-4 w-4 text-blue-600 dark:text-blue-400" />
            {title}
          </h3>
          <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
            {subtitle}
          </p>
        </div>

        <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
          {hoveredCell !== null
            ? `Day ${hoveredCell + 1}: ${HEATMAP_DATA[hoveredCell] * 6} events`
            : "1,428 total events"}
        </span>
      </div>

      <div className="mt-5 grid grid-cols-8 sm:grid-cols-16 gap-1 sm:gap-1.5">
        {HEATMAP_DATA.map((lvl, idx) => (
          <button
            key={idx}
            type="button"
            onMouseEnter={() => setHoveredCell(idx)}
            onMouseLeave={() => setHoveredCell(null)}
            aria-label={`Day ${idx + 1}`}
            className={cn(
              "h-5 w-full rounded-[4px] transition-transform hover:scale-115 cursor-pointer",
              lvl === 0 && "bg-zinc-100 dark:bg-zinc-800",
              lvl === 1 && "bg-blue-200 dark:bg-blue-950",
              lvl === 2 && "bg-blue-400 dark:bg-blue-800",
              lvl === 3 && "bg-blue-500 dark:bg-blue-600",
              lvl === 4 && "bg-blue-600 dark:bg-blue-400"
            )}
          />
        ))}
      </div>

      <div className="mt-4 flex items-center justify-between text-[11px] text-zinc-400">
        <span>64 days ago</span>
        <div className="flex items-center gap-1">
          <span>Less</span>
          <span className="h-2.5 w-2.5 rounded-[2px] bg-zinc-100 dark:bg-zinc-800" />
          <span className="h-2.5 w-2.5 rounded-[2px] bg-blue-200 dark:bg-blue-950" />
          <span className="h-2.5 w-2.5 rounded-[2px] bg-blue-400 dark:bg-blue-800" />
          <span className="h-2.5 w-2.5 rounded-[2px] bg-blue-600 dark:bg-blue-400" />
          <span>More</span>
        </div>
      </div>
    </div>
  )
}
