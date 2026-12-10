import * as React from "react"
import {
  Activity,
  ArrowDownRight,
  ArrowUpRight,
  CandlestickChart as CandlestickIcon,
  CheckCircle2,
  Globe,
  Menu,
  Radio,
  ShieldAlert,
  Wallet,
  X,
} from "lucide-react"
import { cn } from "../../utils/cn"
import {
  INITIAL_FILLS,
  INITIAL_MARKETS,
  INITIAL_ORDERS,
  INITIAL_POSITIONS,
} from "./data"
import { MarketsView } from "./markets-view"
import { PortfolioView } from "./portfolio-view"
import { RiskApiView } from "./risk-api-view"
import { TradeTerminalView } from "./trade-terminal-view"
import type {
  DeskApiKey,
  ExchangeView,
  FintechTradingDeskTemplateProps,
  MarketConfig,
  OpenOrder,
  OpenPosition,
  TradeFill,
  WalletTransfer,
} from "./types"

export type { FintechTradingDeskTemplateProps } from "./types"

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
  const [blotterTab, setBlotterTab] = React.useState<"positions" | "orders" | "history">("positions")

  const [marginMode, setMarginMode] = React.useState<"Isolated" | "Cross">("Isolated")
  const [side, setSide] = React.useState<"LONG" | "SHORT">("LONG")
  const [orderType, setOrderType] = React.useState<"Market" | "Limit">("Market")
  const [leverage, setLeverage] = React.useState<number>(10)
  const [limitPrice, setLimitPrice] = React.useState<string>("99650")
  const [orderAmountUsdt, setOrderAmountUsdt] = React.useState<string>("2500")
  const [enableTpSl, setEnableTpSl] = React.useState(false)
  const [tpPrice, setTpPrice] = React.useState("")
  const [slPrice, setSlPrice] = React.useState("")

  const [availableUsdt, setAvailableUsdt] = React.useState<number>(42500)
  const [positions, setPositions] = React.useState<OpenPosition[]>(INITIAL_POSITIONS)
  const [openOrders, setOpenOrders] = React.useState<OpenOrder[]>(INITIAL_ORDERS)
  const [tradeHistory, setTradeHistory] = React.useState<TradeFill[]>(INITIAL_FILLS)
  const [transfers, setTransfers] = React.useState<WalletTransfer[]>([
    { id: "tr-1", type: "Deposit", asset: "USDT", amount: 50000, time: "Today 07:30", status: "Settled" },
  ])
  const [toastMessage, setToastMessage] = React.useState<string | null>(null)

  const [marketSearch, setMarketSearch] = React.useState("")
  const [marketCategory, setMarketCategory] = React.useState<string>("All")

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

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault()
    const parsedAmount = Math.max(0, Number(orderAmountUsdt) || 0)
    const parsedPrice =
      orderType === "Limit"
        ? Math.max(0.001, Number(limitPrice) || currentMarkPrice)
        : currentMarkPrice
    const requiredMargin = parsedAmount / leverage
    if (parsedAmount <= 0 || requiredMargin > availableUsdt) return

    const timeLabel = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    })

    if (orderType === "Market") {
      setPositions((prev) => [
        {
          id: `pos-${Date.now()}`,
          symbol: market.id,
          side,
          marginMode,
          leverage,
          sizeUsdt: parsedAmount,
          entryPrice: currentMarkPrice,
          tp: enableTpSl && Number(tpPrice) > 0 ? Number(tpPrice) : undefined,
          sl: enableTpSl && Number(slPrice) > 0 ? Number(slPrice) : undefined,
        },
        ...prev,
      ])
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
      showToast(`Opened ${side} ${market.id} ($${parsedAmount.toLocaleString()} @ ${leverage}x)`)
    } else {
      setOpenOrders((prev) => [
        {
          id: `ord-${Date.now()}`,
          symbol: market.id,
          side,
          type: "Limit",
          price: parsedPrice,
          sizeUsdt: parsedAmount,
          leverage,
          createdAt: timeLabel,
        },
        ...prev,
      ])
      setAvailableUsdt((prev) => Math.max(0, prev - requiredMargin))
      setBlotterTab("orders")
      showToast(`Placed Limit ${side} ${market.id} @ $${parsedPrice.toLocaleString()}`)
    }
  }

  const handleClosePosition = (pos: OpenPosition) => {
    const pnl = calcPositionPnl(pos)
    const mark = livePrices[pos.symbol] ?? pos.entryPrice
    setPositions((prev) => prev.filter((p) => p.id !== pos.id))
    setAvailableUsdt((prev) => prev + pos.sizeUsdt / pos.leverage + pnl)
    setTradeHistory((prev) => [
      {
        id: `fill-${Date.now()}`,
        symbol: pos.symbol,
        side: pos.side,
        price: mark,
        sizeUsdt: pos.sizeUsdt,
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" }),
        note: `Closed (${pnl >= 0 ? "+" : ""}$${pnl.toFixed(2)})`,
      },
      ...prev,
    ])
    showToast(`Closed ${pos.symbol} ${pos.side} (${pnl >= 0 ? "+" : ""}$${pnl.toFixed(2)})`)
  }

  const handleCancelOrder = (ord: OpenOrder) => {
    setOpenOrders((prev) => prev.filter((o) => o.id !== ord.id))
    setAvailableUsdt((prev) => prev + ord.sizeUsdt / ord.leverage)
    showToast(`Cancelled Limit ${ord.side} order on ${ord.symbol}`)
  }

  const handleSimulateTransfer = (type: "Deposit" | "Withdraw", amount: number) => {
    if (type === "Withdraw" && amount > availableUsdt) return
    setAvailableUsdt((prev) => (type === "Deposit" ? prev + amount : prev - amount))
    setTransfers((prev) => [
      { id: `tr-${Date.now()}`, type, asset: "USDT", amount, time: "Just now", status: "Settled" },
      ...prev,
    ])
    showToast(`${type}ed $${amount.toLocaleString()} USDT`)
  }

  const handleCreateDeskKey = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newKeyLabel.trim()) return
    const rand = Math.random().toString(16).slice(2, 6)
    setDeskKeys((prev) => [
      { id: `dk-${Date.now()}`, label: newKeyLabel.trim(), key: `ethp_live_${rand}f...${rand}`, permission: "Read + Trade", ipWhitelist: "0.0.0.0/0" },
      ...prev,
    ])
    setNewKeyLabel("")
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
      {mobileNavOpen && (
        <div className="fixed inset-0 z-20 bg-black/40 lg:hidden" onClick={() => setMobileNavOpen(false)} />
      )}

      {/* Left Exchange Rail */}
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
            <div className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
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

        <div className="border-t border-border p-3">
          <div className="rounded-xl border border-border bg-background p-2.5 text-[11px]">
            <div className="text-muted-foreground">Account Equity</div>
            <div className="mt-0.5 font-mono text-sm font-bold">
              ${totalEquity.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </div>
            <div
              className={cn(
                "mt-0.5 font-mono text-[10px]",
                totalUnrealizedPnl >= 0 ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400"
              )}
            >
              uPnL: {totalUnrealizedPnl >= 0 ? "+" : ""}${totalUnrealizedPnl.toFixed(2)}
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-card px-3 sm:px-4 py-2.5">
          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              aria-label="Open exchange menu"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-background hover:bg-accent lg:hidden cursor-pointer"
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
                    m.id === market.id ? "bg-background text-foreground shadow-2xs" : "text-muted-foreground hover:text-foreground"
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
                    isPositive ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400"
                  )}
                >
                  ${currentMarkPrice.toLocaleString(undefined, { minimumFractionDigits: currentMarkPrice < 10 ? 3 : 2 })}
                </div>
                <div className="flex items-center gap-1 text-[10px] font-mono">
                  {isPositive ? <ArrowUpRight className="h-3 w-3 text-emerald-500" /> : <ArrowDownRight className="h-3 w-3 text-rose-500" />}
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
                <div className="font-mono text-[11px] font-medium text-emerald-600 dark:text-emerald-400">{market.fundingRate}</div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setLiveFeed((v) => !v)}
              className={cn(
                "inline-flex h-8 items-center gap-1.5 rounded-xl border px-2.5 text-[11px] font-medium cursor-pointer",
                liveFeed ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" : "border-border bg-background text-muted-foreground"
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

        {toastMessage && (
          <div className="flex items-center justify-between border-b border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-xs text-emerald-700 dark:text-emerald-300">
            <div className="flex items-center gap-1.5 font-medium">
              <CheckCircle2 className="h-3.5 w-3.5" />
              <span>{toastMessage}</span>
            </div>
            <button type="button" onClick={() => setToastMessage(null)} aria-label="Dismiss notification" className="cursor-pointer">
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        )}

        {activeView === "trade" && (
          <TradeTerminalView
            market={market}
            currentMarkPrice={currentMarkPrice}
            livePrices={livePrices}
            chartTab={chartTab}
            bookTab={bookTab}
            blotterTab={blotterTab}
            marginMode={marginMode}
            side={side}
            orderType={orderType}
            leverage={leverage}
            maxLeverageCap={maxLeverageCap}
            limitPrice={limitPrice}
            orderAmountUsdt={orderAmountUsdt}
            enableTpSl={enableTpSl}
            tpPrice={tpPrice}
            slPrice={slPrice}
            availableUsdt={availableUsdt}
            positions={positions}
            openOrders={openOrders}
            tradeHistory={tradeHistory}
            calcPositionPnl={calcPositionPnl}
            onChartTabChange={setChartTab}
            onBookTabChange={setBookTab}
            onBlotterTabChange={setBlotterTab}
            onMarginModeChange={setMarginMode}
            onSideChange={setSide}
            onOrderTypeChange={setOrderType}
            onLeverageChange={setLeverage}
            onLimitPriceChange={setLimitPrice}
            onOrderAmountChange={setOrderAmountUsdt}
            onToggleTpSl={setEnableTpSl}
            onTpPriceChange={setTpPrice}
            onSlPriceChange={setSlPrice}
            onApplyQuickPct={(pct) => setOrderAmountUsdt(String(Math.floor(availableUsdt * leverage * (pct / 100))))}
            onPlaceOrder={handlePlaceOrder}
            onClosePosition={handleClosePosition}
            onCancelOrder={handleCancelOrder}
            onCancelAllOrders={() => {
              const refund = openOrders.reduce((s, o) => s + o.sizeUsdt / o.leverage, 0)
              setOpenOrders([])
              setAvailableUsdt((p) => p + refund)
              showToast("Cancelled all open limit orders")
            }}
          />
        )}

        {activeView === "markets" && (
          <MarketsView
            livePrices={livePrices}
            favorites={favorites}
            marketCategory={marketCategory}
            marketSearch={marketSearch}
            onCategoryChange={setMarketCategory}
            onSearchChange={setMarketSearch}
            onToggleFavorite={(id) =>
              setFavorites((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
            }
            onSelectMarket={handleSelectMarket}
          />
        )}

        {activeView === "portfolio" && (
          <PortfolioView
            totalEquity={totalEquity}
            lockedMargin={lockedMargin}
            availableUsdt={availableUsdt}
            totalUnrealizedPnl={totalUnrealizedPnl}
            positionsCount={positions.length}
            transfers={transfers}
            onSimulateTransfer={handleSimulateTransfer}
          />
        )}

        {activeView === "risk" && (
          <RiskApiView
            maxLeverageCap={maxLeverageCap}
            dailyLossLimit={dailyLossLimit}
            adlProtection={adlProtection}
            deskKeys={deskKeys}
            newKeyLabel={newKeyLabel}
            copiedKeyId={copiedKeyId}
            onMaxLeverageCapChange={(cap) => {
              setMaxLeverageCap(cap)
              if (leverage > cap) setLeverage(cap)
            }}
            onDailyLossLimitChange={setDailyLossLimit}
            onToggleAdl={setAdlProtection}
            onNewKeyLabelChange={setNewKeyLabel}
            onCreateDeskKey={handleCreateDeskKey}
            onCopyKey={(id, key) => {
              navigator.clipboard?.writeText(key).catch(() => {})
              setCopiedKeyId(id)
              window.setTimeout(() => setCopiedKeyId(null), 1500)
            }}
            onRevokeKey={(id) => setDeskKeys((p) => p.filter((x) => x.id !== id))}
          />
        )}
      </div>
    </div>
  )
}
