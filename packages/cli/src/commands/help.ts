import { CLI_VERSION, c } from "../constants"

export function printBanner() {
  console.log(
    `\n${c.bold}${c.blue}◆ Ethereal UI CLI${c.reset} ${c.dim}(@etherealui/cli v${CLI_VERSION})${c.reset}\n`
  )
}

export function printHelp() {
  printBanner()
  console.log(`${c.bold}Usage:${c.reset}`)
  console.log(`  npx @etherealui/cli@latest <command> [options]\n`)
  console.log(`${c.bold}Commands:${c.reset}`)
  console.log(
    `  ${c.cyan}init${c.reset}                  Initialize Ethereal UI config & cn() utility in your project`
  )
  console.log(
    `  ${c.cyan}add <slug...>${c.reset}         Add one or more components/blocks/charts to your project`
  )
  console.log(
    `  ${c.cyan}diff [slug...]${c.reset}        Compare local components against upstream registry updates`
  )
  console.log(
    `  ${c.cyan}update [slug...]${c.reset}      Update outdated local components (pass --all for all)`
  )
  console.log(
    `  ${c.cyan}theme add <name...>${c.reset}   Download OKLCH theme presets (e.g. cyberpunk, light-green)`
  )
  console.log(
    `  ${c.cyan}theme list [query]${c.reset}    Browse and search community OKLCH themes`
  )
  console.log(
    `  ${c.cyan}list${c.reset}                  List all 97+ available primitives, charts, blocks & templates\n`
  )
  console.log(`${c.bold}Options:${c.reset}`)
  console.log(
    `  ${c.dim}--dir <path>${c.reset}          Target directory (default: src/components/ui or public/themes)`
  )
  console.log(`  ${c.dim}--overwrite${c.reset}           Overwrite existing files`)
  console.log(`  ${c.dim}--verbose${c.reset}             Show line-level diff preview (with diff)`)
  console.log(`  ${c.dim}--all${c.reset}                 Update all outdated installed components (with update)\n`)
  console.log(`${c.bold}Examples:${c.reset}`)
  console.log(`  npx @etherealui/cli@latest init`)
  console.log(`  npx @etherealui/cli@latest add avatar button stat-card`)
  console.log(`  npx @etherealui/cli@latest diff --verbose`)
  console.log(`  npx @etherealui/cli@latest update --all`)
  console.log(`  npx @etherealui/cli@latest theme add cyberpunk light-green`)
  console.log(`  npx @etherealui/cli@latest theme list neon\n`)
}
