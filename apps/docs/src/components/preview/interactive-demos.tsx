import * as React from "react"
import { Check } from "lucide-react"
import {
  Alert,
  AlertTitle,
  AlertDescription,
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogAction,
  AlertDialogCancel,
  Avatar,
  Badge,
  Button,
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerBody,
  DrawerTitle,
  DrawerDescription,
  DrawerFooter,
  Input,
  Textarea,
  Label,
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
  Switch,
  ToastCard,
  PromptComposerBlock,
  NotificationCenter,
  type PromptSubmitPayload,
  type NotificationItem,
} from "@etherealui/react"

export const ControlledPromptComposerDemo: React.FC = () => {
  const [selectedModel, setSelectedModel] = React.useState("gemini-3.1-pro")
  const [selectedProvider, setSelectedProvider] = React.useState("Google")
  const [lastPayload, setLastPayload] = React.useState<PromptSubmitPayload | null>(null)

  return (
    <div className="w-full max-w-xl space-y-3">
      <PromptComposerBlock
        selectedModel={selectedModel}
        onModelChange={(modelId, modelObj) => {
          setSelectedModel(modelId)
          setSelectedProvider(modelObj.provider)
        }}
        onSubmitPrompt={(payload) => setLastPayload(payload)}
      />

      <div className="rounded-2xl border border-zinc-200 bg-white p-3.5 text-xs dark:border-zinc-800 dark:bg-zinc-950 space-y-1.5">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[11px] font-semibold text-blue-600 dark:text-blue-400">
            Parent State Callback Receiver
          </span>
          <Badge variant="emerald" className="font-mono text-[10px]">
            Active: {selectedModel} ({selectedProvider})
          </Badge>
        </div>
        {lastPayload ? (
          <p className="font-mono text-[11px] text-zinc-600 dark:text-zinc-300">
            onSubmitPrompt &rarr; modelId: &quot;{lastPayload.modelId}&quot;, attachments:{" "}
            {lastPayload.attachments.length}, prompt: &quot;{lastPayload.prompt}&quot;
          </p>
        ) : (
          <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
            Switch the AI model dropdown above or click <strong>Run Agent</strong> to inspect the callback payload received by your parent component.
          </p>
        )}
      </div>
    </div>
  )
}

