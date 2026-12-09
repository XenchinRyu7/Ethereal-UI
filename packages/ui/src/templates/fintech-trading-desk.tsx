import * as React from "react"
import {
  Activity,
  ArrowDownLeft,
  ArrowDownRight,
  ArrowUpRight,
  BookOpen,
  CandlestickChart as CandlestickIcon,
  Check,
  CheckCircle2,
  Copy,
  Globe,
  KeyRound,
  Layers,
  Menu,
  Radio,
  Search,
  ShieldAlert,
  Star,
  TrendingUp,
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

type ExchangeView = "trade" | "markets" | "portfolio" | "risk"

interface MarketConfig {
  id: string
  base: string
  category: "Layer 1" | "Layer 2"
  title: string
  markPrice: number
  changePct: number
  high24h: number
  low24h: number
  volume24h: string
  openInterest: string
  fundingRate: string
  asks: Array<{ price: number; size: number; pct: number }>
  bids: Array<{ price: number; size: number; pct: number }>
}

interface OpenPosition {
  id: string
  symbol: string
  side: "LONG" | "SHORT"
  marginMode: "Isolated" | "Cross"
  leverage: number
  sizeUsdt: number
  entryPrice: number
  tp?: number
  sl?: number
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

interface WalletTransfer {
  id: string
  type: "Deposit" | "Withdraw"
  asset: string
  amount: number
  time: string
  status: "Settled"
}

interface DeskApiKey {
  id: string
  label: string
  key: string
  permission: "Read + Trade" | "Read Only"
  ipWhitelist: string
}

const INITIAL_MARKETS: MarketConfig[] = [
  {
    id: "BTC/USDT",
    base: "BTC",
    category: "Layer 1",
    title: "BTC/USDT Perpetual",
    markPrice: 99650,
    changePct: 2.94,
    high24h: 100420,
    low24h: 96650,
    volume24h: "$4.82B",
    openInterest: "$1.94B",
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
    category: "Layer 1",
    title: "ETH/USDT Perpetual",
    markPrice: 3842.5,
    changePct: 4.18,
    high24h: 3890,
    low24h: 3680.2,
    volume24h: "$2.19B",
    openInterest: "$890M",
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
    category: "Layer 1",
    title: "SOL/USDT Perpetual",
    markPrice: 234.8,
    changePct: -1.12,
    high24h: 241.5,
    low24h: 229.4,
    volume24h: "$1.04B",
    openInterest: "$412M",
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
  {
    id: "ARB/USDT",
    base: "ARB",
    category: "Layer 2",
    title: "ARB/USDT Perpetual",
    markPrice: 1.184,
    changePct: 6.45,
    high24h: 1.21,
    low24h: 1.09,
    volume24h: "$382M",
    openInterest: "$148M",
    fundingRate: "+0.0140%",
    asks: [
      { price: 1.188, size: 48200, pct: 84 },
      { price: 1.187, size: 34100, pct: 62 },
      { price: 1.186, size: 22500, pct: 45 },
      { price: 1.185, size: 16800, pct: 31 },
      { price: 1.1845, size: 9400, pct: 18 },
    ],
    bids: [
      { price: 1.1835, size: 14200, pct: 29 },
      { price: 1.183, size: 29400, pct: 56 },
      { price: 1.182, size: 41000, pct: 78 },
      { price: 1.181, size: 52300, pct: 94 },
      { price: 1.18, size: 36100, pct: 68 },
    ],
  },
  {
    id: "SUI/USDT",
    base: "SUI",
    category: "Layer 1",
    title: "SUI/USDT Perpetual",
    markPrice: 4.12,
    changePct: 8.72,
    high24h: 4.28,
    low24h: 3.74,
    volume24h: "$618M",
    openInterest: "$265M",
    fundingRate: "+0.0185%",
    asks: [
      { price: 4.132, size: 22400, pct: 85 },
      { price: 4.129, size: 16200, pct: 61 },
      { price: 4.126, size: 11800, pct: 46 },
      { price: 4.124, size: 7900, pct: 29 },
      { price: 4.122, size: 4500, pct: 19 },
    ],
    bids: [
      { price: 4.118, size: 6800, pct: 30 },
      { price: 4.115, size: 14900, pct: 57 },
      { price: 4.112, size: 21300, pct: 77 },
      { price: 4.108, size: 27800, pct: 95 },
      { price: 4.104, size: 18400, pct: 66 },
    ],
  },
]

const INITIAL_POSITIONS: OpenPosition[] = [
  {
    id: "pos-1",
    symbol: "BTC/USDT",
    side: "LONG",
    marginMode: "Isolated",
    leverage: 10,
    sizeUsdt: 15000,
    entryPrice: 97420,
    tp: 104000,
    sl: 95200,
  },
  {
    id: "pos-2",
    symbol: "ETH/USDT",
    side: "LONG",
    marginMode: "Cross",
    leverage: 5,
    sizeUsdt: 8000,
    entryPrice: 3765,
    tp: 4100,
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
    note: "Market Open 10x",
  },
  {
    id: "fill-2",
    symbol: "ETH/USDT",
    side: "LONG",
    price: 3765,
    sizeUsdt: 8000,
    time: "08:19:51",
    note: "Limit Filled 5x",
  },
]

const LEVERAGE_STEPS = [1, 5, 10, 20, 50] as const

export const FintechTradingDeskTemplate: React.FC<FintechTradingDeskTemplateProps> = ({
  workspaceName = "Ethereal Pro",
  className,
}) => {
  const [activeView, setActiveView] = React.useState<ExchangeView>("trade")
  const [mobileNavOpen, setMobileNavOpen] = React.useState(false)
  const [liveFeed, setLiveFeed] = React.useState(true)
  const [livePrices, setLivePrices] = React.useState<Record<string, number>>(() =>
    Object.fromEntries(INITIAL_MARKETS.map((m) => [m.id, m.markPrice]))
  )

  const [selectedMarketId, setSelectedMarketId] = React.useState<string>("BTC/USDT")
  const [favorites, setFavorites] = React.useState<string[]>(["BTC/USDT", "ETH/USDT", "SOL/USDT"])
  const [chartTab, setChartTab] = React.useState<"price" | "depth">("price")
  const [bookTab, setBookTab] = React.useState<"book" | "trades">("book")
  const [blotterTab, setBlotterTab] = React.useState<"positions" | "orders" | "history">(
    "positions"
  )

  // Order Ticket State
  const [marginMode, setMarginMode] = React.useState<"Isolated" | "Cross">("Isolated")
  const [side, setSide] = React.useState<"LONG" | "SHORT">("LONG")
  const [orderType, setOrderType] = React.useState<"Market" | "Limit">("Market")
  const [leverage, setLeverage] = React.useState<number>(10)
  const [limitPrice, setLimitPrice] = React.useState<string>("99650")
  const [orderAmountUsdt, setOrderAmountUsdt] = React.useState<string>("2500")
  const [enableTpSl, setEnableTpSl] = React.useState(false)
  const [tpPrice, setTpPrice] = React.useState("")
  const [slPrice, setSlPrice] = React.useState("")

  // Account & Portfolio State
  const [availableUsdt, setAvailableUsdt] = React.useState<number>(42500)
  const [positions, setPositions] = React.useState<OpenPosition[]>(INITIAL_POSITIONS)
  const [openOrders, setOpenOrders] = React.useState<OpenOrder[]>(INITIAL_ORDERS)
  const [tradeHistory, setTradeHistory] = React.useState<TradeFill[]>(INITIAL_FILLS)
  const [transfers, setTransfers] = React.useState<WalletTransfer[]>([
    { id: "tr-1", type: "Deposit", asset: "USDT", amount: 50000, time: "Today 07:30", status: "Settled" },
  ])
  const [toastMessage, setToastMessage] = React.useState<string | null>(null)

  // Markets Screener State
  const [marketSearch, setMarketSearch] = React.useState("")
  const [marketCategory, setMarketCategory] = React.useState<string>("All")

  // Risk & API State
  const [maxLeverageCap, setMaxLeverageCap] = React.useState<number>(20)
  const [dailyLossLimit, setDailyLossLimit] = React.useState<number>(5000)
  const [adlProtection, setAdlProtection] = React.useState(true)
  const [deskKeys, setDeskKeys] = React.useState<DeskApiKey[]>([
    {
      id: "dk-1",
      label: "Market Maker Bot #1",
      key: "ethp_live_8a91c...4f0e",
      permission: "Read + Trade",
      ipWhitelist: "34.101.44.12",
    },
  ])
  const [newKeyLabel, setNewKeyLabel] = React.useState("")
  const [copiedKeyId, setCopiedKeyId] = React.useState<string | null>(null)

  // Simulated Live Price Ticker
  React.useEffect(() => {
    if (!liveFeed) return
    const timer = window.setInterval(() => {
      setLivePrices((prev) => {
        const next: Record<string, number> = {}
        for (const m of INITIAL_MARKETS) {
          const curr = prev[m.id] ?? m.markPrice
          const deltaPct = (Math.random() - 0.495) * 0.0012
          const decimals = curr < 10 ? 3 : 2
          next[m.id] = Number((curr * (1 + deltaPct)).toFixed(decimals))
        }
        return next
      })
    }, 2500)
    return () => window.clearInterval(timer)
  }, [liveFeed])

  const market = INITIAL_MARKETS.find((m) => m.id === selectedMarketId) ?? INITIAL_MARKETS[0]
  const currentMarkPrice = livePrices[market.id] ?? market.markPrice

  const calcPositionPnl = (pos: OpenPosition) => {
    const mark = livePrices[pos.symbol] ?? pos.entryPrice
    const diffRatio = (mark - pos.entryPrice) / pos.entryPrice
    return pos.side === "LONG" ? pos.sizeUsdt * diffRatio : -pos.sizeUsdt * diffRatio
  }

  const totalUnrealizedPnl = positions.reduce((acc, p) => acc + calcPositionPnl(p), 0)
  const lockedMargin =
    positions.reduce((acc, p) => acc + p.sizeUsdt / p.leverage, 0) +
    openOrders.reduce((acc, o) => acc + o.sizeUsdt / o.leverage, 0)
  const totalEquity = availableUsdt + lockedMargin + totalUnrealizedPnl

  const showToast = (msg: string) => {
    setToastMessage(msg)
    window.setTimeout(() => setToastMessage(null), 2600)
  }

  const handleSelectMarket = (nextMarket: MarketConfig) => {
    setSelectedMarketId(nextMarket.id)
    setLimitPrice(String(livePrices[nextMarket.id] ?? nextMarket.markPrice))
    setActiveView("trade")
  }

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
        marginMode,
        leverage,
        sizeUsdt: parsedAmount,
        entryPrice: currentMarkPrice,
        tp: enableTpSl && Number(tpPrice) > 0 ? Number(tpPrice) : undefined,
        sl: enableTpSl && Number(slPrice) > 0 ? Number(slPrice) : undefined,
      }
      setPositions((prev) => [newPos, ...prev])
      setTradeHistory((prev) => [
        {
          id: `fill-${Date.now()}`,
          symbol: market.id,
          side,
          price: currentMarkPrice,
          sizeUsdt: parsedAmount,
          time: timeLabel,
          note: `Market ${side} ${leverage}x (${marginMode})`,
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
    const pnl = calcPositionPnl(pos)
    const mark = livePrices[pos.symbol] ?? pos.entryPrice
    const releasedMargin = pos.sizeUsdt / pos.leverage
    setPositions((prev) => prev.filter((p) => p.id !== pos.id))
    setAvailableUsdt((prev) => prev + releasedMargin + pnl)
    setTradeHistory((prev) => [
      {
        id: `fill-${Date.now()}`,
        symbol: pos.symbol,
        side: pos.side,
        price: mark,
        sizeUsdt: pos.sizeUsdt,
        time: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        }),
        note: `Closed (${pnl >= 0 ? "+" : ""}$${pnl.toFixed(2)})`,
      },
      ...prev,
    ])
    showToast(`Closed ${pos.symbol} ${pos.side} (${pnl >= 0 ? "+" : ""}$${pnl.toFixed(2)})`)
  }

  const handleCancelOrder = (ord: OpenOrder) => {
    const releasedMargin = ord.sizeUsdt / ord.leverage
    setOpenOrders((prev) => prev.filter((o) => o.id !== ord.id))
    setAvailableUsdt((prev) => prev + releasedMargin)
    showToast(`Cancelled Limit ${ord.side} order on ${ord.symbol}`)
  }

  const handleSimulateTransfer = (type: "Deposit" | "Withdraw", amount: number) => {
    if (type === "Withdraw" && amount > availableUsdt) return
    setAvailableUsdt((prev) => (type === "Deposit" ? prev + amount : prev - amount))
    setTransfers((prev) => [
      {
        id: `tr-${Date.now()}`,
        type,
        asset: "USDT",
        amount,
        time: "Just now",
        status: "Settled",
      },
      ...prev,
    ])
    showToast(`${type}ed $${amount.toLocaleString()} USDT`)
  }

  const handleCreateDeskKey = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newKeyLabel.trim()) return
    const rand = Math.random().toString(16).slice(2, 6)
    setDeskKeys((prev) => [
      {
        id: `dk-${Date.now()}`,
        label: newKeyLabel.trim(),
        key: `ethp_live_${rand}f...${rand}`,
        permission: "Read + Trade",
        ipWhitelist: "0.0.0.0/0",
      },
      ...prev,
    ])
    setNewKeyLabel("")
  }

  const applyQuickPct = (pct: number) => {
    const maxNotional = Math.floor(availableUsdt * leverage * (pct / 100))
    setOrderAmountUsdt(String(maxNotional))
  }

  const isPositive = market.changePct >= 0

  const navItems: Array<{ id: ExchangeView; label: string; icon: React.ReactNode }> = [
    { id: "trade", label: "Trade Terminal", icon: <CandlestickIcon className="h-4 w-4" /> },
    { id: "markets", label: "Markets", icon: <Globe className="h-4 w-4" /> },
    { id: "portfolio", label: "Portfolio & Wallet", icon: <Wallet className="h-4 w-4" /> },
    { id: "risk", label: "Risk & API", icon: <ShieldAlert className="h-4 w-4" /> },
  ]

  return (
    <div
      className={cn(
        "relative flex min-h-[760px] w-full overflow-hidden rounded-2xl border border-border bg-background text-foreground shadow-sm",
        className
      )}
    >
      {/* Mobile Nav Backdrop */}
      {mobileNavOpen && (
        <div
          className="fixed inset-0 z-20 bg-black/40 lg:hidden"
          onClick={() => setMobileNavOpen(false)}
        />
      )}

      {/* Left Exchange Navigation Rail */}
      <aside
        className={cn(
          "absolute inset-y-0 left-0 z-30 flex w-56 shrink-0 flex-col border-r border-border bg-card transition-transform duration-200 lg:static lg:translate-x-0",
          mobileNavOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex h-14 items-center justify-between border-b border-border px-3.5">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Activity className="h-3.5 w-3.5" />
            </div>
            <div>
              <div className="text-xs font-bold tracking-tight">{workspaceName}</div>
              <div className="text-[10px] text-muted-foreground">Perpetuals DEX</div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setMobileNavOpen(false)}
            aria-label="Close exchange navigation"
            className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-muted-foreground hover:bg-accent lg:hidden cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <nav className="flex-1 p-2.5 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setActiveView(item.id)
                setMobileNavOpen(false)
              }}
              className={cn(
                "flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium transition-colors cursor-pointer",
                activeView === item.id
                  ? "bg-accent text-foreground font-semibold"
                  : "text-muted-foreground hover:bg-accent/60 hover:text-foreground"
              )}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          ))}

          <div className="pt-4 px-2">
            <div className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground mb-2">
              Watchlist
            </div>
            <div className="space-y-1">
              {INITIAL_MARKETS.map((m) => {
                const p = livePrices[m.id] ?? m.markPrice
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => handleSelectMarket(m)}
                    className={cn(
                      "flex w-full items-center justify-between rounded-lg px-2 py-1.5 text-[11px] transition-colors cursor-pointer",
                      selectedMarketId === m.id && activeView === "trade"
                        ? "bg-accent/80 font-semibold text-foreground"
                        : "text-muted-foreground hover:bg-accent/40 hover:text-foreground"
                    )}
                  >
                    <span>{m.base}-PERP</span>
                    <span className="font-mono text-foreground">
                      ${p.toLocaleString(undefined, { maximumFractionDigits: p < 10 ? 3 : 2 })}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
        </nav>

        <div className="border-t border-border p-3 space-y-2">
          <div className="rounded-xl border border-border bg-background p-2.5 text-[11px]">
            <div className="text-muted-foreground">Account Equity</div>
            <div className="mt-0.5 font-mono text-sm font-bold">
              ${totalEquity.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </div>
            <div
              className={cn(
                "mt-0.5 font-mono text-[10px]",
                totalUnrealizedPnl >= 0
                  ? "text-emerald-600 dark:text-emerald-400"
                  : "text-rose-600 dark:text-rose-400"
              )}
            >
              uPnL: {totalUnrealizedPnl >= 0 ? "+" : ""}${totalUnrealizedPnl.toFixed(2)}
            </div>
          </div>
        </div>
      </aside>

      {/* Right Main Exchange Shell */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Ticker / Status Header */}
        <header className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-card px-3 sm:px-4 py-2.5">
          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              aria-label="Open exchange menu"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-background text-foreground hover:bg-accent lg:hidden cursor-pointer"
            >
              <Menu className="h-4 w-4" />
            </button>

            <div className="inline-flex items-center rounded-xl border border-border bg-muted/50 p-0.5">
              {INITIAL_MARKETS.slice(0, 3).map((m) => (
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
                  ${currentMarkPrice.toLocaleString(undefined, { minimumFractionDigits: currentMarkPrice < 10 ? 3 : 2 })}
                </div>
                <div className="flex items-center gap-1 text-[10px] font-mono">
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
                <div className="text-[10px] text-muted-foreground">24h Vol</div>
                <div className="font-mono text-[11px] font-medium">{market.volume24h}</div>
              </div>
              <div className="hidden xl:block">
                <div className="text-[10px] text-muted-foreground">Open Interest</div>
                <div className="font-mono text-[11px] font-medium">{market.openInterest}</div>
              </div>
              <div className="hidden 2xl:block">
                <div className="text-[10px] text-muted-foreground">Funding (8h)</div>
                <div className="font-mono text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                  {market.fundingRate}
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setLiveFeed((v) => !v)}
              className={cn(
                "inline-flex h-8 items-center gap-1.5 rounded-xl border px-2.5 text-[11px] font-medium transition-colors cursor-pointer",
                liveFeed
                  ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                  : "border-border bg-background text-muted-foreground"
              )}
            >
              <Radio className={cn("h-3 w-3", liveFeed && "animate-pulse")} />
              {liveFeed ? "Live" : "Paused"}
            </button>

            <div className="hidden sm:flex items-center gap-1.5 rounded-xl border border-border bg-background px-2.5 py-1.5 text-xs">
              <Wallet className="h-3.5 w-3.5 text-primary" />
              <span className="font-mono font-semibold">
                ${availableUsdt.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
              <span className="text-[10px] font-mono text-muted-foreground">USDT</span>
            </div>
          </div>
        </header>

        {/* Toast Feedback */}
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
              className="cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        )}

        {/* VIEW 1: TRADE TERMINAL */}
        {activeView === "trade" && (
          <div className="grid flex-1 grid-cols-1 divide-y divide-border xl:grid-cols-12 xl:divide-x xl:divide-y-0">
            {/* Left/Center: Chart + Portfolio Blotter */}
            <div className="flex min-w-0 flex-col divide-y divide-border xl:col-span-8">
              <div className="p-3 sm:p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="inline-flex items-center rounded-lg border border-border bg-muted/40 p-0.5 text-xs">
                    <button
                      type="button"
                      onClick={() => setChartTab("price")}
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
                      onClick={() => setChartTab("depth")}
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

              {/* Interactive Portfolio Blotter */}
              <div className="flex flex-1 flex-col bg-card/40">
                <div className="flex items-center justify-between border-b border-border px-3 pt-1.5 text-xs">
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => setBlotterTab("positions")}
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
                      onClick={() => setBlotterTab("orders")}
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
                      onClick={() => setBlotterTab("history")}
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
                      onClick={() => {
                        const totalRefund = openOrders.reduce(
                          (s, o) => s + o.sizeUsdt / o.leverage,
                          0
                        )
                        setOpenOrders([])
                        setAvailableUsdt((p) => p + totalRefund)
                        showToast("Cancelled all open limit orders")
                      }}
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
                                    onClick={() => handleClosePosition(pos)}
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

            {/* Right Column: Order Book + Pro Execution Ticket */}
            <div className="flex flex-col divide-y divide-border bg-card xl:col-span-4">
              <div className="p-3.5 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <div className="inline-flex rounded-lg border border-border bg-background p-0.5 text-[11px]">
                    <button
                      type="button"
                      onClick={() => setBookTab("book")}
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
                      onClick={() => setBookTab("trades")}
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
                        <span>{row.size} {market.base}</span>
                        <span className="text-muted-foreground">10:1{idx}:0{idx}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Pro Order Ticket */}
              <form onSubmit={handlePlaceOrder} className="flex flex-1 flex-col justify-between gap-3 p-3.5">
                <div className="space-y-3">
                  {/* Margin Mode + Buy/Sell */}
                  <div className="flex items-center justify-between text-[11px]">
                    <div className="inline-flex rounded-lg border border-border bg-background p-0.5">
                      {(["Isolated", "Cross"] as const).map((mode) => (
                        <button
                          key={mode}
                          type="button"
                          onClick={() => setMarginMode(mode)}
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
                          onClick={() => setLeverage(lev)}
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

                  <div className="inline-flex rounded-lg border border-border bg-background p-0.5 text-[11px]">
                    {(["Market", "Limit"] as const).map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setOrderType(type)}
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
                      onChange={(e) => setLimitPrice(e.target.value)}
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

                  {/* TP / SL Toggle */}
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 text-[11px] font-medium text-muted-foreground cursor-pointer">
                      <input
                        type="checkbox"
                        checked={enableTpSl}
                        onChange={(e) => setEnableTpSl(e.target.checked)}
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
                          onChange={(e) => setTpPrice(e.target.value)}
                          placeholder="TP Price"
                          className="h-8 rounded-lg border border-border bg-background px-2.5 font-mono text-[11px]"
                        />
                        <input
                          type="number"
                          step="any"
                          value={slPrice}
                          onChange={(e) => setSlPrice(e.target.value)}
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
        )}

        {/* VIEW 2: MARKETS SCREENER */}
        {activeView === "markets" && (
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-1.5">
                {["All", "Favorites", "Layer 1", "Layer 2"].map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setMarketCategory(cat)}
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
                  onChange={(e) => setMarketSearch(e.target.value)}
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
                              onClick={() =>
                                setFavorites((prev) =>
                                  prev.includes(m.id)
                                    ? prev.filter((x) => x !== m.id)
                                    : [...prev, m.id]
                                )
                              }
                              className="cursor-pointer"
                            >
                              <Star
                                className={cn(
                                  "h-3.5 w-3.5",
                                  isFav
                                    ? "fill-amber-400 text-amber-400"
                                    : "text-muted-foreground"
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
                            onClick={() => handleSelectMarket(m)}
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
        )}

        {/* VIEW 3: PORTFOLIO & WALLET */}
        {activeView === "portfolio" && (
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-border bg-card p-4">
                <div className="text-[11px] text-muted-foreground">Total Account Equity</div>
                <div className="mt-1 font-mono text-2xl font-bold">
                  ${totalEquity.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </div>
                <div className="mt-1 text-[11px] text-muted-foreground">
                  Locked Margin: ${lockedMargin.toFixed(2)}
                </div>
              </div>
              <div className="rounded-2xl border border-border bg-card p-4">
                <div className="text-[11px] text-muted-foreground">Available Collateral (USDT)</div>
                <div className="mt-1 font-mono text-2xl font-bold">
                  ${availableUsdt.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </div>
                <div className="mt-1 text-[11px] text-emerald-600 dark:text-emerald-400">
                  Ready for instant execution
                </div>
              </div>
              <div className="rounded-2xl border border-border bg-card p-4">
                <div className="text-[11px] text-muted-foreground">Unrealized PnL</div>
                <div
                  className={cn(
                    "mt-1 font-mono text-2xl font-bold",
                    totalUnrealizedPnl >= 0
                      ? "text-emerald-600 dark:text-emerald-400"
                      : "text-rose-600 dark:text-rose-400"
                  )}
                >
                  {totalUnrealizedPnl >= 0 ? "+" : ""}${totalUnrealizedPnl.toFixed(2)}
                </div>
                <div className="mt-1 text-[11px] text-muted-foreground">
                  Across {positions.length} active contracts
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-card p-4">
              <div>
                <h3 className="text-sm font-semibold">Treasury &amp; Margin Transfers</h3>
                <p className="text-xs text-muted-foreground">
                  Simulate instant USDC/USDT collateral top-ups or withdrawals to test margin capacity.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleSimulateTransfer("Deposit", 10000)}
                  className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 text-xs font-semibold text-white hover:opacity-90 cursor-pointer"
                >
                  <ArrowDownLeft className="h-3.5 w-3.5" />
                  Deposit +$10,000
                </button>
                <button
                  type="button"
                  disabled={availableUsdt < 5000}
                  onClick={() => handleSimulateTransfer("Withdraw", 5000)}
                  className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-border bg-background px-3.5 text-xs font-semibold text-foreground hover:bg-accent disabled:opacity-40 cursor-pointer"
                >
                  <ArrowUpRight className="h-3.5 w-3.5" />
                  Withdraw -$5,000
                </button>
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-card overflow-hidden">
              <div className="border-b border-border px-4 py-3 text-xs font-semibold">
                Recent Collateral Transfers
              </div>
              <div className="divide-y divide-border">
                {transfers.map((tr) => (
                  <div
                    key={tr.id}
                    className="flex items-center justify-between px-4 py-3 text-xs font-mono"
                  >
                    <div className="flex items-center gap-2 font-sans">
                      <span
                        className={cn(
                          "rounded px-1.5 py-0.5 text-[10px] font-bold",
                          tr.type === "Deposit"
                            ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                            : "bg-amber-500/15 text-amber-600 dark:text-amber-400"
                        )}
                      >
                        {tr.type}
                      </span>
                      <span className="font-medium">{tr.asset} Collateral Vault</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="font-semibold">
                        {tr.type === "Deposit" ? "+" : "-"}${tr.amount.toLocaleString()}
                      </span>
                      <span className="text-muted-foreground">{tr.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* VIEW 4: RISK & TRADING API */}
        {activeView === "risk" && (
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              <div className="rounded-2xl border border-border bg-card p-4 space-y-4">
                <h3 className="text-sm font-semibold">Execution Risk Guardrails</h3>
                <div className="space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Max Allowed Leverage Cap</span>
                    <span className="font-mono font-semibold">{maxLeverageCap}x</span>
                  </div>
                  <div className="flex gap-1.5">
                    {[5, 10, 20, 50].map((cap) => (
                      <button
                        key={cap}
                        type="button"
                        onClick={() => {
                          setMaxLeverageCap(cap)
                          if (leverage > cap) setLeverage(cap)
                        }}
                        className={cn(
                          "flex-1 rounded-lg border py-1.5 font-mono text-xs font-semibold cursor-pointer",
                          maxLeverageCap === cap
                            ? "border-primary bg-primary/10 text-primary"
                            : "border-border bg-background text-muted-foreground"
                        )}
                      >
                        {cap}x
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Daily Max Drawdown Circuit Breaker</span>
                    <span className="font-mono font-semibold">${dailyLossLimit.toLocaleString()}</span>
                  </div>
                  <input
                    type="range"
                    min={1000}
                    max={25000}
                    step={1000}
                    value={dailyLossLimit}
                    onChange={(e) => setDailyLossLimit(Number(e.target.value))}
                    className="w-full"
                  />
                </div>

                <label className="flex items-center justify-between rounded-xl border border-border bg-background p-3 text-xs cursor-pointer">
                  <span>Auto-Deleverage (ADL) Alert Guard</span>
                  <input
                    type="checkbox"
                    checked={adlProtection}
                    onChange={(e) => setAdlProtection(e.target.checked)}
                  />
                </label>
              </div>

              <div className="rounded-2xl border border-border bg-card p-4 space-y-3">
                <h3 className="text-sm font-semibold">Institutional Trading API Keys</h3>
                <form onSubmit={handleCreateDeskKey} className="flex gap-2">
                  <input
                    type="text"
                    value={newKeyLabel}
                    onChange={(e) => setNewKeyLabel(e.target.value)}
                    placeholder="Bot label (e.g., Arbitrage Engine)..."
                    className="h-9 flex-1 rounded-xl border border-border bg-background px-3 text-xs focus:border-ring focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={!newKeyLabel.trim()}
                    className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-primary px-3.5 text-xs font-medium text-primary-foreground hover:opacity-90 disabled:opacity-40 cursor-pointer"
                  >
                    <KeyRound className="h-3.5 w-3.5" />
                    Generate
                  </button>
                </form>

                <div className="divide-y divide-border rounded-xl border border-border bg-background">
                  {deskKeys.map((dk) => (
                    <div
                      key={dk.id}
                      className="flex items-center justify-between gap-2 p-3 text-xs"
                    >
                      <div>
                        <div className="font-semibold">{dk.label}</div>
                        <div className="font-mono text-[10px] text-muted-foreground">
                          {dk.key} · {dk.permission}
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            navigator.clipboard?.writeText(dk.key).catch(() => {})
                            setCopiedKeyId(dk.id)
                            window.setTimeout(() => setCopiedKeyId(null), 1500)
                          }}
                          className="inline-flex h-7 items-center gap-1 rounded-lg border border-border bg-card px-2 text-[11px] cursor-pointer"
                        >
                          {copiedKeyId === dk.id ? (
                            <Check className="h-3 w-3 text-emerald-500" />
                          ) : (
                            <Copy className="h-3 w-3" />
                          )}
                          Copy
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeskKeys((p) => p.filter((x) => x.id !== dk.id))}
                          className="inline-flex h-7 items-center rounded-lg border border-border bg-card px-2 text-[11px] text-rose-600 dark:text-rose-400 cursor-pointer"
                        >
                          Revoke
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
