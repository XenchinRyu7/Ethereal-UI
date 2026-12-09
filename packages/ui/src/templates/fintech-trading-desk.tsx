import * as React from "react"
import { ArrowUpRight, Download, ShieldCheck } from "lucide-react"
import { AppShell, PageHeaderBar } from "../blocks/app-shell"
import { StatMetricCard } from "../blocks/stat-cards"
import { TransactionLedgerBlock } from "../blocks/transaction-ledger"
import {
  CandlestickChart,
  DEFAULT_TIMEFRAME_CANDLESTICKS,
} from "../charts/candlestick-chart"
import { DepthChart } from "../charts/depth-chart"
import { Button } from "../primitives/button"
import { cn } from "../utils/cn"

export interface FintechTradingDeskTemplateProps {
  workspaceName?: string
  className?: string
}

const MARKET_PAIRS = [
  { id: "BTC/USDT", title: "BTC/USDT Perpetual", volume: "$48.2M", spread: "0.02%" },
  { id: "ETH/USDT", title: "ETH/USDT Perpetual", volume: "$29.7M", spread: "0.03%" },
  { id: "SOL/USDT", title: "SOL/USDT Perpetual", volume: "$16.4M", spread: "0.05%" },
] as const

export const FintechTradingDeskTemplate: React.FC<FintechTradingDeskTemplateProps> = ({
  workspaceName = "Ethereal Prime",
  className,
}) => {
  const [selectedPairId, setSelectedPairId] = React.useState<string>("BTC/USDT")
  const activePair =
    MARKET_PAIRS.find((pair) => pair.id === selectedPairId) ?? MARKET_PAIRS[0]

  return (
    <AppShell
      workspaceName={workspaceName}
      planBadge="Institutional"
      breadcrumbs={["Treasury", "Markets", activePair.id]}
      className={cn("w-full", className)}
    >
      <div className="space-y-6">
        <PageHeaderBar
          title="Institutional Trading & Treasury Desk"
          subtitle="Real-time OHLCV execution feed, cumulative order-book depth, and multi-currency clearing ledger."
          badge="Live Market Feed"
          actions={
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center rounded-lg border border-border bg-muted/50 p-0.5">
                {MARKET_PAIRS.map((pair) => (
                  <button
                    key={pair.id}
                    type="button"
                    onClick={() => setSelectedPairId(pair.id)}
                    className={cn(
                      "rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer",
                      selectedPairId === pair.id
                        ? "bg-background text-foreground shadow-2xs"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {pair.id}
                  </button>
                ))}
              </div>
              <Button variant="outline" size="sm">
                <Download className="mr-1.5 h-3.5 w-3.5" />
                Export Ledger
              </Button>
              <Button variant="primary" size="sm">
                <ArrowUpRight className="mr-1.5 h-3.5 w-3.5" />
                New Wire
              </Button>
            </div>
          }
        />

        {/* Desk KPI Strip */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatMetricCard
            title="24h Desk Volume"
            value={activePair.volume}
            change="+14.2%"
            trend="up"
            accent="blue"
            sparkline={[30, 35, 33, 44, 49, 53, 61, 68]}
          />
          <StatMetricCard
            title="Net Treasury NAV"
            value="$142.8M"
            change="+3.8%"
            trend="up"
            accent="emerald"
            sparkline={[120, 124, 126, 130, 134, 137, 140, 143]}
          />
          <StatMetricCard
            title="Best Bid / Ask Spread"
            value={activePair.spread}
            change="-0.01%"
            trend="up"
            accent="indigo"
            sparkline={[7, 6, 6, 5, 4, 4, 3, 2]}
          />
          <StatMetricCard
            title="Clearing Settlement SLA"
            value="99.98%"
            change="+0.04%"
            trend="up"
            accent="amber"
            sparkline={[98, 99, 99, 99, 100, 100, 100, 100]}
          />
        </div>

        {/* Candlestick + Depth Charts */}
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
          <div className="xl:col-span-8">
            <CandlestickChart
              title={activePair.title}
              timeframeData={DEFAULT_TIMEFRAME_CANDLESTICKS}
            />
          </div>
          <div className="xl:col-span-4">
            <DepthChart />
          </div>
        </div>

        {/* Multi-Currency Settlement Ledger */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
              <ShieldCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              <span>Real-time ISO 20022 &amp; On-Chain Reconciliation Active</span>
            </div>
          </div>
          <TransactionLedgerBlock
            title="Desk Settlement & Liquidity Ledger"
            subtitle="Live wire transfers, stablecoin liquidity sweeps, and institutional counterparty clearing."
          />
        </div>
      </div>
    </AppShell>
  )
}
