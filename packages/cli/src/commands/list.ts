import { SOURCE_FILE_MAP, c } from "../constants"
import { loadConfig } from "../lib/config"
import { fetchRegistryIndex } from "../lib/registry"
import { printBanner } from "./help"

export async function handleList(cwd: string) {
  printBanner()
  const config = await loadConfig(cwd)

  const indexData = await fetchRegistryIndex(config.registryUrl)
  if (indexData) {
    console.log(
      `Available items in ${c.bold}${indexData.name}${c.reset} (${indexData.totalItems} total):\n`
    )
    for (const item of indexData.items) {
      console.log(
        `  ${c.cyan}${item.name.padEnd(22)}${c.reset} ${c.dim}[${item.category}]${c.reset} ${item.title}`
      )
    }
    console.log("")
    return
  }

  const slugs = Object.keys(SOURCE_FILE_MAP)
  console.log(`Available built-in components (${slugs.length} total):\n`)
  for (const slug of slugs) {
    const sourcePath = SOURCE_FILE_MAP[slug]
    const category = sourcePath.split("/")[0]
    console.log(
      `  ${c.cyan}${slug.padEnd(22)}${c.reset} ${c.dim}[${category}]${c.reset} ${sourcePath}`
    )
  }
  console.log("")
}
