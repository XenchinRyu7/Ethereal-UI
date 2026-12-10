import * as React from "react"
import { Check, Copy, KeyRound } from "lucide-react"
import { cn } from "../../utils/cn"
import type { DeskApiKey } from "./types"

export interface RiskApiViewProps {
  maxLeverageCap: number
  dailyLossLimit: number
  adlProtection: boolean
  deskKeys: DeskApiKey[]
  newKeyLabel: string
  copiedKeyId: string | null
  onMaxLeverageCapChange: (cap: number) => void
  onDailyLossLimitChange: (limit: number) => void
  onToggleAdl: (checked: boolean) => void
  onNewKeyLabelChange: (val: string) => void
  onCreateDeskKey: (e: React.FormEvent) => void
  onCopyKey: (id: string, key: string) => void
  onRevokeKey: (id: string) => void
}

export const RiskApiView: React.FC<RiskApiViewProps> = ({
  maxLeverageCap,
  dailyLossLimit,
  adlProtection,
  deskKeys,
  newKeyLabel,
  copiedKeyId,
  onMaxLeverageCapChange,
  onDailyLossLimitChange,
  onToggleAdl,
  onNewKeyLabelChange,
  onCreateDeskKey,
  onCopyKey,
  onRevokeKey,
}) => (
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
                onClick={() => onMaxLeverageCapChange(cap)}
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
            onChange={(e) => onDailyLossLimitChange(Number(e.target.value))}
            className="w-full"
          />
        </div>

        <label className="flex items-center justify-between rounded-xl border border-border bg-background p-3 text-xs cursor-pointer">
          <span>Auto-Deleverage (ADL) Alert Guard</span>
          <input
            type="checkbox"
            checked={adlProtection}
            onChange={(e) => onToggleAdl(e.target.checked)}
          />
        </label>
      </div>

      <div className="rounded-2xl border border-border bg-card p-4 space-y-3">
        <h3 className="text-sm font-semibold">Institutional Trading API Keys</h3>
        <form onSubmit={onCreateDeskKey} className="flex gap-2">
          <input
            type="text"
            value={newKeyLabel}
            onChange={(e) => onNewKeyLabelChange(e.target.value)}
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
            <div key={dk.id} className="flex items-center justify-between gap-2 p-3 text-xs">
              <div>
                <div className="font-semibold">{dk.label}</div>
                <div className="font-mono text-[10px] text-muted-foreground">
                  {dk.key} · {dk.permission}
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => onCopyKey(dk.id, dk.key)}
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
                  onClick={() => onRevokeKey(dk.id)}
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
)
