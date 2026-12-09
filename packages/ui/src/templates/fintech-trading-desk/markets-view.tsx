import * as React from "react"
import { Search, Star } from "lucide-react"
import { cn } from "../../utils/cn"
import { INITIAL_MARKETS } from "./data"
import type { MarketConfig } from "./types"

export interface MarketsViewProps {
  livePrices: Record<string, number>
  favorites: string[]
  marketCategory: string
  marketSearch: string
  onCategoryChange: (cat: string) => void
  onSearchChange: (q: string) => void
  onToggleFavorite: (id: string) => void
  onSelectMarket: (market: MarketConfig) => void
}

export const MarketsView: React.FC<MarketsViewProps> = ({
  livePrices,
  favorites,
  marketCategory,
  marketSearch,
  onCategoryChange,
  onSearchChange,
  onToggleFavorite,
  onSelectMarket,
}) => (
  <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-1.5">
        {["All", "Favorites", "Layer 1", "Layer 2"].map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => onCategoryChange(cat)}
            className={cn(
              "rounded-xl px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer",
              marketCategory === cat
                ? "bg-primary text-primary-foreground"
                : "border border-border bg-card text-muted-foreground hover:text-foreground"
            )}
          >
            {cat}
          </button>
        ))}
      </div>
      <div className="relative w-full sm:w-64">
        <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
        <input
          type="text"
          value={marketSearch}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search pairs (BTC, ETH, ARB)..."
          className="h-9 w-full rounded-xl border border-border bg-card pl-8 pr-3 text-xs focus:border-ring focus:outline-none"
        />
      </div>
    </div>

    <div className="overflow-x-auto rounded-2xl border border-border bg-card">
      <table className="w-full text-left text-xs">
        <thead className="border-b border-border bg-muted/40 text-[10px] uppercase text-muted-foreground">
          <tr>
            <th className="px-4 py-3 font-medium">Pair</th>
            <th className="px-3 py-3 font-medium">Mark Price</th>
            <th className="px-3 py-3 font-medium">24h Change</th>
            <th className="px-3 py-3 font-medium">24h Volume</th>
            <th className="px-3 py-3 font-medium">Open Interest</th>
            <th className="px-3 py-3 font-medium">Funding</th>
            <th className="px-4 py-3 text-right font-medium">Action</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border font-mono">
          {INITIAL_MARKETS.filter((m) => {
            const matchCat =
              marketCategory === "All" ||
              (marketCategory === "Favorites" && favorites.includes(m.id)) ||
              m.category === marketCategory
            const matchQ = m.id.toLowerCase().includes(marketSearch.trim().toLowerCase())
            return matchCat && matchQ
          }).map((m) => {
            const isFav = favorites.includes(m.id)
            const price = livePrices[m.id] ?? m.markPrice
            return (
              <tr key={m.id} className="hover:bg-accent/40">
                <td className="px-4 py-3 font-sans">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      aria-label={`Favorite ${m.id}`}
                      onClick={() => onToggleFavorite(m.id)}
                      className="cursor-pointer"
                    >
                      <Star
                        className={cn(
                          "h-3.5 w-3.5",
                          isFav ? "fill-amber-400 text-amber-400" : "text-muted-foreground"
                        )}
                      />
                    </button>
                    <span className="font-semibold text-foreground">{m.id}</span>
                    <span className="rounded bg-muted px-1.5 py-0.5 text-[10px] text-muted-foreground">
                      {m.category}
                    </span>
                  </div>
                </td>
                <td className="px-3 py-3 font-semibold">${price.toLocaleString()}</td>
                <td
                  className={cn(
                    "px-3 py-3 font-semibold",
                    m.changePct >= 0
                      ? "text-emerald-600 dark:text-emerald-400"
                      : "text-rose-600 dark:text-rose-400"
                  )}
                >
                  {m.changePct >= 0 ? "+" : ""}
                  {m.changePct}%
                </td>
                <td className="px-3 py-3">{m.volume24h}</td>
                <td className="px-3 py-3">{m.openInterest}</td>
                <td className="px-3 py-3 text-emerald-600 dark:text-emerald-400">
                  {m.fundingRate}
                </td>
                <td className="px-4 py-3 text-right font-sans">
                  <button
                    type="button"
                    onClick={() => onSelectMarket(m)}
                    className="rounded-lg bg-primary px-3 py-1 text-[11px] font-medium text-primary-foreground hover:opacity-90 cursor-pointer"
                  >
                    Trade &rarr;
                  </button>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  </div>
)
