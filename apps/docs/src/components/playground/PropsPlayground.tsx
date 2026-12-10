import * as React from "react"
import { RotateCcw, SlidersHorizontal } from "lucide-react"
import { cn } from "@etherealui/react"
import { SyntaxHighlightedCodeBox } from "../preview/syntax-highlighter"
import { PLAYGROUND_SPECS } from "./specs"
import type { ControlValue } from "./types"

export interface PropsPlaygroundProps {
  slug: string
}

export const PropsPlayground: React.FC<PropsPlaygroundProps> = ({ slug }) => {
  const spec = PLAYGROUND_SPECS[slug]
  const [values, setValues] = React.useState<Record<string, ControlValue>>(
    () => (spec ? { ...spec.defaultValues } : {})
  )

  React.useEffect(() => {
    if (spec) setValues({ ...spec.defaultValues })
  }, [slug, spec])

  if (!spec) return null

  const updateValue = (name: string, nextVal: ControlValue) => {
    setValues((prev) => ({ ...prev, [name]: nextVal }))
  }

  const liveCode = spec.generateCode(values)

  return (
    <section id="playground" className="space-y-4 scroll-mt-20">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="flex items-center gap-2 text-lg font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
            <SlidersHorizontal className="h-4 w-4 text-primary" />
            Interactive Props Playground
          </h2>
          <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">
            Tweak props live to test variants, sizes, and states — the TSX snippet updates automatically.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setValues({ ...spec.defaultValues })}
          className="inline-flex h-8 items-center gap-1.5 rounded-xl border border-border bg-card px-3 text-xs font-medium text-foreground hover:bg-accent transition-colors cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset
        </button>
      </div>

      {/* Live Preview + Controls Grid */}
      <div className="grid grid-cols-1 overflow-hidden rounded-2xl border border-border bg-card shadow-2xs lg:grid-cols-12">
        {/* Live Stage */}
        <div className="flex min-h-[220px] items-center justify-center bg-background/60 p-6 sm:p-10 lg:col-span-7 border-b border-border lg:border-b-0 lg:border-r">
          {spec.render(values)}
        </div>

        {/* Controls Panel */}
        <div className="space-y-3.5 p-4 sm:p-5 lg:col-span-5">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            {spec.componentName} Props
          </div>

          <div className="space-y-3">
            {spec.controls.map((ctrl) => {
              const current = values[ctrl.name]

              if (ctrl.type === "boolean") {
                const checked = Boolean(current)
                return (
                  <label
                    key={ctrl.name}
                    className="flex items-center justify-between rounded-xl border border-border bg-background px-3 py-2 text-xs cursor-pointer"
                  >
                    <span className="font-medium text-foreground">{ctrl.label}</span>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={checked}
                      onClick={() => updateValue(ctrl.name, !checked)}
                      className={cn(
                        "relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors cursor-pointer",
                        checked ? "bg-primary" : "bg-muted"
                      )}
                    >
                      <span
                        className={cn(
                          "inline-block h-3.5 w-3.5 rounded-full bg-white shadow-2xs transition-transform",
                          checked ? "translate-x-4.5" : "translate-x-1"
                        )}
                      />
                    </button>
                  </label>
                )
              }

              if (ctrl.type === "select") {
                return (
                  <div key={ctrl.name} className="space-y-1.5">
                    <div className="text-[11px] font-medium text-muted-foreground">
                      {ctrl.label}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {ctrl.options.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => updateValue(ctrl.name, opt)}
                          className={cn(
                            "rounded-lg border px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer",
                            current === opt
                              ? "border-primary bg-primary/10 text-primary"
                              : "border-border bg-background text-muted-foreground hover:text-foreground"
                          )}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                )
              }

              if (ctrl.type === "number") {
                return (
                  <div key={ctrl.name} className="space-y-1.5">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="font-medium text-muted-foreground">{ctrl.label}</span>
                      <span className="font-mono font-semibold text-foreground">
                        {Number(current)}
                      </span>
                    </div>
                    <input
                      type="range"
                      min={ctrl.min}
                      max={ctrl.max}
                      step={ctrl.step ?? 1}
                      value={Number(current)}
                      onChange={(e) => updateValue(ctrl.name, Number(e.target.value))}
                      className="w-full accent-primary cursor-pointer"
                    />
                  </div>
                )
              }

              return (
                <div key={ctrl.name} className="space-y-1">
                  <label className="text-[11px] font-medium text-muted-foreground">
                    {ctrl.label}
                  </label>
                  <input
                    type="text"
                    value={String(current ?? "")}
                    placeholder={ctrl.placeholder}
                    onChange={(e) => updateValue(ctrl.name, e.target.value)}
                    className="h-8 w-full rounded-lg border border-border bg-background px-2.5 text-xs text-foreground focus:border-ring focus:outline-none"
                  />
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Live Auto-Generated Code */}
      <SyntaxHighlightedCodeBox code={liveCode} filename={`${slug}-playground.tsx`} />
    </section>
  )
}
