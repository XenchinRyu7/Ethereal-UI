# `@etherealui/mcp`

Official **Model Context Protocol (MCP)** server for **Ethereal UI (`@etherealui/react`)**.

Gives AI coding agents (**Cursor**, **Claude Code**, **Antigravity**, **Windsurf**) direct, structured access to Ethereal UI's component registry, source code, SaaS templates, and 870+ OKLCH themes.

---

## 🛠️ Available MCP Tools

| Tool | Description |
| :--- | :--- |
| `list_components` | List all primitives, statistical charts, enterprise/AI blocks, and SaaS templates (optional `category` filter). |
| `search_components` | Search components by keyword (e.g. `candlestick`, `kanban`, `ai`, `table`). |
| `get_component_source` | Fetch complete TypeScript/TSX source code, peer dependencies, usage example, and CLI install command. |
| `search_themes` | Search 870+ community OKLCH color themes by name, tag, or author with ready-to-run CLI commands. |

---

## ⚡ Quick Setup

Add the following entry to your MCP client config (e.g. `.cursor/mcp.json`, Claude Desktop `claude_desktop_config.json`, or Antigravity MCP settings):

```json
{
  "mcpServers": {
    "ethereal-ui": {
      "command": "npx",
      "args": ["-y", "@etherealui/mcp@latest"]
    }
  }
}
```

### Local Development

```bash
pnpm --filter @etherealui/mcp build
pnpm --filter @etherealui/mcp test
```
