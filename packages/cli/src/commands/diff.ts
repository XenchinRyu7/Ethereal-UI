import fs from "node:fs/promises"
import path from "node:path"
import { c } from "../constants"
import { discoverInstalledSlugs, fileExists, loadConfig } from "../lib/config"
import { computeLineDiff } from "../lib/diff-utils"
import { fetchComponentSource } from "../lib/registry"
import { printBanner } from "./help"

export async function handleDiff(cwd: string, args: string[]) {
  printBanner()
  const config = await loadConfig(cwd)

  let targetDir = config.componentsDir
  let verbose = false
  const requestedSlugs: string[] = []

  for (let i = 0; i < args.length; i++) {
    const arg = args[i]
    if (arg === "--verbose" || arg === "-V") {
      verbose = true
    } else if (arg === "--dir" || arg === "-d") {
      if (args[i + 1]) {
        targetDir = args[i + 1]
        i++
      }
    } else if (!arg.startsWith("-")) {
      requestedSlugs.push(arg.toLowerCase())
    }
  }

  const absTargetDir = path.join(cwd, targetDir)
  const slugs =
    requestedSlugs.length > 0
      ? requestedSlugs
      : await discoverInstalledSlugs(absTargetDir)

  if (slugs.length === 0) {
    console.log(
      `${c.yellow}⚠ No installed components found in ${c.bold}${targetDir}${c.reset}.${c.reset}`
    )
    console.log(
      `${c.dim}  Run "npx @etherealui/cli add button" first to install components.${c.reset}\n`
    )
    return
  }

  console.log(
    `Comparing ${c.bold}${slugs.length}${c.reset} component(s) in ${c.cyan}${targetDir}${c.reset} against upstream registry...\n`
  )

  let outdatedCount = 0

  for (const slug of slugs) {
    const localFilePath = path.join(absTargetDir, `${slug}.tsx`)
    if (!(await fileExists(localFilePath))) {
      console.log(
        `  ${c.yellow}?${c.reset} ${c.bold}${slug.padEnd(22)}${c.reset} ${c.dim}not installed locally${c.reset}`
      )
      continue
    }

    try {
      const localContent = await fs.readFile(localFilePath, "utf-8")
      const { content: remoteContent } = await fetchComponentSource(
        slug,
        config.registryUrl
      )
      const diff = computeLineDiff(localContent, remoteContent)

      if (diff.identical) {
        console.log(
          `  ${c.green}✔${c.reset} ${c.bold}${slug.padEnd(22)}${c.reset} ${c.dim}up-to-date${c.reset}`
        )
      } else {
        outdatedCount++
        console.log(
          `  ${c.yellow}Δ${c.reset} ${c.bold}${slug.padEnd(22)}${c.reset} ${c.green}+${diff.added}${c.reset} / ${c.red}-${diff.removed}${c.reset} lines differ`
        )
        if (verbose && diff.previewLines.length > 0) {
          for (const line of diff.previewLines) {
            const color = line.startsWith("+") ? c.green : c.red
            console.log(`      ${color}${line}${c.reset}`)
          }
        }
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err)
      console.log(
        `  ${c.red}✖${c.reset} ${c.bold}${slug.padEnd(22)}${c.reset} ${c.dim}${message}${c.reset}`
      )
    }
  }

  if (outdatedCount > 0) {
    console.log(
      `\n${c.yellow}${outdatedCount} component(s) have upstream changes.${c.reset} Run ${c.cyan}npx @etherealui/cli update --all${c.reset} to sync.\n`
    )
  } else {
    console.log(`\n${c.green}✔ All checked components are up-to-date!${c.reset}\n`)
  }
}
