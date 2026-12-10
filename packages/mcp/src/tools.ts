export const DEFAULT_REGISTRY_URL =
  process.env.ETHEREAL_REGISTRY_URL || "https://ethereal-ui.saefulrohman.dev/registry"
export const DEFAULT_THEMES_URL =
  process.env.ETHEREAL_THEMES_URL || "https://ethereal-ui.saefulrohman.dev/themes"

export interface McpToolDefinition {
  name: string
  description: string
  inputSchema: {
    type: "object"
    properties: Record<string, { type: string; description: string; enum?: string[] }>
    required?: string[]
  }
}

export interface RegistryIndexItem {
  name: string
  title: string
  category: string
  description: string
  dependencies: string[]
  endpoint: string
}

export interface RegistryIndexPayload {
  name: string
  version: string
  totalItems: number
  items: RegistryIndexItem[]
}

export interface RegistryItemPayload {
  name: string
  title: string
  type: string
  description: string
  dependencies: string[]
  usage?: string
  files?: Array<{ path: string; target?: string; content: string }>
}

export interface ThemeManifestEntry {
  fileName: string
  name: string
  author?: string
  likeCount?: number
  tags?: string[]
}

export const MCP_TOOLS: McpToolDefinition[] = [
  {
    name: "list_components",
    description:
      "List Ethereal UI components, statistical charts, enterprise/AI blocks, and SaaS templates from the official registry.",
    inputSchema: {
      type: "object",
      properties: {
        category: {
          type: "string",
          description: "Optional category filter",
          enum: ["primitives", "charts", "blocks", "templates"],
        },
      },
    },
  },
  {
    name: "search_components",
    description:
      "Search Ethereal UI primitives, charts, blocks, and templates by keyword (e.g. 'candlestick', 'kanban', 'ai', 'table').",
    inputSchema: {
      type: "object",
      properties: {
        query: {
          type: "string",
          description: "Search keyword",
        },
      },
      required: ["query"],
    },
  },
  {
    name: "get_component_source",
    description:
      "Fetch the complete TypeScript/TSX source code, dependencies, usage snippet, and CLI install command for a specific Ethereal UI component slug.",
    inputSchema: {
      type: "object",
      properties: {
        slug: {
          type: "string",
          description: "Component slug (e.g. 'button', 'candlestick-chart', 'ai-agent-workspace')",
        },
      },
      required: ["slug"],
    },
  },
  {
    name: "search_themes",
    description:
      "Search Ethereal UI's 870+ community OKLCH color theme presets by name, tag, or author and return the CLI install command.",
    inputSchema: {
      type: "object",
      properties: {
        query: {
          type: "string",
          description: "Theme search query (e.g. 'cyberpunk', 'catppuccin', 'nord', 'claude')",
        },
        limit: {
          type: "number",
          description: "Maximum number of results to return (default: 15)",
        },
      },
    },
  },
]

