import { describe, it } from "node:test"
import assert from "node:assert/strict"
import { MCP_TOOLS, filterRegistryItems, type RegistryIndexItem } from "./tools.ts"

const SAMPLE_ITEMS: RegistryIndexItem[] = [
  {
    name: "button",
    title: "Button",
    category: "primitives",
    description: "Accessible CVA button primitive.",
    dependencies: ["lucide-react"],
    endpoint: "/registry/button.json",
  },
  {
    name: "candlestick-chart",
    title: "Candlestick Chart",
    category: "charts",
    description: "Interactive OHLC financial trading chart.",
    dependencies: ["lucide-react"],
    endpoint: "/registry/candlestick-chart.json",
  },
  {
    name: "ai-agent-workspace",
    title: "AI Agent Command Center",
    category: "templates",
    description: "Full 4-view AI chat and artifact studio.",
    dependencies: ["lucide-react"],
    endpoint: "/registry/ai-agent-workspace.json",
  },
]

describe("@etherealui/mcp tools", () => {
  it("exposes all 4 expected MCP tools", () => {
    const names = MCP_TOOLS.map((t) => t.name)
    assert.deepEqual(names, [
      "list_components",
      "search_components",
      "get_component_source",
      "search_themes",
    ])
  })

  it("filters registry items by category and keyword", () => {
    assert.equal(filterRegistryItems(SAMPLE_ITEMS, { category: "charts" }).length, 1)
    assert.equal(filterRegistryItems(SAMPLE_ITEMS, { query: "trading" })[0]?.name, "candlestick-chart")
    assert.equal(filterRegistryItems(SAMPLE_ITEMS, { query: "artifact" })[0]?.name, "ai-agent-workspace")
  })
})
