import * as React from "react"
import { Sparkles, RotateCcw, SlidersHorizontal } from "lucide-react"
import { AppShell, PageHeaderBar } from "../blocks/app-shell"
import { StatMetricCard } from "../blocks/stat-cards"
import { AiChatThreadBlock } from "../blocks/ai-chat-thread"
import { PromptComposerBlock } from "../blocks/prompt-composer"
import { AgentProgressBlock } from "../blocks/agent-progress"
import { TokenUsageBlock } from "../blocks/token-usage"
import { Button } from "../primitives/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../primitives/tabs"
import { cn } from "../utils/cn"

export interface AiAgentWorkspaceTemplateProps {
  workspaceName?: string
  className?: string
}

export const AiAgentWorkspaceTemplate: React.FC<AiAgentWorkspaceTemplateProps> = ({
  workspaceName = "Ethereal AI",
  className,
}) => {
  const [activeTab, setActiveTab] = React.useState("workspace")
  const [runCount, setRunCount] = React.useState(1284)

  return (
    <AppShell
      workspaceName={workspaceName}
      planBadge="Agentic Pro"
      breadcrumbs={["Workspace", "AI Agents", "Command Center"]}
      className={cn("w-full", className)}
    >
      <div className="space-y-6">
        <PageHeaderBar
          title="AI Agent Command Center"
          subtitle="Orchestrate autonomous coding agents, inspect live tool calls, and monitor token context budgets."
          badge="Agents Online"
          actions={
            <div className="flex flex-wrap items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setRunCount((prev) => prev + 1)}
              >
                <RotateCcw className="mr-1.5 h-3.5 w-3.5" />
                New Session
              </Button>
              <Button variant="primary" size="sm">
                <Sparkles className="mr-1.5 h-3.5 w-3.5" />
                Deploy Agent
              </Button>
            </div>
          }
        />

        {/* Top Agent Telemetry Strip */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <StatMetricCard
            title="Completed Agent Runs"
            value={runCount.toLocaleString()}
            change="+24.6%"
            trend="up"
            accent="blue"
            sparkline={[28, 34, 41, 39, 52, 61, 70, 84]}
          />
          <StatMetricCard
            title="Context Cache Hit Rate"
            value="91.4%"
            change="+6.2%"
            trend="up"
            accent="emerald"
            sparkline={[74, 78, 80, 84, 86, 88, 90, 91]}
          />
          <StatMetricCard
            title="Median Tool Latency"
            value="312ms"
            change="-11.8%"
            trend="up"
            accent="indigo"
            sparkline={[460, 420, 395, 380, 360, 340, 325, 312]}
          />
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <TabsList>
              <TabsTrigger value="workspace">Live Workspace</TabsTrigger>
              <TabsTrigger value="telemetry">Execution &amp; Quotas</TabsTrigger>
            </TabsList>
            <div className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-2.5 py-1 text-xs text-muted-foreground">
              <SlidersHorizontal className="h-3.5 w-3.5" />
              <span>Auto-routing: Claude 3.7 / Gemini 2.5 Pro</span>
            </div>
          </div>

          <TabsContent value="workspace" className="space-y-6">
            <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
              <div className="space-y-6 xl:col-span-7">
                <AiChatThreadBlock
                  title="Autonomous Release Engineer"
                  subtitle="Inspecting monorepo build graph, generating tests, and preparing PR."
                  statusLabel="Streaming"
                />
                <PromptComposerBlock
                  onSubmitPrompt={() => setRunCount((prev) => prev + 1)}
                />
              </div>

              <div className="space-y-6 xl:col-span-5">
                <AgentProgressBlock autoPlay={false} />
                <TokenUsageBlock
                  planName="Enterprise AI Tier"
                  totalContextLabel="1.2M / 2.0M ctx"
                />
              </div>
            </div>
          </TabsContent>

          <TabsContent value="telemetry" className="space-y-6">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <AgentProgressBlock variant="reasoning" autoPlay={false} />
              <TokenUsageBlock
                planName="Enterprise AI Tier"
                totalContextLabel="1.2M / 2.0M ctx"
              />
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </AppShell>
  )
}