export const InteractiveAlertDemo: React.FC = () => {
  const [alerts, setAlerts] = React.useState<
    Array<{
      id: number
      variant: "default" | "info" | "success" | "warning" | "destructive"
      title: string
      description: string
    }>
  >([
    {
      id: 1,
      variant: "success",
      title: "Live Interactive Alert",
      description:
        "Nice! You triggered this live alert message. Try closing it with the (X) button.",
    },
  ])

  const addAlert = (
    variant: "default" | "info" | "success" | "warning" | "destructive",
    title: string,
    description: string
  ) => {
    setAlerts((prev) => [
      { id: Date.now() + Math.random(), variant, title, description },
      ...prev,
    ])
  }

  const removeAlert = (id: number) => {
    setAlerts((prev) => prev.filter((a) => a.id !== id))
  }

  return (
    <div className="w-full max-w-xl space-y-6">
      <div className="rounded-2xl border border-border bg-card p-5 space-y-4 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-border/60 pb-3">
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-foreground">
              Live Alert Trigger Test
            </h4>
            <p className="text-[11px] text-muted-foreground">
              Click any button below to spawn dynamic, dismissible alerts with real animations.
            </p>
          </div>
          {alerts.length > 0 && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => setAlerts([])}
              className="text-[11px] h-7 px-2.5 self-start sm:self-auto"
            >
              Clear All ({alerts.length})
            </Button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            size="sm"
            variant="primary"
            onClick={() =>
              addAlert(
                "success",
                "Deployment Successful",
                "Cluster worker #04 has been scaled up and passed health checks."
              )
            }
          >
            + Success Alert
          </Button>
          <Button
            size="sm"
            variant="secondary"
            onClick={() =>
              addAlert(
                "info",
                "Cache Refreshed",
                "Edge CDN cache was invalidated and warmed for us-east region."
              )
            }
          >
            + Info Alert
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() =>
              addAlert(
                "warning",
                "High Resource Usage",
                "Memory consumption reached 82% of assigned container limits."
              )
            }
          >
            + Warning Alert
          </Button>
          <Button
            size="sm"
            variant="destructive"
            onClick={() =>
              addAlert(
                "destructive",
                "Database Timeout",
                "Replica query latency exceeded 3000ms threshold."
              )
            }
          >
            + Destructive Alert
          </Button>
        </div>

        <div className="space-y-2.5 pt-2 min-h-[60px]">
          {alerts.length === 0 ? (
            <div className="rounded-xl border border-dashed border-border/80 p-5 text-center text-xs text-muted-foreground">
              No active alerts. Click a button above to spawn a live alert!
            </div>
          ) : (
            alerts.map((item) => (
              <Alert
                key={item.id}
                variant={item.variant}
                onClose={() => removeAlert(item.id)}
              >
                <AlertTitle>{item.title}</AlertTitle>
                <AlertDescription>{item.description}</AlertDescription>
              </Alert>
            ))
          )}
        </div>
      </div>

      <div className="space-y-3">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          All Token Variants
        </h4>
        <Alert variant="default">
          <AlertTitle>Default Notification</AlertTitle>
          <AlertDescription>
            System maintenance is scheduled for Sunday at 02:00 UTC.
          </AlertDescription>
        </Alert>
        <Alert variant="info">
          <AlertTitle>Telemetry Stream Connected</AlertTitle>
          <AlertDescription>
            Cluster agent is synchronizing metrics to edge nodes.
          </AlertDescription>
        </Alert>
        <Alert variant="success">
          <AlertTitle>License Renewed</AlertTitle>
          <AlertDescription>
            Your enterprise license has been renewed for 12 months.
          </AlertDescription>
        </Alert>
        <Alert variant="warning">
          <AlertTitle>Quota Threshold Reached</AlertTitle>
          <AlertDescription>
            Worker pod-09 exceeded 85% CPU capacity.
          </AlertDescription>
        </Alert>
        <Alert variant="destructive" onClose={() => {}}>
          <AlertTitle>Database Connection Lost</AlertTitle>
          <AlertDescription>
            Failed to connect to primary replica. Retrying in 5 seconds.
          </AlertDescription>
        </Alert>
      </div>
    </div>
  )
}

