import * as React from "react"
import { Eye, Code2, Copy, Check, ChevronDown, Terminal, FileCode2, ExternalLink } from "lucide-react"
import {
  cn,
} from "@etherealui/react"
import type { RegistryVariantSection } from "../data/registry-catalog"
import { LiveDemoRenderer } from "./preview/live-demo-renderer"
import { SyntaxHighlightedCodeBox } from "./preview/syntax-highlighter"
import { PropsPlayground } from "./playground/PropsPlayground"

export { LiveDemoRenderer, SyntaxHighlightedCodeBox }

export interface PreviewBoxProps {
  slug: string
  code: string
  sectionId?: string
  showCopyPage?: boolean
}

export const PreviewCanvas: React.FC<PreviewBoxProps & { title?: string; description?: string; badge?: string; sourceFile?: string }> = ({
  slug,
  code,
  sectionId,
  showCopyPage = true,
}) => {
  const [tab, setTab] = React.useState<"preview" | "code">("preview")
  const [copyMenuOpen, setCopyMenuOpen] = React.useState(false)
  const [copiedType, setCopiedType] = React.useState<"code" | "cli" | null>(null)
  const copyMenuRef = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (copyMenuRef.current && !copyMenuRef.current.contains(e.target as Node)) {
        setCopyMenuOpen(false)
      }
    }
    if (copyMenuOpen) {
      document.addEventListener("mousedown", handleClickOutside)
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [copyMenuOpen])

  return (
    <div className="space-y-3">
      {/* Top Controls Row (Exact BoardUI style) */}
      <div className="flex items-center justify-between">
        <div className="inline-flex items-center rounded-xl bg-zinc-100 p-1 dark:bg-zinc-900 border border-zinc-200/70 dark:border-zinc-800">
          <button
            type="button"
            onClick={() => setTab("preview")}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-lg px-3 py-1 text-xs font-medium transition-all cursor-pointer",
              tab === "preview"
                ? "bg-white text-zinc-900 shadow-2xs dark:bg-zinc-800 dark:text-zinc-100"
                : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200"
            )}
          >
            <Eye className="h-3.5 w-3.5" />
            Preview
          </button>
          <button
            type="button"
            onClick={() => setTab("code")}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-lg px-3 py-1 text-xs font-medium transition-all cursor-pointer",
              tab === "code"
                ? "bg-white text-zinc-900 shadow-2xs dark:bg-zinc-800 dark:text-zinc-100"
                : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200"
            )}
          >
            <Code2 className="h-3.5 w-3.5" />
            Code
          </button>
        </div>

        {showCopyPage && (
          <div ref={copyMenuRef} className="relative inline-flex items-center">
            <button
              type="button"
              onClick={() => setCopyMenuOpen((prev) => !prev)}
              aria-expanded={copyMenuOpen}
              aria-label="Copy code or CLI command"
              className={cn(
                "inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 shadow-2xs hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800 cursor-pointer transition-colors",
                copyMenuOpen && "bg-zinc-50 dark:bg-zinc-800 ring-2 ring-zinc-400/20"
              )}
            >
              {copiedType ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-500" />
                  <span className="text-emerald-600 dark:text-emerald-400 font-medium">
                    {copiedType === "code" ? "Copied Code" : "Copied CLI"}
                  </span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-zinc-400" />
                  <span>Copy</span>
                </>
              )}
              <ChevronDown
                className={cn(
                  "h-3.5 w-3.5 text-zinc-400 transition-transform duration-200",
                  copyMenuOpen && "rotate-180"
                )}
              />
            </button>

            {copyMenuOpen && (
              <div className="absolute right-0 top-full z-50 mt-1.5 w-60 rounded-xl border border-zinc-200 bg-white p-1.5 text-xs shadow-lg dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200">
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard?.writeText(code)
                    setCopiedType("code")
                    setCopyMenuOpen(false)
                    setTimeout(() => setCopiedType(null), 2000)
                  }}
                  className="flex w-full items-start gap-2.5 rounded-lg px-2.5 py-2 text-left hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer transition-colors"
                >
                  <Code2 className="mt-0.5 h-4 w-4 shrink-0 text-zinc-500 dark:text-zinc-400" />
                  <div className="flex flex-col">
                    <span className="font-medium text-zinc-900 dark:text-zinc-100">
                      Copy Code
                    </span>
                    <span className="text-[11px] text-zinc-500 dark:text-zinc-400">
                      React TSX component preview
                    </span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard?.writeText(`npx @etherealui/cli@latest add ${slug}`)
                    setCopiedType("cli")
                    setCopyMenuOpen(false)
                    setTimeout(() => setCopiedType(null), 2000)
                  }}
                  className="flex w-full items-start gap-2.5 rounded-lg px-2.5 py-2 text-left hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer transition-colors"
                >
                  <Terminal className="mt-0.5 h-4 w-4 shrink-0 text-zinc-500 dark:text-zinc-400" />
                  <div className="flex flex-col">
                    <span className="font-medium text-zinc-900 dark:text-zinc-100">
                      Copy CLI Command
                    </span>
                    <span className="font-mono text-[10px] text-zinc-500 dark:text-zinc-400">
                      npx @etherealui/cli add {slug}
                    </span>
                  </div>
                </button>

                <div className="my-1 border-t border-zinc-100 dark:border-zinc-800" />

                <a
                  href={`/registry/${slug}.json`}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setCopyMenuOpen(false)}
                  className="flex w-full items-start gap-2.5 rounded-lg px-2.5 py-2 text-left hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer transition-colors text-zinc-600 dark:text-zinc-300"
                >
                  <ExternalLink className="mt-0.5 h-4 w-4 shrink-0 text-zinc-400" />
                  <div className="flex flex-col">
                    <span className="font-medium text-zinc-900 dark:text-zinc-100">
                      View Registry JSON
                    </span>
                    <span className="text-[11px] text-zinc-500 dark:text-zinc-400">
                      Raw schema in new tab
                    </span>
                  </div>
                </a>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Main Rounded Preview / Code Box */}
      {tab === "preview" ? (
        <div
          className={cn(
            "w-full rounded-2xl border border-border bg-card/60 shadow-2xs",
            slug === "executive-analytics" ||
              slug === "control-tower" ||
              slug === "workspace-settings" ||
              slug === "ai-agent-workspace" ||
              slug === "fintech-trading-desk" ||
              slug === "crm-pipeline" ||
              slug.startsWith("template")
              ? "overflow-hidden p-0"
              : "flex min-h-[240px] sm:min-h-[260px] items-center justify-center-safe p-3.5 sm:p-8 overflow-x-auto"
          )}
        >
          <LiveDemoRenderer slug={slug} sectionId={sectionId} />
        </div>
      ) : (
        <SyntaxHighlightedCodeBox
          code={code}
          filename={`${slug}${sectionId ? `-${sectionId}` : ""}.tsx`}
        />
      )}
    </div>
  )
}

