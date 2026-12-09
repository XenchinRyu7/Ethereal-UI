import * as React from "react"
import { ArrowDownLeft, ArrowUpRight } from "lucide-react"
import { cn } from "../../utils/cn"
import type { WalletTransfer } from "./types"

export interface PortfolioViewProps {
  totalEquity: number
  lockedMargin: number
  availableUsdt: number
  totalUnrealizedPnl: number
  positionsCount: number
  transfers: WalletTransfer[]
  onSimulateTransfer: (type: "Deposit" | "Withdraw", amount: number) => void
}

export const PortfolioView: React.FC<PortfolioViewProps> = ({
  totalEquity,
  lockedMargin,
  availableUsdt,
  totalUnrealizedPnl,
  positionsCount,
  transfers,
  onSimulateTransfer,
}) => (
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
          Across {positionsCount} active contracts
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
          onClick={() => onSimulateTransfer("Deposit", 10000)}
          className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 text-xs font-semibold text-white hover:opacity-90 cursor-pointer"
        >
          <ArrowDownLeft className="h-3.5 w-3.5" />
          Deposit +$10,000
        </button>
        <button
          type="button"
          disabled={availableUsdt < 5000}
          onClick={() => onSimulateTransfer("Withdraw", 5000)}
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
)
