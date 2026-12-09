import * as React from "react"
import {
  Activity,
  ArrowDownRight,
  ArrowUpRight,
  BookOpen,
  CandlestickChart as CandlestickIcon,
  CheckCircle2,
  Layers,
  Wallet,
  X,
} from "lucide-react"
import {
  CandlestickChart,
  DEFAULT_TIMEFRAME_CANDLESTICKS,
} from "../charts/candlestick-chart"
import { DepthChart } from "../charts/depth-chart"
import { cn } from "../utils/cn"

export interface FintechTradingDeskTemplateProps {
  workspaceName?: string
  className?: string
}

interface MarketConfig {
  id: string
  base: string
  title: string
  markPrice: number
  changePct: number
  high24h: number
  low24h: number
  volume24h: string
  fundingRate: string
  asks: Array<{ price: number; size: number; pct: number }>
  bids: Array<{ price: number; size: number; pct: number }>
}

interface OpenPosition {
  id: string
  symbol: string
  side: "LONG" | "SHORT"
  leverage: number
  sizeUsdt: number
  entryPrice: number
  markPrice: number
  pnl: number
}

interface OpenOrder {
  id: string
  symbol: string
  side: "LONG" | "SHORT"
  type: "Limit"
  price: number
  sizeUsdt: number
  leverage: number
  createdAt: string
}

interface TradeFill {
  id: string
  symbol: string
  side: "LONG" | "SHORT"
  price: number
  sizeUsdt: number
  time: string
  note: string
}

const MARKETS: MarketConfig[] = [
  {
    id: "BTC/USDT",
    base: "BTC",
    title: "BTC/USDT Perpetual",
    markPrice: 99650,
    changePct: 2.94,
    high24h: 100420,
    low24h: 96650,
    volume24h: "$4.82B",
    fundingRate: "+0.0100%",
    asks: [
      { price: 99710, size: 1.84, pct: 88 },
      { price: 99695, size: 1.22, pct: 64 },
      { price: 99680, size: 0.95, pct: 51 },
      { price: 99665, size: 0.64, pct: 35 },
      { price: 99655, size: 0.41, pct: 22 },
    ],
    bids: [
      { price: 99645, size: 0.58, pct: 30 },
      { price: 99630, size: 1.15, pct: 58 },
      { price: 99615, size: 1.48, pct: 74 },
      { price: 99600, size: 2.05, pct: 92 },
      { price: 99580, size: 1.62, pct: 79 },
    ],
  },
  {
    id: "ETH/USDT",
    base: "ETH",
    title: "ETH/USDT Perpetual",
    markPrice: 3842.5,
    changePct: 4.18,
    high24h: 3890,
    low24h: 3680.2,
    volume24h: "$2.19B",
    fundingRate: "+0.0125%",
    asks: [
      { price: 3845.5, size: 42.1, pct: 84 },
      { price: 3844.5, size: 29.4, pct: 62 },
      { price: 3843.8, size: 18.7, pct: 43 },
      { price: 3843.2, size: 12.5, pct: 28 },
      { price: 3842.8, size: 9.2, pct: 19 },
    ],
    bids: [
      { price: 3842.1, size: 14.3, pct: 32 },
      { price: 3841.5, size: 24.8, pct: 56 },
      { price: 3840.8, size: 35.6, pct: 77 },
      { price: 3840.0, size: 48.2, pct: 95 },
      { price: 3839.2, size: 31.0, pct: 68 },
    ],
  },
  {
    id: "SOL/USDT",
    base: "SOL",
    title: "SOL/USDT Perpetual",
    markPrice: 234.8,
    changePct: -1.12,
    high24h: 241.5,
    low24h: 229.4,
    volume24h: "$1.04B",
    fundingRate: "+0.0082%",
    asks: [
      { price: 235.3, size: 610, pct: 86 },
      { price: 235.15, size: 420, pct: 63 },
      { price: 235.05, size: 310, pct: 46 },
      { price: 234.95, size: 190, pct: 30 },
      { price: 234.85, size: 145, pct: 21 },
    ],
    bids: [
      { price: 234.75, size: 210, pct: 33 },
      { price: 234.65, size: 385, pct: 58 },
      { price: 234.5, size: 495, pct: 76 },
      { price: 234.35, size: 640, pct: 94 },
      { price: 234.2, size: 440, pct: 69 },
    ],
  },
]