export interface BoardUIDocPageProps {
  slug?: string
  title?: string
  description?: string
  code?: string
  sourceFile?: string
  dependencies?: string[]
  sections?: RegistryVariantSection[]
  item?: {
    slug: string
    title: string
    description: string
    code: string
    sourceFile: string
    dependencies: string[]
    sections?: RegistryVariantSection[]
  }
}

export const BoardUIDocPage: React.FC<BoardUIDocPageProps> = ({
  slug: propSlug,
  code: propCode,
  sections: propSections,
  item,
}) => {
  const slug = propSlug || item?.slug || "component"
  const code = propCode || item?.code || ""
  const sections = propSections || item?.sections || []
  const [installTab, setInstallTab] = React.useState<"cli" | "manual">("cli")
  const [pkgManager, setPkgManager] = React.useState<"npm" | "pnpm" | "yarn">("npm")
  const [copiedCli, setCopiedCli] = React.useState(false)

  const cliCommandMap = {
    npm: `npx @etherealui/cli@latest add ${slug}`,
    pnpm: `pnpm dlx @etherealui/cli@latest add ${slug}`,
    yarn: `yarn dlx @etherealui/cli@latest add ${slug}`,
  }

  return (
    <div className="space-y-12">
      {/* 1. Primary Preview Section */}
      <section id="preview" className="scroll-mt-20">
        <PreviewCanvas slug={slug} code={code} showCopyPage={true} />
      </section>

      {/* 1b. Interactive Props Playground (when configured for this component) */}
      <PropsPlayground slug={slug} />

      {/* 2. Installation Section (Exact BoardUI style) */}
      <section id="installation" className="space-y-4 scroll-mt-20">
        <h2 className="text-lg font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
          Installation
        </h2>
        <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
          You can add this {slug.replace("-", " ")} component using our CLI or manually:
        </p>
        <p className="text-xs text-zinc-500 dark:text-zinc-400">
          Dark mode ready - this component follows Ethereal UI semantic tokens automatically.{" "}
          <a
            href="/docs/theming"
            className="text-blue-600 underline underline-offset-4 hover:text-blue-700 dark:text-blue-400"
          >
            Set up theme switching.
          </a>
        </p>

        {/* CLI / Manual Tabs */}
        <div className="border-b border-zinc-200 dark:border-zinc-800 flex items-center gap-6">
          <button
            type="button"
            onClick={() => setInstallTab("cli")}
            className={cn(
              "inline-flex items-center gap-2 border-b-2 pb-2.5 text-xs font-medium transition-colors cursor-pointer",
              installTab === "cli"
                ? "border-blue-600 text-blue-600 dark:border-blue-400 dark:text-blue-400"
                : "border-transparent text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200"
            )}
          >
            <Terminal className="h-3.5 w-3.5" />
            CLI
          </button>
          <button
            type="button"
            onClick={() => setInstallTab("manual")}
            className={cn(
              "inline-flex items-center gap-2 border-b-2 pb-2.5 text-xs font-medium transition-colors cursor-pointer",
              installTab === "manual"
                ? "border-blue-600 text-blue-600 dark:border-blue-400 dark:text-blue-400"
                : "border-transparent text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200"
            )}
          >
            <FileCode2 className="h-3.5 w-3.5" />
            Manual
          </button>
        </div>

        {installTab === "cli" ? (
          <div className="space-y-3 pt-1">
            <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
              The CLI copies the component source (with its internal dependencies) into your project and installs any required npm packages.
            </p>

            {/* Package Manager Box (npm / pnpm / yarn) */}
            <div className="overflow-hidden rounded-xl border border-zinc-200 bg-zinc-50/60 dark:border-zinc-800 dark:bg-zinc-900/60">
              <div className="flex items-center justify-between border-b border-zinc-200 px-3 py-2 dark:border-zinc-800">
                <div className="flex items-center gap-1">
                  {(["npm", "pnpm", "yarn"] as const).map((pm) => (
                    <button
                      key={pm}
                      type="button"
                      onClick={() => setPkgManager(pm)}
                      className={cn(
                        "rounded-md px-2.5 py-1 font-mono text-xs transition-colors cursor-pointer",
                        pkgManager === pm
                          ? "bg-white text-zinc-900 shadow-2xs font-medium dark:bg-zinc-800 dark:text-zinc-100"
                          : "text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200"
                      )}
                    >
                      {pm}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard?.writeText(cliCommandMap[pkgManager])
                    setCopiedCli(true)
                    setTimeout(() => setCopiedCli(false), 1800)
                  }}
                  className="rounded-md p-1.5 text-zinc-400 hover:bg-zinc-200/60 hover:text-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-zinc-200 cursor-pointer"
                  title="Copy command"
                >
                  {copiedCli ? (
                    <Check className="h-3.5 w-3.5 text-emerald-500" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>
              <div className="overflow-x-auto bg-white px-4 py-3.5 font-mono text-xs whitespace-nowrap dark:bg-zinc-950">
                <span className="text-rose-500 dark:text-rose-400">
                  {pkgManager === "npm" ? "npx" : `${pkgManager} dlx`}
                </span>{" "}
                <span className="text-blue-600 dark:text-blue-400">
                  @etherealui/cli@latest
                </span>{" "}
                <span className="text-zinc-700 dark:text-zinc-300">
                  add {slug}
                </span>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-4 pt-1">
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              1. Install <code className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-[11px] text-blue-600 dark:bg-zinc-800 dark:text-blue-400">@etherealui/react</code> from NPM or copy the component usage below into your project:
            </p>
            <div className="overflow-x-auto rounded-xl border border-zinc-200 bg-white px-4 py-3 font-mono text-xs whitespace-nowrap dark:border-zinc-800 dark:bg-zinc-950">
              <span className="text-rose-500 dark:text-rose-400">pnpm</span>{" "}
              <span className="text-zinc-700 dark:text-zinc-300">add</span>{" "}
              <span className="text-blue-600 dark:text-sky-400 font-medium">
                @etherealui/react
              </span>{" "}
              <span className="text-emerald-600 dark:text-emerald-400">
                lucide-react clsx tailwind-merge
              </span>
            </div>
            <SyntaxHighlightedCodeBox
              code={code}
              filename={`components/ui/${slug}.tsx`}
            />
          </div>
        )}
      </section>

      {/* 3. Variant Sub-Sections (Sizes, Initial tints, Photo, etc.) */}
      {sections.map((sec) => (
        <section key={sec.id} id={sec.id} className="space-y-3 scroll-mt-20">
          <h3 className="text-base font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
            {sec.title}
          </h3>
          <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">
            {sec.description}
          </p>
          <PreviewCanvas
            slug={slug}
            sectionId={sec.id}
            code={sec.code}
            showCopyPage={false}
          />
        </section>
      ))}
    </div>
  )
}
