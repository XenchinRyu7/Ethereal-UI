import * as React from "react"
import {
  BookOpen,
  CandlestickChart as CandlestickIcon,
  Layers,
  TrendingUp,
} from "lucide-react"
import {
  CandlestickChart,
  DEFAULT_TIMEFRAME_CANDLESTICKS,
} from "../../charts/candlestick-chart"
import { DepthChart } from "../../charts/depth-chart"
import { cn } from "../../utils/cn"
import { LEVERAGE_STEPS } from "./data"
import type { MarketConfig, OpenOrder, OpenPosition, TradeFill } from "./types"

export interface TradeTerminalViewProps {
  market: MarketConfig
  currentMarkPrice: number
  livePrices: Record<string, number>
  chartTab: "price" | "depth"
  bookTab: "book" | "trades"
  blotterTab: "positions" | "orders" | "history"
  marginMode: "Isolated" | "Cross"
  side: "LONG" | "SHORT"
  orderType: "Market" | "Limit"
  leverage: number
  maxLeverageCap: number
  limitPrice: string
  orderAmountUsdt: string
  enableTpSl: boolean
  tpPrice: string
  slPrice: string
  availableUsdt: number
  positions: OpenPosition[]
  openOrders: OpenOrder[]
  tradeHistory: TradeFill[]
  calcPositionPnl: (pos: OpenPosition) => number
  onChartTabChange: (tab: "price" | "depth") => void
  onBookTabChange: (tab: "book" | "trades") => void
  onBlotterTabChange: (tab: "positions" | "orders" | "history") => void
  onMarginModeChange: (mode: "Isolated" | "Cross") => void
  onSideChange: (side: "LONG" | "SHORT") => void
  onOrderTypeChange: (type: "Market" | "Limit") => void
  onLeverageChange: (lev: number) => void
  onLimitPriceChange: (price: string) => void
  onOrderAmountChange: (amount: string) => void
  onToggleTpSl: (checked: boolean) => void
  onTpPriceChange: (val: string) => void
  onSlPriceChange: (val: string) => void
  onApplyQuickPct: (pct: number) => void
  onPlaceOrder: (e: React.FormEvent) => void
  onClosePosition: (pos: OpenPosition) => void
  onCancelOrder: (ord: OpenOrder) => void
  onCancelAllOrders: () => void
}