export const InteractiveAlertDialogDemo: React.FC = () => {
  const [deleteOpen, setDeleteOpen] = React.useState(false)
  const [deployOpen, setDeployOpen] = React.useState(false)
  const [lastAction, setLastAction] = React.useState<string | null>(null)

  return (
    <div className="w-full max-w-xl space-y-6">
      <div className="rounded-2xl border border-border bg-card p-5 space-y-4 shadow-xs">
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-foreground">
            Confirmation Dialog Live Test
          </h4>
          <p className="text-[11px] text-muted-foreground">
            AlertDialog interrupts user workflow to ask for explicit confirmation before irreversible or high-impact actions.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <AlertDialog open={deleteOpen} onOpenChange={setDeleteOpen}>
            <AlertDialogTrigger asChild>
              <Button variant="destructive">
                Delete Project (Destructive)
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                <AlertDialogDescription>
                  This action cannot be undone. This will permanently delete the project
                  and remove all associated databases from our servers.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel onClick={() => setLastAction("Cancelled repository deletion")}>
                  Cancel
                </AlertDialogCancel>
                <AlertDialogAction
                  variant="destructive"
                  onClick={() => setLastAction("Confirmed: Repository permanently deleted")}
                >
                  Yes, Delete Project
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>

          <AlertDialog open={deployOpen} onOpenChange={setDeployOpen}>
            <AlertDialogTrigger asChild>
              <Button variant="primary">
                Deploy Release v1.2.0
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Deploy to Production</AlertDialogTitle>
                <AlertDialogDescription>
                  You are about to deploy release v1.2.0 across 14 edge clusters. Traffic will transition smoothly over 60 seconds.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel onClick={() => setLastAction("Cancelled production deployment")}>
                  Cancel
                </AlertDialogCancel>
                <AlertDialogAction
                  variant="primary"
                  onClick={() => setLastAction("Confirmed: Production deployment v1.2.0 initiated")}
                >
                  Start Rolling Deployment
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>

        {lastAction && (
          <div className="rounded-xl bg-muted/60 border border-border p-3 text-xs flex items-center justify-between">
            <span className="text-foreground">
              Feedback: <strong>{lastAction}</strong>
            </span>
            <button
              onClick={() => setLastAction(null)}
              className="text-muted-foreground hover:text-foreground text-[11px] underline cursor-pointer"
            >
              Clear
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export const InteractiveDrawerDemo: React.FC = () => {
  const [openSide, setOpenSide] = React.useState<"right" | "left" | "top" | "bottom" | null>(null)
  const [userData, setUserData] = React.useState({
    name: "Elena Rostova",
    email: "elena.rostova@ethereal.dev",
    role: "Principal Architect",
    status: "Active",
    bio: "Design systems architect crafting tokenized UI components and accessible micro-interactions.",
  })
  const [formData, setFormData] = React.useState(userData)
  const [saveBanner, setSaveBanner] = React.useState(false)

  const handleOpen = (side: "right" | "left" | "top" | "bottom") => {
    setFormData({ ...userData })
    setOpenSide(side)
  }

  const handleSave = () => {
    setUserData({ ...formData })
    setOpenSide(null)
    setSaveBanner(true)
    setTimeout(() => setSaveBanner(false), 3000)
  }

  return (
    <div className="w-full max-w-xl space-y-4">
      {saveBanner && (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-50/60 p-3 text-xs text-emerald-800 dark:bg-emerald-950/30 dark:text-emerald-300">
          <Check className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
          <span>Profile changes saved successfully via Drawer!</span>
        </div>
      )}

      {/* Target Record Card */}
      <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-xs dark:border-zinc-800 dark:bg-zinc-900 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-zinc-100 pb-4 dark:border-zinc-800/80">
          <div className="flex items-center gap-3">
            <Avatar fallback={userData.name.slice(0, 2).toUpperCase()} tint="blue" size="lg" status="online" />
            <div>
              <div className="flex items-center gap-2">
                <h4 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{userData.name}</h4>
                <Badge variant={userData.status === "Active" ? "emerald" : "muted"} dot>
                  {userData.status}
                </Badge>
              </div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">{userData.email}</p>
            </div>
          </div>
          <Badge variant="blue">{userData.role}</Badge>
        </div>

        <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
          {userData.bio}
        </p>

        <div className="pt-2 border-t border-zinc-100 dark:border-zinc-800/80 flex flex-wrap items-center justify-between gap-2.5">
          <span className="text-[11px] font-medium text-zinc-400">Open Drawer to Edit:</span>
          <div className="flex flex-wrap items-center gap-2">
            <Button variant="primary" size="sm" onClick={() => handleOpen("right")}>
              Edit (Right Drawer)
            </Button>
            <Button variant="outline" size="sm" onClick={() => handleOpen("left")}>
              Left Side
            </Button>
            <Button variant="outline" size="sm" onClick={() => handleOpen("bottom")}>
              Bottom Sheet
            </Button>
          </div>
        </div>
      </div>

      <Drawer open={openSide !== null} onOpenChange={(open) => !open && setOpenSide(null)}>
        <DrawerContent side={openSide || "right"} size="default">
          <DrawerHeader>
            <DrawerTitle>Edit Member Profile</DrawerTitle>
            <DrawerDescription>
              Update team details, role permissions, and active settings in real time.
            </DrawerDescription>
          </DrawerHeader>

          <DrawerBody className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="drawer-name">Full Name</Label>
              <Input
                id="drawer-name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="drawer-email">Email Address</Label>
              <Input
                id="drawer-email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>

            <div className="space-y-1.5">
              <Label>Role Designation</Label>
              <Select
                value={formData.role}
                onValueChange={(val) => setFormData({ ...formData, role: val })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Principal Architect">Principal Architect</SelectItem>
                  <SelectItem value="Lead Engineer">Lead Engineer</SelectItem>
                  <SelectItem value="Product Designer">Product Designer</SelectItem>
                  <SelectItem value="Security Officer">Security Officer</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center justify-between rounded-xl border border-zinc-200 bg-zinc-50/50 p-3.5 dark:border-zinc-800 dark:bg-zinc-800/40">
              <div>
                <Label>Active Status</Label>
                <p className="text-[11px] text-zinc-500">Allow active team collaboration access</p>
              </div>
              <Switch
                checked={formData.status === "Active"}
                onCheckedChange={(checked) =>
                  setFormData({ ...formData, status: checked ? "Active" : "Inactive" })
                }
              />
            </div>

            <div className="space-y-1.5">
              <Label optional>Biography &amp; Notes</Label>
              <Textarea
                autoResize
                value={formData.bio}
                onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
              />
            </div>
          </DrawerBody>

          <DrawerFooter>
            <Button variant="outline" onClick={() => setOpenSide(null)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleSave}>
              Save Changes
            </Button>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    </div>
  )
}

export const InteractiveModalDemo: React.FC = () => {
  const [modalType, setModalType] = React.useState<"center" | "top" | "lg" | "sm" | null>(null)

  return (
    <div className="w-full max-w-xl space-y-6">
      <div className="rounded-2xl border border-border bg-card p-5 space-y-4 shadow-xs">
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-foreground">
            Modal / Dialog Interactive Test
          </h4>
          <p className="text-[11px] text-muted-foreground">
            Test center-aligned vs top-aligned positions and various size variants.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Button variant="primary" onClick={() => setModalType("center")}>
            Center Modal (Default)
          </Button>
          <Button variant="secondary" onClick={() => setModalType("top")}>
            Top Anchored Modal
          </Button>
          <Button variant="outline" onClick={() => setModalType("lg")}>
            Large Modal (size="lg")
          </Button>
          <Button variant="outline" onClick={() => setModalType("sm")}>
            Small Modal (size="sm")
          </Button>
        </div>

        <Dialog open={modalType !== null} onOpenChange={(open) => !open && setModalType(null)}>
          <DialogContent
            size={modalType === "lg" ? "lg" : modalType === "sm" ? "sm" : "default"}
            position={modalType === "top" ? "top" : "center"}
          >
            <DialogHeader>
              <DialogTitle>
                {modalType === "top"
                  ? "Top Position Modal"
                  : modalType === "lg"
                  ? "Large Configuration Modal"
                  : modalType === "sm"
                  ? "Quick Confirm Modal"
                  : "Edit Project Settings"}
              </DialogTitle>
              <DialogDescription>
                Configure parameters and environment settings for your workspace.
              </DialogDescription>
            </DialogHeader>
            <div className="py-4 space-y-3">
              <div className="space-y-1">
                <Label>Project Name</Label>
                <Input defaultValue="Ethereal Telemetry Core" />
              </div>
              <div className="space-y-1">
                <Label>Edge Cluster Hostname</Label>
                <Input defaultValue="prod-edge-01.ethereal.internal" />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setModalType(null)}>
                Cancel
              </Button>
              <Button variant="primary" onClick={() => setModalType(null)}>
                Save Changes
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}

export const InteractiveToastDemo: React.FC = () => {
  const [toasts, setToasts] = React.useState<
    Array<{
      id: number
      variant?: "success" | "error" | "warning" | "info"
      title: string
      description: string
    }>
  >([
    {
      id: 1,
      variant: "success",
      title: "Changes saved",
      description: "Your workspace settings have been updated.",
    },
  ])

  const addToast = (
    variant: "success" | "error" | "warning" | "info",
    title: string,
    description: string
  ) => {
    setToasts((prev) => [
      { id: Date.now() + Math.random(), variant, title, description },
      ...prev.slice(0, 3),
    ])
  }

  return (
    <div className="w-full max-w-xl space-y-6">
      <div className="rounded-2xl border border-border bg-card p-5 space-y-4 shadow-xs">
        <div className="flex items-center justify-between border-b border-border/60 pb-3">
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-foreground">
              Toast Notification Live Test
            </h4>
            <p className="text-[11px] text-muted-foreground">
              Click to trigger floating notification toasts in real time.
            </p>
          </div>
          {toasts.length > 0 && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => setToasts([])}
              className="text-[11px] h-7 px-2"
            >
              Clear
            </Button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            size="sm"
            variant="primary"
            onClick={() =>
              addToast(
                "success",
                "Artifact Uploaded",
                "Dataset exported to cloud storage bucket."
              )
            }
          >
            + Success Toast
          </Button>
          <Button
            size="sm"
            variant="secondary"
            onClick={() =>
              addToast(
                "warning",
                "Worker Degraded",
                "Edge cluster is experiencing elevated latency."
              )
            }
          >
            + Warning Toast
          </Button>
          <Button
            size="sm"
            variant="destructive"
            onClick={() =>
              addToast(
                "error",
                "Deployment Failed",
                "Docker image build failed with exit code 1."
              )
            }
          >
            + Error Toast
          </Button>
        </div>

        <div className="space-y-3 pt-2">
          {toasts.map((t) => (
            <ToastCard
              key={t.id}
              variant={t.variant}
              title={t.title}
              description={t.description}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export const InteractiveNotificationCenterDemo: React.FC = () => {
  const [notifications, setNotifications] = React.useState<NotificationItem[]>([
    {
      id: "1",
      title: "Deployment Completed",
      description: "Release v1.0.0 was deployed to edge nodes.",
      timestamp: "5m ago",
      read: false,
      type: "success",
    },
    {
      id: "2",
      title: "Rate Limit Approaching",
      description: "API consumer token usage reached 85% of tier limit.",
      timestamp: "20m ago",
      read: false,
      type: "warning",
    },
  ])

  const pushTestNotification = () => {
    const types: Array<"info" | "success" | "warning" | "error"> = [
      "info",
      "success",
      "warning",
      "error",
    ]
    const randomType = types[Math.floor(Math.random() * types.length)]
    setNotifications((prev) => [
      {
        id: String(Date.now()),
        title: `Live Alert Event #${prev.length + 1}`,
        description: "Triggered from the interactive documentation live tester.",
        timestamp: "Just now",
        read: false,
        type: randomType,
      },
      ...prev,
    ])
  }

  return (
    <div className="flex flex-col items-center justify-center p-8 gap-4 w-full">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-5 rounded-2xl border border-border bg-card shadow-sm w-full max-w-lg">
        <div className="text-left space-y-1">
          <p className="text-sm font-semibold text-foreground">Header Notification Bell</p>
          <p className="text-xs text-muted-foreground">
            Click the bell to inspect feed & mark-as-read
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button
            size="sm"
            variant="outline"
            onClick={pushTestNotification}
            className="text-xs"
          >
            + Push Live Notif
          </Button>
          <NotificationCenter
            notifications={notifications}
            onMarkAsRead={(id) => {
              setNotifications((prev) =>
                prev.map((n) => (n.id === id ? { ...n, read: true } : n))
              )
            }}
            onMarkAllAsRead={() => {
              setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
            }}
            onClearAll={() => setNotifications([])}
          />
        </div>
      </div>
    </div>
  )
}
