export interface LineDiffSummary {
  identical: boolean
  added: number
  removed: number
  previewLines: string[]
}

export function normalizeLineEndings(input: string): string {
  return input.replace(/\r\n/g, "\n").trimEnd()
}

/**
 * Computes a lightweight line-based diff summary between a local component file
 * and its upstream Ethereal UI registry source.
 */
export function computeLineDiff(
  localContent: string,
  remoteContent: string,
  maxPreviewLines = 24
): LineDiffSummary {
  const normLocal = normalizeLineEndings(localContent)
  const normRemote = normalizeLineEndings(remoteContent)

  if (normLocal === normRemote) {
    return { identical: true, added: 0, removed: 0, previewLines: [] }
  }

  const localLines = normLocal.split("\n")
  const remoteLines = normRemote.split("\n")
  const localSet = new Map<string, number>()
  const remoteSet = new Map<string, number>()

  for (const line of localLines) {
    localSet.set(line, (localSet.get(line) ?? 0) + 1)
  }
  for (const line of remoteLines) {
    remoteSet.set(line, (remoteSet.get(line) ?? 0) + 1)
  }

  let added = 0
  let removed = 0
  const previewLines: string[] = []

  const maxLen = Math.max(localLines.length, remoteLines.length)
  for (let i = 0; i < maxLen; i++) {
    const l = localLines[i]
    const r = remoteLines[i]
    if (l === r) continue

    if (l !== undefined && (remoteSet.get(l) ?? 0) === 0) {
      removed++
      if (previewLines.length < maxPreviewLines) {
        previewLines.push(`- L${i + 1}: ${l}`)
      }
    }
    if (r !== undefined && (localSet.get(r) ?? 0) === 0) {
      added++
      if (previewLines.length < maxPreviewLines) {
        previewLines.push(`+ L${i + 1}: ${r}`)
      }
    }
  }

  // Fallback when lines were only reordered/duplicated
  if (added === 0 && removed === 0) {
    added = Math.max(0, remoteLines.length - localLines.length)
    removed = Math.max(0, localLines.length - remoteLines.length)
    if (added === 0 && removed === 0) {
      added = 1
      removed = 1
    }
  }

  return { identical: false, added, removed, previewLines }
}
