export type WorkspaceView = "chat" | "agents" | "knowledge" | "usage"

export interface AiArtifact {
  id: string
  title: string
  filename: string
  language: string
  version: string
  code: string
  diff?: string
  previewSummary?: string
}

export interface AiToolCall {
  id: string
  tool: string
  args: string
  latencyMs: number
  status: "done" | "running"
}

export interface AiMessage {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: string
  attachments?: string[]
  thinking?: {
    duration: string
    steps: string[]
    tools?: AiToolCall[]
  }
  artifact?: AiArtifact
}

export interface AiConversation {
  id: string
  title: string
  updatedAt: string
  model: string
  messages: AiMessage[]
}

export interface AgentWorkflow {
  id: string
  name: string
  description: string
  model: string
  trigger: string
  enabled: boolean
  runs: number
  successRate: string
  lastRun: string
  status: "idle" | "running"
  logs: string[]
}

export interface PromptTemplateItem {
  id: string
  title: string
  category: "Engineering" | "Analytics" | "Security" | "Product"
  description: string
  prompt: string
}

export interface KnowledgeSource {
  id: string
  name: string
  type: string
  chunks: number
  lastSynced: string
  syncing?: boolean
}

export interface ApiKeyEntry {
  id: string
  name: string
  prefix: string
  scope: "Full Access" | "Read Only" | "Agents Only"
  created: string
  lastUsed: string
}

export interface AiAgentWorkspaceTemplateProps {
  workspaceName?: string
  className?: string
}
