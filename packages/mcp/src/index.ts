import * as readline from "node:readline"
import { MCP_TOOLS, executeTool } from "./tools.ts"

interface JsonRpcRequest {
  jsonrpc: "2.0"
  id?: string | number | null
  method: string
  params?: Record<string, unknown>
}

interface JsonRpcResponse {
  jsonrpc: "2.0"
  id: string | number | null
  result?: unknown
  error?: { code: number; message: string }
}

function sendResponse(res: JsonRpcResponse) {
  process.stdout.write(`${JSON.stringify(res)}\n`)
}

async function handleRequest(req: JsonRpcRequest) {
  const id = req.id ?? null

  if (req.method === "notifications/initialized") {
    return
  }

  if (req.method === "initialize") {
    sendResponse({
      jsonrpc: "2.0",
      id,
      result: {
        protocolVersion: "2024-11-05",
        capabilities: {
          tools: {},
        },
        serverInfo: {
          name: "@etherealui/mcp",
          version: "1.0.0",
        },
      },
    })
    return
  }

  if (req.method === "ping") {
    sendResponse({ jsonrpc: "2.0", id, result: {} })
    return
  }

  if (req.method === "tools/list") {
    sendResponse({
      jsonrpc: "2.0",
      id,
      result: { tools: MCP_TOOLS },
    })
    return
  }

  if (req.method === "tools/call") {
    const params = req.params ?? {}
    const name = typeof params.name === "string" ? params.name : ""
    const args =
      params.arguments && typeof params.arguments === "object"
        ? (params.arguments as Record<string, unknown>)
        : {}

    const result = await executeTool(name, args)
    sendResponse({ jsonrpc: "2.0", id, result })
    return
  }

  if (req.id !== undefined) {
    sendResponse({
      jsonrpc: "2.0",
      id,
      error: {
        code: -32601,
        message: `Method not found: ${req.method}`,
      },
    })
  }
}

const rl = readline.createInterface({
  input: process.stdin,
  crlfDelay: Infinity,
})

rl.on("line", (line) => {
  const trimmed = line.trim()
  if (!trimmed) return
  try {
    const req = JSON.parse(trimmed) as JsonRpcRequest
    void handleRequest(req)
  } catch {
    sendResponse({
      jsonrpc: "2.0",
      id: null,
      error: { code: -32700, message: "Parse error" },
    })
  }
})
