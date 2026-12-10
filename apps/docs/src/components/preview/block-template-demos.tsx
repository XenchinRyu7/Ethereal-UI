import * as React from "react"
import {
  SidebarShell,
  HeaderNavbar,
  PageHeaderBar,
  StatMetricCard,
  MultiMetricGrid,
  ProgressMetricCard,
  EnterpriseDataTable,
  AdvancedFilterBar,
  UserProfileFormBlock,
  SecurityPasswordFormBlock,
  TeamRbacTableBlock,
  BillingPlanCardBlock,
  LoginFormBlock,
  PromptComposerBlock,
  AgentProgressBlock,
  TokenUsageBlock,
  KanbanBoardBlock,
  ApprovalWorkflowBlock,
  ApprovalRequestCard,
  TransactionLedgerBlock,
  TreasuryVaultCard,
  OrgDirectoryBlock,
  ContributorProfileCard,
  EventSchedulerBlock,
  DayAgendaCard,
  SystemHealthBlock,
  SlaRingGaugeCard,
  AiChatThreadBlock,
  ToolCallExecutionCard,
  CodeArtifactCard,
  ExecutiveAnalyticsTemplate,
  ControlTowerTemplate,
  WorkspaceSettingsTemplate,
  AiAgentWorkspaceTemplate,
  FintechTradingDeskTemplate,
  CrmPipelineTemplate,
} from "@etherealui/react"
import { ControlledPromptComposerDemo, InteractiveNotificationCenterDemo } from "./interactive-demos"

