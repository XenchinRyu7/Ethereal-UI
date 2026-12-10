import fs from "node:fs/promises"
import path from "node:path"
import { c } from "../constants"
import { ensureCnUtility, fileExists, loadConfig } from "../lib/config"
import { fetchComponentSource } from "../lib/registry"
import { printBanner } from "./help"

export async function handleAdd(cwd: string, args: string[]) {
  printBanner()
  const config = await loadConfig(cwd)

  let targetDir = config.componentsDir
  let overwrite = false
  const slugs: string[] = []

  for (let i = 0; i < args.length; i++) {
    const arg = args[i]
    if (arg === "--overwrite" || arg === "-o") {
      overwrite = true
    } else if (arg === "--dir" || arg === "-d") {
      if (args[i + 1]) {
        targetDir = args[i + 1]
        i++
      }
    } else if (!arg.startsWith("-")) {
      slugs.push(arg.toLowerCase())
    }
  }

  if (slugs.length === 0) {
    console.error(
      `${c.red}✖ Please specify at least one component to add (e.g. npx @etherealui/cli add avatar).${c.reset}\n`
    )
    process.exit(1)
  }

  await ensureCnUtility(cwd, config.utilsDir)
  const absTargetDir = path.join(cwd, targetDir)
  await fs.mkdir(absTargetDir, { recursive: true })

  const allDependencies = new Set<string>(["clsx", "tailwind-merge"])

  for (const slug of slugs) {
    try {
      const { content, dependencies } = await fetchComponentSource(
        slug,
        config.registryUrl
      )
      dependencies.forEach((dep) => allDependencies.add(dep))

      const outFilePath = path.join(absTargetDir, `${slug}.tsx`)
      if ((await fileExists(outFilePath)) && !overwrite) {
        console.log(
          `${c.yellow}⚠ Skipped${c.reset} ${c.bold}${path.relative(cwd, outFilePath)}${c.reset} ${c.dim}(already exists, pass --overwrite to replace)${c.reset}`
        )
        continue
      }

      await fs.writeFile(outFilePath, content, "utf-8")
      console.log(
        `${c.green}✔ Added${c.reset} ${c.bold}${path.relative(cwd, outFilePath)}${c.reset}`
      )
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err)
      console.error(`${c.red}✖ Error adding "${slug}": ${message}${c.reset}`)
    }
  }

  console.log(
    `\n${c.bold}Required peer packages:${c.reset}\n  ${c.cyan}pnpm add ${Array.from(allDependencies).join(" ")}${c.reset}\n`
  )
}
