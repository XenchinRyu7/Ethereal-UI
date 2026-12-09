import * as React from "react"
import { Layers } from "lucide-react"
import { cn } from "../utils/cn"

// ==========================================
// 2. DEPTH STATISTIC CHART (Order Book Liquidity)
// ==========================================

export interface DepthOrderPoint {
  price: number
  volume: number
  totalVolume: number
}

const DEFAULT_BIDS: DepthOrderPoint[] = [
  { price: 97800, volume: 4.2, totalVolume: 4.2 },
  { price: 97750, volume: 8.5, totalVolume: 12.7 },
  { price: 97700, volume: 15.3, totalVolume: 28.0 },
  { price: 97650, volume: 22.1, totalVolume: 50.1 },
  { price: 97600, volume: 34.0, totalVolume: 84.1 },
  { price: 97550, volume: 48.2, totalVolume: 132.3 },
  { price: 97500, volume: 65.4, totalVolume: 197.7 },
]

const DEFAULT_ASKS: DepthOrderPoint[] = [
  { price: 97820, volume: 5.1, totalVolume: 5.1 },
  { price: 97870, volume: 9.8, totalVolume: 14.9 },
  { price: 97920, volume: 16.4, totalVolume: 31.3 },
  { price: 97970, volume: 24.5, totalVolume: 55.8 },
  { price: 98020, volume: 38.0, totalVolume: 93.8 },
  { price: 98070, volume: 52.1, totalVolume: 145.9 },
  { price: 98120, volume: 72.3, totalVolume: 218.2 },
]

export interface DepthStatisticChartProps {
  title?: string
  subtitle?: string
  midPrice?: string
  spread?: string
  bids?: DepthOrderPoint[]
  asks?: DepthOrderPoint[]
  className?: string
}

export const DepthStatisticChart: React.FC<DepthStatisticChartProps> = ({
  title = "Market Order Book Depth",
  subtitle = "Cumulative Bids (Buy) vs Asks (Sell) Liquidity",
  midPrice = "$97,810.00",
  spread = "$20.00 (0.02%)",
  bids = DEFAULT_BIDS,
  asks = DEFAULT_ASKS,
  className,
}) => {
  const [hoverDepth, setHoverDepth] = React.useState<{ side: "bid" | "ask"; price: number; total: number } | null>(null)

  const width = 540
  const height = 180
  const padX = 20
  const padY = 20
  const midX = width / 2

  const maxTotal = Math.max(
    bids[bids.length - 1].totalVolume,
    asks[asks.length - 1].totalVolume
  )

  // Bids curve: from left to mid
  const bidPoints = bids.map((b, idx) => {
    const x = midX - ((idx + 1) / bids.length) * (midX - padX)
    const y = height - padY - (b.totalVolume / maxTotal) * (height - padY * 2)
    return { x, y, ...b }
  })

  // Asks curve: from mid to right
  const askPoints = asks.map((a, idx) => {
    const x = midX + ((idx + 1) / asks.length) * (midX - padX)
    const y = height - padY - (a.totalVolume / maxTotal) * (height - padY * 2)
    return { x, y, ...a }
  })

  const bidPath = `M ${midX} ${height - padY} ` +
    [...bidPoints].reverse().map((p) => `L ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ") +
    ` L ${padX} ${height - padY} Z`

  const askPath = `M ${midX} ${height - padY} ` +
    askPoints.map((p) => `L ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ") +
    ` L ${width - padX} ${height - padY} Z`

  return (
    <div
      className={cn(
        "rounded-2xl border border-zinc-200 bg-white p-5 shadow-xs dark:border-zinc-800 dark:bg-zinc-900 select-none",
        className
      )}
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-zinc-100 pb-4 dark:border-zinc-800/80">
        <div>
          <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
            <Layers className="h-4 w-4 text-emerald-500" />
            {title}
          </h3>
          <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
            {subtitle}
          </p>
        </div>

        <div className="flex items-center gap-4 text-right">
          <div>
            <div className="text-[10px] uppercase font-semibold text-zinc-400">Mid Price</div>
            <div className="font-mono text-sm font-bold text-zinc-900 dark:text-zinc-100">{midPrice}</div>
          </div>
          <div>
            <div className="text-[10px] uppercase font-semibold text-zinc-400">Spread</div>
            <div className="font-mono text-xs font-semibold text-blue-600 dark:text-blue-400">{spread}</div>
          </div>
        </div>
      </div>

      {/* Hover info banner */}
      <div className="mt-3 flex items-center justify-between text-xs font-mono text-zinc-500">
        <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
          ◀ Bids (Buy Support)
        </span>
        <span>
          {hoverDepth
            ? `${hoverDepth.side.toUpperCase()}: $${hoverDepth.price.toLocaleString()} • Vol: ${hoverDepth.total.toFixed(1)} BTC`
            : "Hover depth chart to inspect cumulative liquidity"}
        </span>
        <span className="text-rose-600 dark:text-rose-400 font-semibold">
          Asks (Sell Wall) ▶
        </span>
      </div>

      <div className="relative mt-2">
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full overflow-visible">
          <defs>
            <linearGradient id="bidDepthGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#10b981" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#10b981" stopOpacity="0.02" />
            </linearGradient>
            <linearGradient id="askDepthGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f43f5e" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#f43f5e" stopOpacity="0.02" />
            </linearGradient>
          </defs>

          {/* Dotted Center line */}
          <line
            x1={midX}
            y1={padY}
            x2={midX}
            y2={height - padY}
            stroke="currentColor"
            strokeDasharray="3 3"
            className="text-zinc-400 dark:text-zinc-600"
          />

          {/* Bids fill & stroke */}
          <path d={bidPath} fill="url(#bidDepthGrad)" />
          <path
            d={[...bidPoints].reverse().map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ")}
            fill="none"
            stroke="#10b981"
            strokeWidth={2}
          />

          {/* Asks fill & stroke */}
          <path d={askPath} fill="url(#askDepthGrad)" />
          <path
            d={askPoints.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ")}
            fill="none"
            stroke="#f43f5e"
            strokeWidth={2}
          />

          {/* Bid point triggers */}
          {bidPoints.map((p, i) => (
            <circle
              key={`b-${i}`}
              cx={p.x}
              cy={p.y}
              r={4}
              className="fill-emerald-500 hover:r-6 transition-all cursor-pointer"
              onMouseEnter={() => setHoverDepth({ side: "bid", price: p.price, total: p.totalVolume })}
              onMouseLeave={() => setHoverDepth(null)}
            />
          ))}

          {/* Ask point triggers */}
          {askPoints.map((p, i) => (
            <circle
              key={`a-${i}`}
              cx={p.x}
              cy={p.y}
              r={4}
              className="fill-rose-500 hover:r-6 transition-all cursor-pointer"
              onMouseEnter={() => setHoverDepth({ side: "ask", price: p.price, total: p.totalVolume })}
              onMouseLeave={() => setHoverDepth(null)}
            />
          ))}
        </svg>
      </div>
    </div>
  )
}
export const DepthChart = DepthStatisticChart