async function fetchJson<T>(url: string): Promise<T> {
  const res = await fetch(url)
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} fetching ${url}`)
  }
  return (await res.json()) as T
}

export function filterRegistryItems(
  items: RegistryIndexItem[],
  opts: { category?: string; query?: string }
): RegistryIndexItem[] {
  let result = items
  if (opts.category) {
    const cat = opts.category.toLowerCase()
    result = result.filter((item) => item.category.toLowerCase() === cat)
  }
  if (opts.query) {
    const q = opts.query.trim().toLowerCase()
    result = result.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q)
    )
  }
  return result
}

export async function executeTool(
  name: string,
  args: Record<string, unknown> = {}
): Promise<{ content: Array<{ type: "text"; text: string }>; isError?: boolean }> {
  try {
    if (name === "list_components") {
      const category = typeof args.category === "string" ? args.category : undefined
      const index = await fetchJson<RegistryIndexPayload>(`${DEFAULT_REGISTRY_URL}/index.json`)
      const filtered = filterRegistryItems(index.items, { category })
      const lines = filtered.map(
        (item) => `- \`${item.name}\` [${item.category}] — **${item.title}**: ${item.description}`
      )
      return {
        content: [
          {
            type: "text",
            text: `Found ${filtered.length} Ethereal UI item(s)${category ? ` in "${category}"` : ""}:\n\n${lines.join("\n")}`,
          },
        ],
      }
    }

    if (name === "search_components") {
      const query = typeof args.query === "string" ? args.query : ""
      const index = await fetchJson<RegistryIndexPayload>(`${DEFAULT_REGISTRY_URL}/index.json`)
      const filtered = filterRegistryItems(index.items, { query })
      if (filtered.length === 0) {
        return {
          content: [{ type: "text", text: `No Ethereal UI components matched "${query}".` }],
        }
      }
      const lines = filtered.map(
        (item) =>
          `- \`${item.name}\` [${item.category}] — **${item.title}**: ${item.description}\n  Install: \`npx @etherealui/cli@latest add ${item.name}\``
      )
      return {
        content: [
          {
            type: "text",
            text: `Matched ${filtered.length} component(s) for "${query}":\n\n${lines.join("\n")}`,
          },
        ],
      }
    }

    if (name === "get_component_source") {
      const slug = typeof args.slug === "string" ? args.slug.trim().toLowerCase() : ""
      if (!slug) {
        return {
          isError: true,
          content: [{ type: "text", text: "Missing required argument: slug" }],
        }
      }
      const payload = await fetchJson<RegistryItemPayload>(`${DEFAULT_REGISTRY_URL}/${slug}.json`)
      const source = payload.files?.[0]?.content || payload.usage || ""
      const deps = payload.dependencies?.length ? payload.dependencies.join(", ") : "none"
      const text = [
        `# ${payload.title} (\`${payload.name}\`)`,
        payload.description,
        "",
        `- **CLI Install**: \`npx @etherealui/cli@latest add ${payload.name}\``,
        `- **Dependencies**: ${deps}`,
        payload.usage ? `\n## Usage\n\`\`\`tsx\n${payload.usage}\n\`\`\`` : "",
        source ? `\n## Source (${payload.files?.[0]?.path ?? `${slug}.tsx`})\n\`\`\`tsx\n${source}\n\`\`\`` : "",
      ]
        .filter(Boolean)
        .join("\n")

      return { content: [{ type: "text", text }] }
    }

    if (name === "search_themes") {
      const query = typeof args.query === "string" ? args.query.trim().toLowerCase() : ""
      const limit = typeof args.limit === "number" && args.limit > 0 ? Math.min(args.limit, 50) : 15
      const manifest = await fetchJson<ThemeManifestEntry[]>(
        `${DEFAULT_THEMES_URL}/themes-manifest.json`
      )
      const matches = query
        ? manifest.filter(
            (t) =>
              t.name.toLowerCase().includes(query) ||
              t.fileName.toLowerCase().includes(query) ||
              (t.author && t.author.toLowerCase().includes(query)) ||
              (t.tags && t.tags.some((tag) => tag.toLowerCase().includes(query)))
          )
        : manifest

      const sliced = matches.slice(0, limit)
      const lines = sliced.map((t) => {
        const slug = t.fileName.replace(/\.css$/, "")
        return `- **${t.name}** (\`${slug}\`) — \`npx @etherealui/cli@latest theme add ${slug}\``
      })
      return {
        content: [
          {
            type: "text",
            text: `Showing ${sliced.length} of ${matches.length} OKLCH theme(s)${query ? ` matching "${query}"` : ""}:\n\n${lines.join("\n")}`,
          },
        ],
      }
    }

    return {
      isError: true,
      content: [{ type: "text", text: `Unknown tool: ${name}` }],
    }
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err)
    return {
      isError: true,
      content: [{ type: "text", text: `Tool "${name}" failed: ${message}` }],
    }
  }
}
