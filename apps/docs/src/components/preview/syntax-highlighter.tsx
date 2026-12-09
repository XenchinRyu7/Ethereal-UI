import * as React from "react"
import { Copy, Check, FileCode2 } from "lucide-react"

const KEYWORDS = new Set([
  "import",
  "from",
  "export",
  "default",
  "function",
  "return",
  "const",
  "let",
  "var",
  "type",
  "interface",
  "async",
  "await",
  "true",
  "false",
  "null",
  "undefined",
])

const highlightTsxLine = (line: string): React.ReactNode[] => {
  if (line.trim().startsWith("//")) {
    return [
      <span key="comment" className="text-zinc-400 dark:text-zinc-500 italic">
        {line}
      </span>,
    ]
  }

  const tokenRegex =
    /("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`|<\/?[A-Za-z0-9_.]+|\b[A-Za-z_][A-Za-z0-9_]*(?=\s*=)|\b[A-Za-z_][A-Za-z0-9_]*\b|[{}()[\].,:;+-=*/>]+)/g

  const nodes: React.ReactNode[] = []
  let lastIndex = 0
  let match: RegExpExecArray | null

  while ((match = tokenRegex.exec(line)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(line.slice(lastIndex, match.index))
    }

    const token = match[0]
    const key = `${match.index}-${token}`

    if (
      (token.startsWith('"') && token.endsWith('"')) ||
      (token.startsWith("'") && token.endsWith("'")) ||
      (token.startsWith("`") && token.endsWith("`"))
    ) {
      nodes.push(
        <span key={key} className="text-emerald-600 dark:text-emerald-400">
          {token}
        </span>
      )
    } else if (token.startsWith("</") || token.startsWith("<")) {
      const tagName = token.replace(/^<\/?/, "")
      const isComponent = /^[A-Z]/.test(tagName)
      const bracket = token.startsWith("</") ? "</" : "<"
      nodes.push(
        <span key={key}>
          <span className="text-zinc-400 dark:text-zinc-500">{bracket}</span>
          <span
            className={
              isComponent
                ? "text-blue-600 dark:text-sky-400 font-medium"
                : "text-indigo-600 dark:text-indigo-400"
            }
          >
            {tagName}
          </span>
        </span>
      )
    } else if (KEYWORDS.has(token)) {
      nodes.push(
        <span key={key} className="text-rose-600 dark:text-rose-400 font-medium">
          {token}
        </span>
      )
    } else if (
      line.slice(match.index + token.length).trimStart().startsWith("=") &&
      !line.slice(0, match.index).trimEnd().endsWith("const") &&
      !line.slice(0, match.index).trimEnd().endsWith("let")
    ) {
      nodes.push(
        <span key={key} className="text-violet-600 dark:text-violet-400">
          {token}
        </span>
      )
    } else if (/^[A-Z][A-Za-z0-9_]*$/.test(token)) {
      nodes.push(
        <span key={key} className="text-blue-600 dark:text-sky-400">
          {token}
        </span>
      )
    } else if (/^[{}()[\].,:;+-=*/>]+$/.test(token)) {
      nodes.push(
        <span key={key} className="text-zinc-400 dark:text-zinc-500">
          {token}
        </span>
      )
    } else {
      nodes.push(
        <span key={key} className="text-zinc-800 dark:text-zinc-200">
          {token}
        </span>
      )
    }

    lastIndex = tokenRegex.lastIndex
  }

  if (lastIndex < line.length) {
    nodes.push(line.slice(lastIndex))
  }

  return nodes
}

export const SyntaxHighlightedCodeBox: React.FC<{
  code: string
  filename?: string
}> = ({ code, filename }) => {
  const [copied, setCopied] = React.useState(false)
  const lines = code.trim().split("\n")

  return (
    <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
      <div className="flex items-center justify-between border-b border-zinc-200 bg-zinc-50/80 px-4 py-2 dark:border-zinc-800 dark:bg-zinc-900/60">
        <div className="flex items-center gap-2">
          <FileCode2 className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
          <span className="font-mono text-[11px] font-medium text-zinc-600 dark:text-zinc-300">
            {filename || "example.tsx"}
          </span>
        </div>
        <button
          type="button"
          onClick={() => {
            navigator.clipboard?.writeText(code)
            setCopied(true)
            setTimeout(() => setCopied(false), 1800)
          }}
          className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-2.5 py-1 text-[11px] font-medium text-zinc-600 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700 cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="h-3 w-3 text-emerald-500" />
              <span className="text-emerald-600 dark:text-emerald-400">Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3 w-3" />
              <span>Copy code</span>
            </>
          )}
        </button>
      </div>
      <div className="overflow-x-auto p-4">
        <pre className="font-mono text-xs leading-6">
          <code>
            {lines.map((line, idx) => (
              <div key={idx} className="table-row">
                <span className="table-cell select-none pr-4 text-right text-[11px] text-zinc-300 dark:text-zinc-600">
                  {idx + 1}
                </span>
                <span className="table-cell whitespace-pre">
                  {highlightTsxLine(line)}
                </span>
              </div>
            ))}
          </code>
        </pre>
      </div>
    </div>
  )
}