export const TradeTerminalView: React.FC<TradeTerminalViewProps> = ({
  market,
  currentMarkPrice,
  livePrices,
  chartTab,
  bookTab,
  blotterTab,
  marginMode,
  side,
  orderType,
  leverage,
  maxLeverageCap,
  limitPrice,
  orderAmountUsdt,
  enableTpSl,
  tpPrice,
  slPrice,
  availableUsdt,
  positions,
  openOrders,
  tradeHistory,
  calcPositionPnl,
  onChartTabChange,
  onBookTabChange,
  onBlotterTabChange,
  onMarginModeChange,
  onSideChange,
  onOrderTypeChange,
  onLeverageChange,
  onLimitPriceChange,
  onOrderAmountChange,
  onToggleTpSl,
  onTpPriceChange,
  onSlPriceChange,
  onApplyQuickPct,
  onPlaceOrder,
  onClosePosition,
  onCancelOrder,
  onCancelAllOrders,
}) => {
  const parsedAmount = Math.max(0, Number(orderAmountUsdt) || 0)
  const parsedPrice =
    orderType === "Limit"
      ? Math.max(0.001, Number(limitPrice) || currentMarkPrice)
      : currentMarkPrice
  const requiredMargin = parsedAmount / leverage
  const estFee = parsedAmount * 0.0004
  const estQty = parsedPrice > 0 ? parsedAmount / parsedPrice : 0
  const estLiqPrice =
    side === "LONG"
      ? parsedPrice * (1 - 0.9 / leverage)
      : parsedPrice * (1 + 0.9 / leverage)

  return (
    <div className="grid flex-1 grid-cols-1 divide-y divide-border xl:grid-cols-12 xl:divide-x xl:divide-y-0">
      {/* Left/Center: Chart + Blotter */}
      <div className="flex min-w-0 flex-col divide-y divide-border xl:col-span-8">
        <div className="p-3 sm:p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center rounded-lg border border-border bg-muted/40 p-0.5 text-xs">
              <button
                type="button"
                onClick={() => onChartTabChange("price")}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-medium cursor-pointer",
                  chartTab === "price"
                    ? "bg-background text-foreground shadow-2xs"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <CandlestickIcon className="h-3.5 w-3.5" />
                Price Chart
              </button>
              <button
                type="button"
                onClick={() => onChartTabChange("depth")}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-medium cursor-pointer",
                  chartTab === "depth"
                    ? "bg-background text-foreground shadow-2xs"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <Layers className="h-3.5 w-3.5" />
                Market Depth
              </button>
            </div>
            <span className="text-[11px] font-mono text-muted-foreground">
              {marginMode} · Max {maxLeverageCap}x Cap
            </span>
          </div>

          {chartTab === "price" ? (
            <CandlestickChart
              title={market.title}
              timeframeData={DEFAULT_TIMEFRAME_CANDLESTICKS}
            />
          ) : (
            <DepthChart />
          )}
        </div>

        {/* Blotter */}
        <div className="flex flex-1 flex-col bg-card/40">
          <div className="flex items-center justify-between border-b border-border px-3 pt-1.5 text-xs">
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => onBlotterTabChange("positions")}
                className={cn(
                  "border-b-2 px-3 py-2 font-medium cursor-pointer",
                  blotterTab === "positions"
                    ? "border-primary text-foreground"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                )}
              >
                Open Positions ({positions.length})
              </button>
              <button
                type="button"
                onClick={() => onBlotterTabChange("orders")}
                className={cn(
                  "border-b-2 px-3 py-2 font-medium cursor-pointer",
                  blotterTab === "orders"
                    ? "border-primary text-foreground"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                )}
              >
                Open Orders ({openOrders.length})
              </button>
              <button
                type="button"
                onClick={() => onBlotterTabChange("history")}
                className={cn(
                  "border-b-2 px-3 py-2 font-medium cursor-pointer",
                  blotterTab === "history"
                    ? "border-primary text-foreground"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                )}
              >
                Trade History ({tradeHistory.length})
              </button>
            </div>

            {blotterTab === "orders" && openOrders.length > 0 && (
              <button
                type="button"
                onClick={onCancelAllOrders}
                className="text-[11px] font-medium text-rose-600 hover:underline dark:text-rose-400 cursor-pointer"
              >
                Cancel All
              </button>
            )}
          </div>

          <div className="max-h-[240px] overflow-auto">
            {blotterTab === "positions" && (
              <table className="w-full text-left text-xs">
                <thead className="sticky top-0 border-b border-border bg-card text-[10px] uppercase text-muted-foreground">
                  <tr>
                    <th className="px-4 py-2 font-medium">Contract</th>
                    <th className="px-3 py-2 font-medium">Size</th>
                    <th className="px-3 py-2 font-medium">Entry / Mark</th>
                    <th className="px-3 py-2 font-medium">TP / SL</th>
                    <th className="px-3 py-2 font-medium">Unrealized PnL</th>
                    <th className="px-4 py-2 text-right font-medium">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border font-mono">
                  {positions.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="px-4 py-6 text-center font-sans text-muted-foreground">
                        No open positions. Submit a Market order to open one.
                      </td>
                    </tr>
                  ) : (
                    positions.map((pos) => {
                      const pnl = calcPositionPnl(pos)
                      const mark = livePrices[pos.symbol] ?? pos.entryPrice
                      const roe = (pnl / (pos.sizeUsdt / pos.leverage)) * 100
                      return (
                        <tr key={pos.id} className="hover:bg-accent/40">
                          <td className="px-4 py-2.5 font-sans">
                            <div className="flex items-center gap-1.5">
                              <span
                                className={cn(
                                  "rounded px-1.5 py-0.5 text-[10px] font-bold",
                                  pos.side === "LONG"
                                    ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                                    : "bg-rose-500/15 text-rose-600 dark:text-rose-400"
                                )}
                              >
                                {pos.side} {pos.leverage}x
                              </span>
                              <span className="font-semibold">{pos.symbol}</span>
                            </div>
                          </td>
                          <td className="px-3 py-2.5">${pos.sizeUsdt.toLocaleString()}</td>
                          <td className="px-3 py-2.5">
                            ${pos.entryPrice.toLocaleString()} / ${mark.toLocaleString()}
                          </td>
                          <td className="px-3 py-2.5 text-[11px] text-muted-foreground">
                            {pos.tp ? `$${pos.tp}` : "--"} / {pos.sl ? `$${pos.sl}` : "--"}
                          </td>
                          <td
                            className={cn(
                              "px-3 py-2.5 font-semibold",
                              pnl >= 0
                                ? "text-emerald-600 dark:text-emerald-400"
                                : "text-rose-600 dark:text-rose-400"
                            )}
                          >
                            {pnl >= 0 ? "+" : ""}${pnl.toFixed(2)}{" "}
                            <span className="text-[10px] opacity-80">
                              ({roe >= 0 ? "+" : ""}
                              {roe.toFixed(1)}%)
                            </span>
                          </td>
                          <td className="px-4 py-2.5 text-right font-sans">
                            <button
                              type="button"
                              onClick={() => onClosePosition(pos)}
                              className="rounded-lg border border-border bg-background px-2.5 py-1 text-[11px] font-medium hover:bg-accent cursor-pointer"
                            >
                              Close
                            </button>
                          </td>
                        </tr>
                      )
                    })
                  )}
                </tbody>
              </table>
            )}

            {blotterTab === "orders" && (
              <table className="w-full text-left text-xs">
                <thead className="sticky top-0 border-b border-border bg-card text-[10px] uppercase text-muted-foreground">
                  <tr>
                    <th className="px-4 py-2 font-medium">Contract</th>
                    <th className="px-3 py-2 font-medium">Limit Price</th>
                    <th className="px-3 py-2 font-medium">Size</th>
                    <th className="px-3 py-2 font-medium">Time</th>
                    <th className="px-4 py-2 text-right font-medium">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border font-mono">
                  {openOrders.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="px-4 py-6 text-center font-sans text-muted-foreground">
                        No open limit orders.
                      </td>
                    </tr>
                  ) : (
                    openOrders.map((ord) => (
                      <tr key={ord.id} className="hover:bg-accent/40">
                        <td className="px-4 py-2.5 font-sans">
                          <span
                            className={cn(
                              "mr-1.5 rounded px-1.5 py-0.5 text-[10px] font-bold",
                              ord.side === "LONG"
                                ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                                : "bg-rose-500/15 text-rose-600 dark:text-rose-400"
                            )}
                          >
                            {ord.side} {ord.leverage}x
                          </span>
                          <span className="font-semibold">{ord.symbol}</span>
                        </td>
                        <td className="px-3 py-2.5">${ord.price.toLocaleString()}</td>
                        <td className="px-3 py-2.5">${ord.sizeUsdt.toLocaleString()}</td>
                        <td className="px-3 py-2.5 text-muted-foreground">{ord.createdAt}</td>
                        <td className="px-4 py-2.5 text-right font-sans">
                          <button
                            type="button"
                            onClick={() => onCancelOrder(ord)}
                            className="rounded-lg border border-border bg-background px-2.5 py-1 text-[11px] font-medium text-rose-600 hover:bg-rose-500/10 dark:text-rose-400 cursor-pointer"
                          >
                            Cancel
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            )}

            {blotterTab === "history" && (
              <table className="w-full text-left text-xs">
                <thead className="sticky top-0 border-b border-border bg-card text-[10px] uppercase text-muted-foreground">
                  <tr>
                    <th className="px-4 py-2 font-medium">Contract</th>
                    <th className="px-3 py-2 font-medium">Fill Price</th>
                    <th className="px-3 py-2 font-medium">Notional</th>
                    <th className="px-3 py-2 font-medium">Note</th>
                    <th className="px-4 py-2 text-right font-medium">Time</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border font-mono">
                  {tradeHistory.map((fill) => (
                    <tr key={fill.id} className="hover:bg-accent/40">
                      <td className="px-4 py-2.5 font-sans">
                        <span
                          className={cn(
                            "mr-1.5 rounded px-1.5 py-0.5 text-[10px] font-bold",
                            fill.side === "LONG"
                              ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                              : "bg-rose-500/15 text-rose-600 dark:text-rose-400"
                          )}
                        >
                          {fill.side}
                        </span>
                        <span className="font-semibold">{fill.symbol}</span>
                      </td>
                      <td className="px-3 py-2.5">${fill.price.toLocaleString()}</td>
                      <td className="px-3 py-2.5">${fill.sizeUsdt.toLocaleString()}</td>
                      <td className="px-3 py-2.5 font-sans text-muted-foreground">{fill.note}</td>
                      <td className="px-4 py-2.5 text-right text-muted-foreground">{fill.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>

      {/* Right Column: Order Book + Order Ticket */}
      <div className="flex flex-col divide-y divide-border bg-card xl:col-span-4">
        <div className="p-3.5 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <div className="inline-flex rounded-lg border border-border bg-background p-0.5 text-[11px]">
              <button
                type="button"
                onClick={() => onBookTabChange("book")}
                className={cn(
                  "inline-flex items-center gap-1 rounded-md px-2 py-0.5 font-medium cursor-pointer",
                  bookTab === "book" ? "bg-accent text-foreground" : "text-muted-foreground"
                )}
              >
                <BookOpen className="h-3 w-3" />
                Order Book
              </button>
              <button
                type="button"
                onClick={() => onBookTabChange("trades")}
                className={cn(
                  "inline-flex items-center gap-1 rounded-md px-2 py-0.5 font-medium cursor-pointer",
                  bookTab === "trades" ? "bg-accent text-foreground" : "text-muted-foreground"
                )}
              >
                <TrendingUp className="h-3 w-3" />
                Tape
              </button>
            </div>
            <span className="text-[10px] text-muted-foreground">Click price &rarr; Limit</span>
          </div>

          {bookTab === "book" ? (
            <>
              <div className="grid grid-cols-2 px-1 text-[10px] font-medium uppercase text-muted-foreground">
                <span>Price (USDT)</span>
                <span className="text-right">Size ({market.base})</span>
              </div>
              <div className="space-y-0.5 font-mono text-[11px]">
                {market.asks.map((ask) => (
                  <button
                    key={ask.price}
                    type="button"
                    onClick={() => {
                      onOrderTypeChange("Limit")
                      onLimitPriceChange(String(ask.price))
                    }}
                    className="relative flex w-full items-center justify-between overflow-hidden rounded px-1.5 py-0.5 hover:bg-accent/60 cursor-pointer"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 right-0 bg-rose-500/12"
                      style={{ width: `${ask.pct}%` }}
                    />
                    <span className="relative text-rose-600 dark:text-rose-400">
                      {ask.price.toLocaleString()}
                    </span>
                    <span className="relative text-foreground">{ask.size}</span>
                  </button>
                ))}
              </div>
              <div className="flex items-center justify-between rounded-lg bg-muted/60 px-2 py-1 font-mono text-xs">
                <span className="font-bold">${currentMarkPrice.toLocaleString()}</span>
                <span className="text-[10px] text-muted-foreground">Spread 0.01%</span>
              </div>
              <div className="space-y-0.5 font-mono text-[11px]">
                {market.bids.map((bid) => (
                  <button
                    key={bid.price}
                    type="button"
                    onClick={() => {
                      onOrderTypeChange("Limit")
                      onLimitPriceChange(String(bid.price))
                    }}
                    className="relative flex w-full items-center justify-between overflow-hidden rounded px-1.5 py-0.5 hover:bg-accent/60 cursor-pointer"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 right-0 bg-emerald-500/12"
                      style={{ width: `${bid.pct}%` }}
                    />
                    <span className="relative text-emerald-600 dark:text-emerald-400">
                      {bid.price.toLocaleString()}
                    </span>
                    <span className="relative text-foreground">{bid.size}</span>
                  </button>
                ))}
              </div>
            </>
          ) : (
            <div className="space-y-1 font-mono text-[11px] max-h-[210px] overflow-auto">
              {market.bids.concat(market.asks).map((row, idx) => (
                <div key={idx} className="flex items-center justify-between px-1.5 py-0.5">
                  <span
                    className={
                      idx % 2 === 0
                        ? "text-emerald-600 dark:text-emerald-400"
                        : "text-rose-600 dark:text-rose-400"
                    }
                  >
                    ${row.price.toLocaleString()}
                  </span>
                  <span>
                    {row.size} {market.base}
                  </span>
                  <span className="text-muted-foreground">
                    10:1{idx}:0{idx}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Order Ticket */}
        <form onSubmit={onPlaceOrder} className="flex flex-1 flex-col justify-between gap-3 p-3.5">
          <div className="space-y-3">
            <div className="flex items-center justify-between text-[11px]">
              <div className="inline-flex rounded-lg border border-border bg-background p-0.5">
                {(["Isolated", "Cross"] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => onMarginModeChange(mode)}
                    className={cn(
                      "rounded-md px-2 py-0.5 font-medium cursor-pointer",
                      marginMode === mode ? "bg-accent text-foreground" : "text-muted-foreground"
                    )}
                  >
                    {mode}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-1">
                {LEVERAGE_STEPS.filter((l) => l <= maxLeverageCap).map((lev) => (
                  <button
                    key={lev}
                    type="button"
                    onClick={() => onLeverageChange(lev)}
                    className={cn(
                      "rounded-md border px-1.5 py-0.5 font-mono text-[10px] font-semibold cursor-pointer",
                      leverage === lev
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-border bg-background text-muted-foreground"
                    )}
                  >
                    {lev}x
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-1.5 rounded-xl bg-muted/60 p-1">
              <button
                type="button"
                onClick={() => onSideChange("LONG")}
                className={cn(
                  "rounded-lg py-1.5 text-xs font-semibold transition-colors cursor-pointer",
                  side === "LONG"
                    ? "bg-emerald-600 text-white shadow-2xs"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                Buy / Long
              </button>
              <button
                type="button"
                onClick={() => onSideChange("SHORT")}
                className={cn(
                  "rounded-lg py-1.5 text-xs font-semibold transition-colors cursor-pointer",
                  side === "SHORT"
                    ? "bg-rose-600 text-white shadow-2xs"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                Sell / Short
              </button>
            </div>

            <div className="inline-flex rounded-lg border border-border bg-background p-0.5 text-[11px]">
              {(["Market", "Limit"] as const).map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => onOrderTypeChange(type)}
                  className={cn(
                    "rounded-md px-3 py-1 font-medium cursor-pointer",
                    orderType === type ? "bg-accent text-foreground" : "text-muted-foreground"
                  )}
                >
                  {type}
                </button>
              ))}
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-medium text-muted-foreground">
                {orderType === "Limit" ? "Limit Price (USDT)" : "Execution Price"}
              </label>
              <input
                type="number"
                step="any"
                disabled={orderType === "Market"}
                value={orderType === "Market" ? currentMarkPrice : limitPrice}
                onChange={(e) => onLimitPriceChange(e.target.value)}
                className="h-9 w-full rounded-lg border border-zinc-800/80 bg-background px-3 font-mono text-xs text-foreground focus:border-zinc-950 focus:outline-none disabled:opacity-60 dark:border-zinc-700 dark:focus:border-zinc-400"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-[11px]">
                <label htmlFor="order-notional-input" className="font-medium text-muted-foreground">
                  Order Size (USDT)
                </label>
                <span className="font-mono text-muted-foreground">
                  ≈ {estQty.toFixed(4)} {market.base}
                </span>
              </div>
              <input
                id="order-notional-input"
                type="number"
                min={10}
                step="any"
                value={orderAmountUsdt}
                onChange={(e) => onOrderAmountChange(e.target.value)}
                className="h-9 w-full rounded-lg border border-zinc-800/80 bg-background px-3 font-mono text-xs text-foreground focus:border-zinc-950 focus:outline-none dark:border-zinc-700 dark:focus:border-zinc-400"
              />
              <div className="grid grid-cols-4 gap-1.5">
                {[25, 50, 75, 100].map((pct) => (
                  <button
                    key={pct}
                    type="button"
                    onClick={() => onApplyQuickPct(pct)}
                    className="rounded-md border border-border bg-background py-1 font-mono text-[10px] font-medium text-muted-foreground hover:bg-accent hover:text-foreground cursor-pointer"
                  >
                    {pct}%
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="flex items-center gap-2 text-[11px] font-medium text-muted-foreground cursor-pointer">
                <input
                  type="checkbox"
                  checked={enableTpSl}
                  onChange={(e) => onToggleTpSl(e.target.checked)}
                  className="rounded border-border"
                />
                Take Profit / Stop Loss (TP/SL)
              </label>
              {enableTpSl && (
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="number"
                    step="any"
                    value={tpPrice}
                    onChange={(e) => onTpPriceChange(e.target.value)}
                    placeholder="TP Price"
                    className="h-8 rounded-lg border border-border bg-background px-2.5 font-mono text-[11px]"
                  />
                  <input
                    type="number"
                    step="any"
                    value={slPrice}
                    onChange={(e) => onSlPriceChange(e.target.value)}
                    placeholder="SL Price"
                    className="h-8 rounded-lg border border-border bg-background px-2.5 font-mono text-[11px]"
                  />
                </div>
              )}
            </div>

            <div className="space-y-1 rounded-xl border border-border bg-background p-2.5 text-[11px]">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Required Margin</span>
                <span className="font-mono font-medium">
                  ${requiredMargin.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} USDT
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Est. Liq. Price</span>
                <span className="font-mono text-amber-600 dark:text-amber-400">
                  ${estLiqPrice.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Est. Fee (0.04%)</span>
                <span className="font-mono">${estFee.toFixed(2)} USDT</span>
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={parsedAmount <= 0 || requiredMargin > availableUsdt}
            className={cn(
              "h-10 w-full rounded-xl text-xs font-semibold text-white shadow-2xs transition-opacity hover:opacity-90 disabled:opacity-40 cursor-pointer",
              side === "LONG" ? "bg-emerald-600" : "bg-rose-600"
            )}
          >
            {side === "LONG" ? `Buy / Long ${market.base}` : `Sell / Short ${market.base}`} ({orderType})
          </button>
        </form>
      </div>
    </div>
  )
}
