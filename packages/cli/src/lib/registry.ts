import { GITHUB_RAW_BASE, SOURCE_FILE_MAP, THEMES_BASE_URL } from "../constants"
import type {
  RegistryIndexPayload,
  RegistryItemPayload,
  ThemeManifestEntry,
} from "../types"

export async function fetchComponentSource(
  slug: string,
  registryUrl: string
): Promise<{ content: string; dependencies: string[] }> {
  // 1. Try Official JSON Registry endpoint first
  try {
    const res = await fetch(`${registryUrl}/${slug}.json`)
    if (res.ok) {
      const data = (await res.json()) as RegistryItemPayload
      const fileContent = data.files?.[0]?.content || data.usage
      if (fileContent) {
        return {
          content: fileContent,
          dependencies: data.dependencies || [],
        }
      }
    }
  } catch {
    // Fallback to GitHub Raw source
  }

  // 2. Fallback to GitHub Raw repository source
  const relFile = SOURCE_FILE_MAP[slug]
  if (!relFile) {
    throw new Error(
      `Unknown component slug "${slug}". Run "npx @etherealui/cli list" to view all available components.`
    )
  }

  const rawRes = await fetch(`${GITHUB_RAW_BASE}/${relFile}`)
  if (!rawRes.ok) {
    throw new Error(
      `Failed to fetch component "${slug}" from registry and GitHub fallback (${rawRes.status}).`
    )
  }

  const content = await rawRes.text()
  return {
    content,
    dependencies: ["clsx", "tailwind-merge", "lucide-react"],
  }
}

export async function fetchRegistryIndex(
  registryUrl: string
): Promise<RegistryIndexPayload | null> {
  try {
    const res = await fetch(`${registryUrl}/index.json`)
    if (!res.ok) return null
    return (await res.json()) as RegistryIndexPayload
  } catch {
    return null
  }
}

export async function fetchThemeManifest(): Promise<ThemeManifestEntry[]> {
  const res = await fetch(`${THEMES_BASE_URL}/themes-manifest.json`)
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  return (await res.json()) as ThemeManifestEntry[]
}
