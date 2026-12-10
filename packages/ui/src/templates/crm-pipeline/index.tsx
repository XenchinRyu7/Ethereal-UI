import * as React from "react"
import {
  Briefcase,
  CheckSquare,
  Kanban,
  Menu,
  TrendingUp,
  Users,
  X,
} from "lucide-react"
import { cn } from "../../utils/cn"
import { ActivitiesView } from "./activities-view"
import { ContactsView } from "./contacts-view"
import {
  DEAL_STAGES,
  INITIAL_ACTIVITIES,
  INITIAL_CONTACTS,
  INITIAL_DEALS,
} from "./data"
import { ForecastView } from "./forecast-view"
import { PipelineView } from "./pipeline-view"
import type {
  CrmActivity,
  CrmPipelineTemplateProps,
  CrmView,
  DealItem,
  DealStage,
} from "./types"

export type {
  CrmActivity,
  CrmContact,
  CrmPipelineTemplateProps,
  DealItem,
  DealStage,
} from "./types"

export const CrmPipelineTemplate: React.FC<CrmPipelineTemplateProps> = ({
  workspaceName = "Ethereal CRM",
  className,
}) => {
  const [activeView, setActiveView] = React.useState<CrmView>("pipeline")
  const [sidebarOpen, setSidebarOpen] = React.useState(false)

  const [deals, setDeals] = React.useState<DealItem[]>(INITIAL_DEALS)
  const [dealSearch, setDealSearch] = React.useState("")
  const [selectedDealId, setSelectedDealId] = React.useState<string | null>(INITIAL_DEALS[0].id)
  const [newDealTitle, setNewDealTitle] = React.useState("")
  const [newDealCompany, setNewDealCompany] = React.useState("")
  const [newDealValue, setNewDealValue] = React.useState("32000")

  const [contactSearch, setContactSearch] = React.useState("")
  const [tierFilter, setTierFilter] = React.useState("All")

  const [activities, setActivities] = React.useState<CrmActivity[]>(INITIAL_ACTIVITIES)
  const [newTaskTitle, setNewTaskTitle] = React.useState("")
  const [activityFilter, setActivityFilter] = React.useState<"all" | "open" | "done">("all")

  const weightedArr = deals.reduce((s, d) => s + d.valueArr * (d.probability / 100), 0)

  const handleMoveDealStage = (dealId: string, stage: DealStage) => {
    const stageMeta = DEAL_STAGES.find((s) => s.id === stage)
    setDeals((prev) =>
      prev.map((d) =>
        d.id === dealId
          ? { ...d, stage, probability: stageMeta?.defaultProbability ?? d.probability }
          : d
      )
    )
  }

  const handleCreateDeal = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newDealTitle.trim() || !newDealCompany.trim()) return
    const created: DealItem = {
      id: `deal-${Date.now()}`,
      title: newDealTitle.trim(),
      company: newDealCompany.trim(),
      owner: "Saeful R.",
      ownerInitials: "SR",
      valueArr: Math.max(1000, Number(newDealValue) || 25000),
      stage: "lead",
      probability: 20,
      closeDate: "Jan 30",
      priority: "Medium",
      notes: "Newly created opportunity from CRM pipeline workspace.",
    }
    setDeals((prev) => [created, ...prev])
    setSelectedDealId(created.id)
    setNewDealTitle("")
    setNewDealCompany("")
  }

  const handleDeleteDeal = (dealId: string) => {
    setDeals((prev) => prev.filter((d) => d.id !== dealId))
    if (selectedDealId === dealId) setSelectedDealId(null)
  }

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newTaskTitle.trim()) return
    setActivities((prev) => [
      {
        id: `act-${Date.now()}`,
        title: newTaskTitle.trim(),
        dealCompany: "Pipeline Follow-up",
        type: "Email",
        dueLabel: "Today · 5:00 PM",
        completed: false,
      },
      ...prev,
    ])
    setNewTaskTitle("")
  }

  const navItems: Array<{ id: CrmView; label: string; icon: React.ReactNode; badge?: string }> = [
    { id: "pipeline", label: "Deal Pipeline", icon: <Kanban className="h-4 w-4" />, badge: String(deals.length) },
    { id: "contacts", label: "Contacts & Accounts", icon: <Users className="h-4 w-4" /> },
    {
      id: "activities",
      label: "Tasks & Timeline",
      icon: <CheckSquare className="h-4 w-4" />,
      badge: String(activities.filter((a) => !a.completed).length),
    },
    { id: "forecast", label: "Revenue Forecast", icon: <TrendingUp className="h-4 w-4" /> },
  ]

  return (
    <div
      className={cn(
        "relative flex h-[760px] max-h-[88vh] min-h-[620px] w-full overflow-hidden rounded-2xl border border-border bg-background text-foreground shadow-sm",
        className
      )}
    >
      {sidebarOpen && (
        <div className="fixed inset-0 z-20 bg-black/40 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Left CRM Sidebar */}
      <aside
        className={cn(
          "absolute inset-y-0 left-0 z-30 flex w-60 shrink-0 flex-col border-r border-border bg-card transition-transform duration-200 lg:static lg:translate-x-0",
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex h-14 items-center justify-between border-b border-border px-3.5">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Briefcase className="h-3.5 w-3.5" />
            </div>
            <div>
              <div className="text-xs font-bold tracking-tight">{workspaceName}</div>
              <div className="text-[10px] text-muted-foreground">Revenue Ops</div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close CRM sidebar"
            className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-muted-foreground hover:bg-accent lg:hidden cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <nav className="flex-1 p-2.5 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setActiveView(item.id)
                setSidebarOpen(false)
              }}
              className={cn(
                "flex w-full items-center justify-between rounded-xl px-3 py-2 text-xs font-medium transition-colors cursor-pointer",
                activeView === item.id
                  ? "bg-accent text-foreground font-semibold"
                  : "text-muted-foreground hover:bg-accent/60 hover:text-foreground"
              )}
            >
              <span className="flex items-center gap-2.5">
                {item.icon}
                {item.label}
              </span>
              {item.badge && (
                <span className="rounded-md bg-primary/15 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-primary">
                  {item.badge}
                </span>
              )}
            </button>
          ))}
        </nav>

        <div className="border-t border-border p-3">
          <div className="rounded-xl border border-border bg-background p-2.5 text-[11px]">
            <div className="text-muted-foreground">Weighted Forecast</div>
            <div className="mt-0.5 font-mono text-sm font-bold text-primary">
              ${Math.round(weightedArr).toLocaleString()} ARR
            </div>
            <div className="mt-0.5 text-[10px] text-emerald-600 dark:text-emerald-400">
              Q4 Quota Attainment: 86%
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-14 shrink-0 items-center justify-between gap-2 border-b border-border bg-card px-3 sm:px-5">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open CRM menu"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-background hover:bg-accent lg:hidden cursor-pointer"
            >
              <Menu className="h-4 w-4" />
            </button>
            <span className="text-sm font-semibold">
              {activeView === "pipeline"
                ? "Sales Deal Pipeline"
                : activeView === "contacts"
                ? "Contacts & Enterprise Accounts"
                : activeView === "activities"
                ? "Follow-up Tasks & Activity Timeline"
                : "Q4 Revenue Forecast & Funnel"}
            </span>
          </div>

          <div className="hidden sm:flex items-center gap-2 text-xs">
            <span className="rounded-lg border border-border bg-background px-2.5 py-1 font-mono text-[11px] font-medium">
              Weighted: ${Math.round(weightedArr).toLocaleString()}
            </span>
          </div>
        </header>

        {activeView === "pipeline" && (
          <PipelineView
            deals={deals}
            search={dealSearch}
            selectedDealId={selectedDealId}
            newDealTitle={newDealTitle}
            newDealCompany={newDealCompany}
            newDealValue={newDealValue}
            onSearchChange={setDealSearch}
            onSelectDeal={setSelectedDealId}
            onMoveDealStage={handleMoveDealStage}
            onDeleteDeal={handleDeleteDeal}
            onNewDealTitleChange={setNewDealTitle}
            onNewDealCompanyChange={setNewDealCompany}
            onNewDealValueChange={setNewDealValue}
            onCreateDeal={handleCreateDeal}
          />
        )}

        {activeView === "contacts" && (
          <ContactsView
            contacts={INITIAL_CONTACTS}
            search={contactSearch}
            tierFilter={tierFilter}
            onSearchChange={setContactSearch}
            onTierFilterChange={setTierFilter}
          />
        )}

        {activeView === "activities" && (
          <ActivitiesView
            activities={activities}
            newTaskTitle={newTaskTitle}
            filter={activityFilter}
            onNewTaskTitleChange={setNewTaskTitle}
            onFilterChange={setActivityFilter}
            onAddTask={handleAddTask}
            onToggleTask={(id) =>
              setActivities((prev) =>
                prev.map((a) => (a.id === id ? { ...a, completed: !a.completed } : a))
              )
            }
          />
        )}

        {activeView === "forecast" && <ForecastView deals={deals} />}
      </div>
    </div>
  )
}