export function renderBlockOrTemplateDemo(
  slug: string,
  sectionId?: string
): React.ReactNode | null {
  switch (slug) {
    case "sidebar":
      return (
        <div className="flex h-[440px] overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
          <SidebarShell />
        </div>
      )

    case "header-navbar":
      return (
        <div className="w-full space-y-6">
          <HeaderNavbar />
          <PageHeaderBar
            title="Revenue Overview"
            subtitle="Monthly recurring revenue and customer cohort metrics."
          />
        </div>
      )

    case "stat-card":
      return (
        <div className="grid w-full max-w-2xl grid-cols-1 gap-4 sm:grid-cols-2">
          <StatMetricCard
            title="Monthly Recurring Revenue"
            value="$128,430"
            change="+14.2%"
            trend="up"
          />
          <ProgressMetricCard />
        </div>
      )

    case "metric-grid":
      return (
        <div className="w-full">
          <MultiMetricGrid />
        </div>
      )

    case "data-table":
      return (
        <div className="w-full">
          <EnterpriseDataTable />
        </div>
      )

    case "filter-bar":
      return (
        <div className="w-full">
          <AdvancedFilterBar />
        </div>
      )

    case "profile-form":
      return (
        <div className="w-full max-w-2xl">
          <UserProfileFormBlock />
        </div>
      )

    case "team-members":
      return (
        <div className="w-full max-w-2xl">
          <TeamRbacTableBlock />
        </div>
      )

    case "security-settings":
      return (
        <div className="w-full max-w-2xl">
          <SecurityPasswordFormBlock />
        </div>
      )

    case "billing-card":
      return (
        <div className="w-full max-w-2xl">
          <BillingPlanCardBlock />
        </div>
      )

    case "login-form":
      return (
        <div className="w-full max-w-md py-4">
          <LoginFormBlock />
        </div>
      )

    case "prompt-composer":
      if (sectionId === "controlled-api") {
        return <ControlledPromptComposerDemo />
      }
      if (sectionId === "attachments") {
        return <PromptComposerBlock variant="attachments-only" />
      }
      if (sectionId === "compact") {
        return <PromptComposerBlock variant="compact" />
      }
      return <PromptComposerBlock />

    case "agent-progress":
      if (sectionId === "reasoning-trace") {
        return <AgentProgressBlock variant="reasoning" />
      }
      if (sectionId === "search-stream") {
        return <AgentProgressBlock variant="search-stream" />
      }
      return <AgentProgressBlock />

    case "token-usage":
      if (sectionId === "context-window") {
        return <TokenUsageBlock variant="context-only" />
      }
      if (sectionId === "rate-limits") {
        return <TokenUsageBlock variant="limits-only" />
      }
      return <TokenUsageBlock />

    case "kanban-board":
      if (sectionId === "custom-config") {
        return (
          <KanbanBoardBlock
            title="Product Engineering Roadmap"
            taskCodePrefix="ENG"
            columns={[
              { id: "todo", title: "To Do", dotClass: "bg-zinc-400" },
              { id: "review", title: "Code Review", dotClass: "bg-amber-500" },
              { id: "production", title: "Production", dotClass: "bg-emerald-500" },
            ]}
            categories={[
              { id: "Frontend", label: "Frontend", badgeVariant: "blue" },
              { id: "Backend", label: "Backend", badgeVariant: "emerald" },
              { id: "DevOps", label: "DevOps", badgeVariant: "amber" },
            ]}
            initialTasks={[
              {
                id: "eng-1",
                code: "ENG-201",
                title: "Migrate authentication session store to Redis Cluster",
                tag: "Backend",
                priority: "Urgent",
                column: "review",
                assignee: "SR",
                isAgentAssigned: false,
                completedSubtasks: 3,
                totalSubtasks: 4,
              },
              {
                id: "eng-2",
                code: "ENG-204",
                title: "Automated Lighthouse CI performance budget check",
                tag: "DevOps",
                priority: "High",
                column: "todo",
                assignee: "AI",
                isAgentAssigned: true,
                completedSubtasks: 1,
                totalSubtasks: 3,
              },
              {
                id: "eng-3",
                code: "ENG-209",
                title: "Ship accessible Dialog and Select primitives",
                tag: "Frontend",
                priority: "Medium",
                column: "production",
                assignee: "SR",
                isAgentAssigned: false,
                completedSubtasks: 5,
                totalSubtasks: 5,
              },
            ]}
          />
        )
      }
      if (sectionId === "compact-board") {
        return <KanbanBoardBlock variant="compact" />
      }
      if (sectionId === "agent-tasks") {
        return <KanbanBoardBlock variant="agent-queue" />
      }
      return <KanbanBoardBlock />

    case "ai-chat-thread":
      if (sectionId === "modular-composition") {
        return (
          <div className="w-full max-w-2xl space-y-4 rounded-2xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
            <ToolCallExecutionCard
              defaultExpanded
              toolCall={{
                id: "tc-custom",
                toolName: "stripe.invoices.list_overdue",
                durationMs: 184,
                status: "success",
                inputSummary: '{ "status": "past_due", "limit": 10 }',
                outputJson: '{ "overdue_accounts": 2, "total_amount": "$14,200.00" }',
              }}
            />
            <CodeArtifactCard
              title="reconcile-ledger.ts"
              code={`export async function reconcileInvoice(id: string) {\n  return await db.invoices.update({ where: { id }, data: { reconciled: true } })\n}`}
            />
          </div>
        )
      }
      return <AiChatThreadBlock />

    case "approval-workflow":
      if (sectionId === "modular-composition") {
        return (
          <div className="w-full max-w-2xl overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800">
            <ApprovalRequestCard
              item={{
                id: "apr-custom",
                code: "APR-9901",
                category: "wire",
                title: "Treasury Liquidity Sweep — JPMorgan Chase NY",
                requesterName: "Elena Rostova",
                requesterRole: "VP Finance",
                amountOrDuration: "$450,000.00",
                submittedAt: "Just now",
                riskLevel: "high",
                notes: "Requires 2 of 3 Executive Signers (Dual-Control)",
                status: "pending",
                approversSigned: 1,
                approversRequired: 2,
              }}
            />
          </div>
        )
      }
      return <ApprovalWorkflowBlock />

    case "transaction-ledger":
      if (sectionId === "modular-composition") {
        return (
          <div className="grid w-full max-w-2xl grid-cols-1 gap-3 sm:grid-cols-2">
            <TreasuryVaultCard
              account={{
                currency: "SGD",
                name: "DBS Bank Singapore Nostro",
                ibanOrAccount: "**** 7741",
                balance: "S$ 3,840,200.00",
                change24h: "+4.2% (24h)",
              }}
            />
            <TreasuryVaultCard
              account={{
                currency: "GBP",
                name: "Barclays London Clearing",
                ibanOrAccount: "**** 1094",
                balance: "£ 1,920,500.00",
                change24h: "+1.8% (24h)",
              }}
            />
          </div>
        )
      }
      return <TransactionLedgerBlock />

    case "org-directory":
      if (sectionId === "spotlight") {
        return (
          <ContributorProfileCard
            className="w-full max-w-md"
            employee={{
              id: "emp-01",
              employeeCode: "EMP-001",
              name: "Saeful Rohman",
              handle: "@saefulrohman",
              role: "Principal Systems Architect",
              department: "Engineering",
              location: "Jakarta, ID (GMT+7)",
              status: "active",
              mrrOrKpiValue: "99.8%",
              mrrOrKpiLabel: "Architecture SLA",
              commitsOrTasks: "418 PRs",
              attendanceScore: "99.4%",
              heatmapLevels: [
                3, 3, 2, 3, 3, 2, 3, 1, 2, 3, 3, 3, 2, 3, 3, 3, 2, 3,
                3, 2, 3, 3, 1, 2, 3, 3, 3, 2, 3, 3, 2, 3, 3, 3, 2, 3,
              ],
            }}
          />
        )
      }
      return <OrgDirectoryBlock />

    case "event-scheduler":
      if (sectionId === "modular-composition") {
        return (
          <div className="w-full max-w-lg">
            <DayAgendaCard
              day={24}
              events={[
                {
                  id: "ev-1",
                  day: 24,
                  title: "Core Banking ISO-20022 Cutover Window",
                  time: "02:00 UTC",
                  category: "release",
                  owner: "SR",
                },
                {
                  id: "ev-2",
                  day: 24,
                  title: "APAC Primary SRE On-Call Handover",
                  time: "08:00 UTC",
                  category: "shift",
                  owner: "DK",
                },
              ]}
            />
          </div>
        )
      }
      return <EventSchedulerBlock />

    case "system-health":
      if (sectionId === "modular-composition") {
        return (
          <div className="w-full max-w-md">
            <SlaRingGaugeCard
              score={99}
              title="Global Edge Network"
              subtitle="Multi-region telemetry"
              statusLabel="Operational"
              metrics={[
                {
                  id: "api",
                  label: "API Availability",
                  valueLabel: "99.99%",
                  percent: 99,
                },
                {
                  id: "cache",
                  label: "Cache Hit Ratio",
                  valueLabel: "96.4%",
                  percent: 96,
                },
              ]}
            />
          </div>
        )
      }
      return <SystemHealthBlock />

    case "notification-center":
      return <InteractiveNotificationCenterDemo />

    // TEMPLATES
    case "executive-analytics":
      return <ExecutiveAnalyticsTemplate />

    case "control-tower":
      return <ControlTowerTemplate />

    case "workspace-settings":
      return <WorkspaceSettingsTemplate />

    case "ai-agent-workspace":
      return <AiAgentWorkspaceTemplate />

    case "fintech-trading-desk":
      return <FintechTradingDeskTemplate />

    case "crm-pipeline":
      return <CrmPipelineTemplate />
    default:
      return null
  }
}