const INITIAL_POSITIONS: OpenPosition[] = [
  {
    id: "pos-1",
    symbol: "BTC/USDT",
    side: "LONG",
    leverage: 10,
    sizeUsdt: 15000,
    entryPrice: 97420,
    markPrice: 99650,
    pnl: 343.36,
  },
  {
    id: "pos-2",
    symbol: "ETH/USDT",
    side: "LONG",
    leverage: 5,
    sizeUsdt: 8000,
    entryPrice: 3765,
    markPrice: 3842.5,
    pnl: 164.67,
  },
]

const INITIAL_ORDERS: OpenOrder[] = [
  {
    id: "ord-1",
    symbol: "BTC/USDT",
    side: "LONG",
    type: "Limit",
    price: 98200,
    sizeUsdt: 5000,
    leverage: 10,
    createdAt: "10:12:04",
  },
]

const INITIAL_FILLS: TradeFill[] = [
  {
    id: "fill-1",
    symbol: "BTC/USDT",
    side: "LONG",
    price: 97420,
    sizeUsdt: 15000,
    time: "09:42:18",
    note: "Market Open",
  },
  {
    id: "fill-2",
    symbol: "ETH/USDT",
    side: "LONG",
    price: 3765,
    sizeUsdt: 8000,
    time: "08:19:51",
    note: "Limit Filled",
  },
]

const LEVERAGE_STEPS = [1, 5, 10, 20, 50] as const

