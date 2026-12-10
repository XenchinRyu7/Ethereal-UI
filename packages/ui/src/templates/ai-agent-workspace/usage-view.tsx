import * as React from "react"
import { Check, Copy, KeyRound } from "lucide-react"
import type { ApiKeyEntry } from "./types"

export interface UsageViewProps {
  apiKeys: ApiKeyEntry[]
  newKeyName: string
  copiedKeyId: string | null
  onNewKeyNameChange: (val: string) => void
  onGenerateKey: (e: React.FormEvent) => void
  onCopyKey: (id: string, prefix: string) => void
  onRevokeKey: (id: string) => void
}

export const UsageView: React.FC<UsageViewProps> = ({
  apiKeys,
  newKeyName,
  copiedKeyId,
  onNewKeyNameChange,
  onGenerateKey,
  onCopyKey,
  onRevokeKey,
}) => (
  <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
      <div className="rounded-2xl border border-border bg-card p-4">
        <div className="text-[11px] text-muted-foreground">Monthly Token Spend</div>
        <div className="mt-1 font-mono text-2xl font-bold">$418.60</div>
        <div className="mt-1 text-[11px] text-emerald-600 dark:text-emerald-400">
          -14.2% vs last cycle (prompt caching)
        </div>
      </div>
      <div className="rounded-2xl border border-border bg-card p-4">
        <div className="text-[11px] text-muted-foreground">Total Requests (30d)</div>
        <div className="mt-1 font-mono text-2xl font-bold">142,890</div>
        <div className="mt-1 text-[11px] text-muted-foreground">
          99.94% success · 312ms median latency
        </div>
      </div>
      <div className="rounded-2xl border border-border bg-card p-4">
        <div className="text-[11px] text-muted-foreground">Prompt Cache Hit Rate</div>
        <div className="mt-1 font-mono text-2xl font-bold">91.4%</div>
        <div className="mt-1 text-[11px] text-emerald-600 dark:text-emerald-400">
          Saved $186.40 this month
        </div>
      </div>
    </div>

    <div className="rounded-2xl border border-border bg-card p-4 space-y-3">
      <h3 className="text-sm font-semibold">Workspace API Keys</h3>
      <form onSubmit={onGenerateKey} className="flex flex-col sm:flex-row gap-2">
        <input
          type="text"
          value={newKeyName}
          onChange={(e) => onNewKeyNameChange(e.target.value)}
          placeholder="Key label (e.g., Staging Copilot Service)..."
          className="h-9 flex-1 rounded-xl border border-border bg-background px-3 text-xs focus:border-ring focus:outline-none"
        />
        <button
          type="submit"
          disabled={!newKeyName.trim()}
          className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl bg-primary px-4 text-xs font-medium text-primary-foreground hover:opacity-90 disabled:opacity-40 cursor-pointer"
        >
          <KeyRound className="h-3.5 w-3.5" />
          Create Key
        </button>
      </form>

      <div className="divide-y divide-border rounded-xl border border-border bg-background">
        {apiKeys.map((k) => (
          <div
            key={k.id}
            className="flex flex-wrap items-center justify-between gap-2 p-3 text-xs"
          >
            <div>
              <div className="font-semibold">{k.name}</div>
              <div className="font-mono text-[11px] text-muted-foreground">
                {k.prefix} · {k.scope} · Last used {k.lastUsed}
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => onCopyKey(k.id, k.prefix)}
                className="inline-flex h-7 items-center gap-1 rounded-lg border border-border bg-card px-2 text-[11px] hover:bg-accent cursor-pointer"
              >
                {copiedKeyId === k.id ? (
                  <Check className="h-3 w-3 text-emerald-500" />
                ) : (
                  <Copy className="h-3 w-3" />
                )}
                {copiedKeyId === k.id ? "Copied" : "Copy"}
              </button>
              <button
                type="button"
                onClick={() => onRevokeKey(k.id)}
                className="inline-flex h-7 items-center rounded-lg border border-border bg-card px-2 text-[11px] text-rose-600 hover:bg-rose-500/10 dark:text-rose-400 cursor-pointer"
              >
                Revoke
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
)
