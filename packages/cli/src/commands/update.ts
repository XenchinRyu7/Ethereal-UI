import fs from "node:fs/promises"
import path from "node:path"
import { c } from "../constants"
import { discoverInstalledSlugs, fileExists, loadConfig } from "../lib/config"
import { computeLineDiff } from "../lib/diff-utils"
import { fetchComponentSource } from "../lib/registry"
import { printBanner } from "./help"

export async function handleUpdate(cwd: string, args: string[]) {
  printBanner()
  const config = await loadConfig(cwd)

  let targetDir = config.componentsDir
  let updateAll = false
  const requestedSlugs: string[] = []

  for (let i = 0; i < args.length; i++) {
    const arg = args[i]
    if (arg === "--all" || arg === "-a") {
      updateAll = true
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
  const slugs = updateAll
    ? await discoverInstalledSlugs(absTargetDir)
    : requestedSlugs

  if (slugs.length === 0) {
    console.error(
      `${c.red}✖ Specify component slug(s) to update or pass --all (e.g. npx @etherealui/cli update --all).${c.reset}\n`
    )
    process.exit(1)
  }

  let updatedCount = 0
  const allDependencies = new Set<string>()

  for (const slug of slugs) {
    const localFilePath = path.join(absTargetDir, `${slug}.tsx`)
    try {
      const { content: remoteContent, dependencies } = await fetchComponentSource(
        slug,
        config.registryUrl
      )
      dependencies.forEach((dep) => allDependencies.add(dep))

      if (await fileExists(localFilePath)) {
        const localContent = await fs.readFile(localFilePath, "utf-8")
        const diff = computeLineDiff(localContent, remoteContent)
        if (diff.identical) {
          console.log(
            `  ${c.dim}–${c.reset} ${c.bold}${slug.padEnd(22)}${c.reset} ${c.dim}already up-to-date${c.reset}`
          )
          continue
        }
      }

      await fs.mkdir(absTargetDir, { recursive: true })
      await fs.writeFile(localFilePath, remoteContent, "utf-8")
      updatedCount++
      console.log(
        `  ${c.green}✔ Updated${c.reset} ${c.bold}${path.relative(cwd, localFilePath)}${c.reset}`
      )
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err)
      console.error(`  ${c.red}✖ Error updating "${slug}": ${message}${c.reset}`)
    }
  }

  console.log(`\n${c.green}✔ Updated ${updatedCount} component(s).${c.reset}`)
  if (updatedCount > 0 && allDependencies.size > 0) {
    console.log(
      `${c.bold}Ensure peer packages are installed:${c.reset}\n  ${c.cyan}pnpm add ${Array.from(allDependencies).join(" ")}${c.reset}\n`
    )
  } else {
    console.log("")
  }
}
