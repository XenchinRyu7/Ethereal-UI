import fs from "node:fs/promises"
import path from "node:path"
import { c } from "../constants"
import { ensureCnUtility, loadConfig } from "../lib/config"
import { printBanner } from "./help"

export async function handleInit(cwd: string) {
  printBanner()
  const configPath = path.join(cwd, "ethereal.json")
  const config = await loadConfig(cwd)

  await fs.writeFile(configPath, JSON.stringify(config, null, 2) + "\n", "utf-8")
  const cnPath = await ensureCnUtility(cwd, config.utilsDir)

  console.log(`${c.green}✔${c.reset} Created ${c.bold}ethereal.json${c.reset}`)
  console.log(
    `${c.green}✔${c.reset} Created utility helper ${c.bold}${path.relative(cwd, cnPath)}${c.reset}\n`
  )
  console.log(`${c.bold}Next steps:${c.reset}`)
  console.log(
    `  1. Install peer utilities: ${c.cyan}pnpm add @etherealui/react clsx tailwind-merge lucide-react class-variance-authority${c.reset}`
  )
  console.log(
    `  2. Add components:         ${c.cyan}npx @etherealui/cli@latest add avatar button stat-card${c.reset}\n`
  )
}
