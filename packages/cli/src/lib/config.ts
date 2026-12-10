import fs from "node:fs/promises"
import path from "node:path"
import { CN_HELPER_SOURCE, DEFAULT_REGISTRY_URL } from "../constants"
import type { EtherealConfig } from "../types"

export async function fileExists(targetPath: string): Promise<boolean> {
  try {
    await fs.access(targetPath)
    return true
  } catch {
    return false
  }
}

export async function loadConfig(cwd: string): Promise<EtherealConfig> {
  const configPath = path.join(cwd, "ethereal.json")
  if (await fileExists(configPath)) {
    try {
      const raw = await fs.readFile(configPath, "utf-8")
      return JSON.parse(raw) as EtherealConfig
    } catch {
      // Fallback to default config
    }
  }
  return {
    $schema: "https://ethereal-ui.saefulrohman.dev/schema/registry.json",
    registryUrl: process.env.ETHEREAL_REGISTRY_URL || DEFAULT_REGISTRY_URL,
    componentsDir: "src/components/ui",
    utilsDir: "src/components/utils",
  }
}

export async function ensureCnUtility(cwd: string, utilsDir: string): Promise<string> {
  const cnFile = path.join(cwd, utilsDir, "cn.ts")
  if (!(await fileExists(cnFile))) {
    await fs.mkdir(path.dirname(cnFile), { recursive: true })
    await fs.writeFile(cnFile, CN_HELPER_SOURCE, "utf-8")
  }
  return cnFile
}

export async function discoverInstalledSlugs(absTargetDir: string): Promise<string[]> {
  try {
    const entries = await fs.readdir(absTargetDir)
    return entries
      .filter((name) => name.endsWith(".tsx"))
      .map((name) => name.replace(/\.tsx$/, "").toLowerCase())
      .sort()
  } catch {
    return []
  }
}