export const FintechTradingDeskTemplate: React.FC<FintechTradingDeskTemplateProps> = ({
  workspaceName = "Ethereal Pro",
  className,
}) => {
  const [selectedMarketId, setSelectedMarketId] = React.useState<string>("BTC/USDT")
  const [chartTab, setChartTab] = React.useState<"price" | "depth">("price")
  const [blotterTab, setBlotterTab] = React.useState<"positions" | "orders" | "history">(
    "positions"
  )

  const [side, setSide] = React.useState<"LONG" | "SHORT">("LONG")
  const [orderType, setOrderType] = React.useState<"Market" | "Limit">("Market")
  const [leverage, setLeverage] = React.useState<number>(10)
  const [limitPrice, setLimitPrice] = React.useState<string>("99650")
  const [orderAmountUsdt, setOrderAmountUsdt] = React.useState<string>("2500")

  const [availableUsdt, setAvailableUsdt] = React.useState<number>(42500)
  const [positions, setPositions] = React.useState<OpenPosition[]>(INITIAL_POSITIONS)
  const [openOrders, setOpenOrders] = React.useState<OpenOrder[]>(INITIAL_ORDERS)
  const [tradeHistory, setTradeHistory] = React.useState<TradeFill[]>(INITIAL_FILLS)
  const [toastMessage, setToastMessage] = React.useState<string | null>(null)

  const market = MARKETS.find((m) => m.id === selectedMarketId) ?? MARKETS[0]

  const handleSelectMarket = (nextMarket: MarketConfig) => {
    setSelectedMarketId(nextMarket.id)
    setLimitPrice(String(nextMarket.markPrice))
  }

  const parsedAmount = Math.max(0, Number(orderAmountUsdt) || 0)
  const parsedPrice =
    orderType === "Limit" ? Math.max(0.01, Number(limitPrice) || market.markPrice) : market.markPrice
  const requiredMargin = parsedAmount / leverage
  const estFee = parsedAmount * 0.0004
  const estQty = parsedPrice > 0 ? parsedAmount / parsedPrice : 0

  const showToast = (msg: string) => {
    setToastMessage(msg)
    window.setTimeout(() => setToastMessage(null), 2600)
  }

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault()
    if (parsedAmount <= 0 || requiredMargin > availableUsdt) return

    const timeLabel = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    })

    if (orderType === "Market") {
      const newPos: OpenPosition = {
        id: `pos-${Date.now()}`,
        symbol: market.id,
        side,
        leverage,
        sizeUsdt: parsedAmount,
        entryPrice: market.markPrice,
        markPrice: market.markPrice,
        pnl: 0,
      }
      setPositions((prev) => [newPos, ...prev])
      setTradeHistory((prev) => [
        {
          id: `fill-${Date.now()}`,
          symbol: market.id,
          side,
          price: market.markPrice,
          sizeUsdt: parsedAmount,
          time: timeLabel,
          note: `Market ${side} ${leverage}x`,
        },
        ...prev,
      ])
      setAvailableUsdt((prev) => Math.max(0, prev - requiredMargin))
      setBlotterTab("positions")
      showToast(
        `Opened ${side} ${market.id} ($${parsedAmount.toLocaleString()} @ ${leverage}x)`
      )
    } else {
      const newOrder: OpenOrder = {
        id: `ord-${Date.now()}`,
        symbol: market.id,
        side,
        type: "Limit",
        price: parsedPrice,
        sizeUsdt: parsedAmount,
        leverage,
        createdAt: timeLabel,
      }
      setOpenOrders((prev) => [newOrder, ...prev])
      setAvailableUsdt((prev) => Math.max(0, prev - requiredMargin))
      setBlotterTab("orders")
      showToast(
        `Placed Limit ${side} ${market.id} @ $${parsedPrice.toLocaleString()}`
      )
    }
  }

  const handleClosePosition = (pos: OpenPosition) => {
    const releasedMargin = pos.sizeUsdt / pos.leverage
    setPositions((prev) => prev.filter((p) => p.id !== pos.id))
    setAvailableUsdt((prev) => prev + releasedMargin + pos.pnl)
    setTradeHistory((prev) => [
      {
        id: `fill-${Date.now()}`,
        symbol: pos.symbol,
        side: pos.side,
        price: pos.markPrice,
        sizeUsdt: pos.sizeUsdt,
        time: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        }),
        note: `Closed (${pos.pnl >= 0 ? "+" : ""}$${pos.pnl.toFixed(2)})`,
      },
      ...prev,
    ])
    showToast(`Closed ${pos.symbol} ${pos.side} position`)
  }

  const handleCancelOrder = (ord: OpenOrder) => {
    const releasedMargin = ord.sizeUsdt / ord.leverage
    setOpenOrders((prev) => prev.filter((o) => o.id !== ord.id))
    setAvailableUsdt((prev) => prev + releasedMargin)
    showToast(`Cancelled Limit ${ord.side} order on ${ord.symbol}`)
  }

  const applyQuickPct = (pct: number) => {
    const maxNotional = Math.floor(availableUsdt * leverage * (pct / 100))
    setOrderAmountUsdt(String(maxNotional))
  }

  const isPositive = market.changePct >= 0

  return (
    <div
      className={cn(
        "flex w-full flex-col overflow-hidden rounded-2xl border border-border bg-background text-foreground shadow-sm",
        className
      )}
    >
      {/* Top Market Ticker Bar */}
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-card px-4 py-2.5">
        <div className="flex flex-wrap items-center gap-3 sm:gap-5">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Activity className="h-3.5 w-3.5" />
            </div>
            <span className="text-xs font-bold tracking-tight">{workspaceName}</span>
          </div>

          {/* Market Pair Switcher */}
          <div className="inline-flex items-center rounded-xl border border-border bg-muted/50 p-0.5">
            {MARKETS.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => handleSelectMarket(m)}
                className={cn(
                  "rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors cursor-pointer",
                  m.id === market.id
                    ? "bg-background text-foreground shadow-2xs"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {m.id}
              </button>
            ))}
          </div>

          {/* Mark Price & 24h Stats */}
          <div className="flex flex-wrap items-center gap-4 text-xs">
            <div>
              <div
                className={cn(
                  "font-mono text-sm font-bold",
                  isPositive
                    ? "text-emerald-600 dark:text-emerald-400"
                    : "text-rose-600 dark:text-rose-400"
                )}
              >
                ${market.markPrice.toLocaleString(undefined, { minimumFractionDigits: 2 })}
              </div>
              <div className="flex items-center gap-1 text-[10px] font-mono text-muted-foreground">
                {isPositive ? (
                  <ArrowUpRight className="h-3 w-3 text-emerald-500" />
                ) : (
                  <ArrowDownRight className="h-3 w-3 text-rose-500" />
                )}
                <span className={isPositive ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400"}>
                  {isPositive ? "+" : ""}
                  {market.changePct}%
                </span>
              </div>
            </div>

            <div className="hidden md:block">
              <div className="text-[10px] text-muted-foreground">24h High / Low</div>
              <div className="font-mono text-[11px] font-medium">
                ${market.high24h.toLocaleString()} / ${market.low24h.toLocaleString()}
              </div>
            </div>

            <div className="hidden lg:block">
              <div className="text-[10px] text-muted-foreground">24h Volume</div>
              <div className="font-mono text-[11px] font-medium">{market.volume24h}</div>
            </div>

            <div className="hidden 2xl:block">
              <div className="text-[10px] text-muted-foreground">Funding (8h)</div>
              <div className="font-mono text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                {market.fundingRate}
              </div>
            </div>
          </div>
        </div>

        {/* Live Margin Balance */}
        <div className="flex items-center gap-2 rounded-xl border border-border bg-background px-3 py-1.5 text-xs">
          <Wallet className="h-3.5 w-3.5 text-primary" />
          <span className="text-muted-foreground">Available:</span>
          <span className="font-mono font-semibold text-foreground">
            ${availableUsdt.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </span>
          <span className="text-[10px] font-mono text-muted-foreground">USDT</span>
        </div>
      </header>

      {/* Toast Feedback Banner */}
      {toastMessage && (
        <div className="flex items-center justify-between border-b border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-xs text-emerald-700 dark:text-emerald-300">
          <div className="flex items-center gap-1.5 font-medium">
            <CheckCircle2 className="h-3.5 w-3.5" />
            <span>{toastMessage}</span>
          </div>
          <button
            type="button"
            onClick={() => setToastMessage(null)}
            aria-label="Dismiss notification"
            className="text-emerald-700/70 hover:text-emerald-700 dark:text-emerald-300 cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Main Pro Terminal Grid */}
      <div className="grid grid-cols-1 divide-y divide-border xl:grid-cols-12 xl:divide-x xl:divide-y-0">
        {/* Left & Center: Chart + Blotter */}
        <div className="flex flex-col divide-y divide-border xl:col-span-8 min-w-0">
          {/* Chart Switcher Header + Chart Canvas */}
          <div className="p-3 sm:p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="inline-flex items-center rounded-lg border border-border bg-muted/40 p-0.5 text-xs">
                <button
                  type="button"
                  onClick={() => setChartTab("price")}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-medium transition-colors cursor-pointer",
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
                  onClick={() => setChartTab("depth")}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-medium transition-colors cursor-pointer",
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
                Perpetual · Isolated Margin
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

          {/* Bottom Interactive Blotter (Positions / Open Orders / Trade History) */}
          <div className="flex flex-col bg-card/40">
            <div className="flex items-center gap-1 border-b border-border px-3 pt-2 text-xs">
              <button
                type="button"
                onClick={() => setBlotterTab("positions")}
                className={cn(
                  "border-b-2 px-3 py-2 font-medium transition-colors cursor-pointer",
                  blotterTab === "positions"
                    ? "border-primary text-foreground"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                )}
              >
                Open Positions ({positions.length})
              </button>
              <button
                type="button"
                onClick={() => setBlotterTab("orders")}
                className={cn(
                  "border-b-2 px-3 py-2 font-medium transition-colors cursor-pointer",
                  blotterTab === "orders"
                    ? "border-primary text-foreground"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                )}
              >
                Open Orders ({openOrders.length})
              </button>
              <button
                type="button"
                onClick={() => setBlotterTab("history")}
                className={cn(
                  "border-b-2 px-3 py-2 font-medium transition-colors cursor-pointer",
                  blotterTab === "history"
                    ? "border-primary text-foreground"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                )}
              >
                Trade History ({tradeHistory.length})
              </button>
            </div>

            <div className="max-h-[240px] overflow-auto">
              {blotterTab === "positions" && (
                <table className="w-full text-left text-xs">
                  <thead className="sticky top-0 bg-card text-[10px] uppercase text-muted-foreground border-b border-border">
                    <tr>
                      <th className="px-4 py-2 font-medium">Contract</th>
                      <th className="px-3 py-2 font-medium">Size (USDT)</th>
                      <th className="px-3 py-2 font-medium">Entry</th>
                      <th className="px-3 py-2 font-medium">Mark</th>
                      <th className="px-3 py-2 font-medium">Unrealized PnL</th>
                      <th className="px-4 py-2 text-right font-medium">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border font-mono">
                    {positions.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="px-4 py-6 text-center font-sans text-muted-foreground">
                          No open positions. Place a Market order on the right to open one.
                        </td>
                      </tr>
                    ) : (
                      positions.map((pos) => (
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
                              <span className="font-semibold text-foreground">{pos.symbol}</span>
                            </div>
                          </td>
                          <td className="px-3 py-2.5">${pos.sizeUsdt.toLocaleString()}</td>
                          <td className="px-3 py-2.5">${pos.entryPrice.toLocaleString()}</td>
                          <td className="px-3 py-2.5">${pos.markPrice.toLocaleString()}</td>
                          <td
                            className={cn(
                              "px-3 py-2.5 font-semibold",
                              pos.pnl >= 0
                                ? "text-emerald-600 dark:text-emerald-400"
                                : "text-rose-600 dark:text-rose-400"
                            )}
                          >
                            {pos.pnl >= 0 ? "+" : ""}${pos.pnl.toFixed(2)}
                          </td>
                          <td className="px-4 py-2.5 text-right font-sans">
                            <button
                              type="button"
                              onClick={() => handleClosePosition(pos)}
                              className="rounded-lg border border-border bg-background px-2.5 py-1 text-[11px] font-medium text-foreground hover:bg-accent cursor-pointer"
                            >
                              Close
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              )}

              {blotterTab === "orders" && (
                <table className="w-full text-left text-xs">
                  <thead className="sticky top-0 bg-card text-[10px] uppercase text-muted-foreground border-b border-border">
                    <tr>
                      <th className="px-4 py-2 font-medium">Contract</th>
                      <th className="px-3 py-2 font-medium">Limit Price</th>
                      <th className="px-3 py-2 font-medium">Size (USDT)</th>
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
                              onClick={() => handleCancelOrder(ord)}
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
                  <thead className="sticky top-0 bg-card text-[10px] uppercase text-muted-foreground border-b border-border">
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

        {/* Right Column: Live Order Book + Order Execution Ticket */}
        <div className="flex flex-col divide-y divide-border bg-card xl:col-span-4">
          {/* Compact Interactive Order Book */}
          <div className="p-3.5 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="inline-flex items-center gap-1.5 font-semibold">
                <BookOpen className="h-3.5 w-3.5 text-muted-foreground" />
                Order Book
              </span>
              <span className="text-[10px] text-muted-foreground">Click price to fill Limit</span>
            </div>

            <div className="grid grid-cols-2 text-[10px] font-medium uppercase text-muted-foreground px-1">
              <span>Price (USDT)</span>
              <span className="text-right">Size ({market.base})</span>
            </div>

            {/* Asks */}
            <div className="space-y-0.5 font-mono text-[11px]">
              {market.asks.map((ask) => (
                <button
                  key={ask.price}
                  type="button"
                  onClick={() => {
                    setOrderType("Limit")
                    setLimitPrice(String(ask.price))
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

            {/* Spread Divider */}
            <div className="flex items-center justify-between rounded-lg bg-muted/60 px-2 py-1 font-mono text-xs">
              <span className="font-bold text-foreground">
                ${market.markPrice.toLocaleString()}
              </span>
              <span className="text-[10px] text-muted-foreground">Spread 0.01%</span>
            </div>

            {/* Bids */}
            <div className="space-y-0.5 font-mono text-[11px]">
              {market.bids.map((bid) => (
                <button
                  key={bid.price}
                  type="button"
                  onClick={() => {
                    setOrderType("Limit")
                    setLimitPrice(String(bid.price))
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
          </div>

          {/* Functional Order Ticket */}
          <form onSubmit={handlePlaceOrder} className="flex flex-1 flex-col justify-between gap-3.5 p-3.5">
            <div className="space-y-3">
              {/* Buy / Sell Toggle */}
              <div className="grid grid-cols-2 gap-1.5 rounded-xl bg-muted/60 p-1">
                <button
                  type="button"
                  onClick={() => setSide("LONG")}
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
                  onClick={() => setSide("SHORT")}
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

              {/* Order Type & Leverage */}
              <div className="flex items-center justify-between gap-2 text-xs">
                <div className="inline-flex rounded-lg border border-border bg-background p-0.5">
                  {(["Market", "Limit"] as const).map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setOrderType(type)}
                      className={cn(
                        "rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer",
                        orderType === type
                          ? "bg-accent text-foreground"
                          : "text-muted-foreground hover:text-foreground"
                      )}
                    >
                      {type}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-1">
                  {LEVERAGE_STEPS.map((lev) => (
                    <button
                      key={lev}
                      type="button"
                      onClick={() => setLeverage(lev)}
                      className={cn(
                        "rounded-md border px-1.5 py-0.5 font-mono text-[10px] font-semibold transition-colors cursor-pointer",
                        leverage === lev
                          ? "border-primary bg-primary/10 text-primary"
                          : "border-border bg-background text-muted-foreground hover:text-foreground"
                      )}
                    >
                      {lev}x
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Input (enabled for Limit) */}
              <div className="space-y-1">
                <label className="text-[11px] font-medium text-muted-foreground">
                  {orderType === "Limit" ? "Limit Price (USDT)" : "Execution Price"}
                </label>
                <input
                  type="number"
                  step="any"
                  disabled={orderType === "Market"}
                  value={orderType === "Market" ? market.markPrice : limitPrice}
                  onChange={(e) => setLimitPrice(e.target.value)}
                  className="h-9 w-full rounded-lg border border-zinc-800/80 bg-background px-3 font-mono text-xs text-foreground focus:border-zinc-950 focus:outline-none disabled:opacity-60 dark:border-zinc-700 dark:focus:border-zinc-400"
                />
              </div>

              {/* Notional Size Input */}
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
                  onChange={(e) => setOrderAmountUsdt(e.target.value)}
                  className="h-9 w-full rounded-lg border border-zinc-800/80 bg-background px-3 font-mono text-xs text-foreground focus:border-zinc-950 focus:outline-none dark:border-zinc-700 dark:focus:border-zinc-400"
                />
                <div className="grid grid-cols-4 gap-1.5">
                  {[25, 50, 75, 100].map((pct) => (
                    <button
                      key={pct}
                      type="button"
                      onClick={() => applyQuickPct(pct)}
                      className="rounded-md border border-border bg-background py-1 font-mono text-[10px] font-medium text-muted-foreground hover:bg-accent hover:text-foreground cursor-pointer"
                    >
                      {pct}%
                    </button>
                  ))}
                </div>
              </div>

              {/* Margin Summary */}
              <div className="space-y-1 rounded-xl border border-border bg-background p-2.5 text-[11px]">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Required Margin</span>
                  <span className="font-mono font-medium">
                    ${requiredMargin.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} USDT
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
    </div>
  )
}
