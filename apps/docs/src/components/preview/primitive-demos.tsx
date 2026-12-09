import * as React from "react"
import { ChevronDown, Settings, Bell, Plus, Mail, Search } from "lucide-react"
import {
  Accordion,
  Announcement,
  Avatar,
  AvatarGroup,
  Badge,
  Chip,
  Breadcrumb,
  Button,
  CloseButton,
  ButtonGroup,
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
  Kbd,
  Rating,
  Spinner,
  CopyButton,
  AspectRatio,
  PasswordInput,
  TagInput,
  FormField,
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
  HoverCard,
  SegmentedControl,
  Carousel,
  Checkbox,
  ColorPicker,
  Combobox,
  CommandPalette,
  ContextMenuBox,
  Calendar,
  DatePicker,
  Divider,
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  FileDropzone,
  Input,
  Textarea,
  Label,
  Pagination,
  Popover,
  PopoverTrigger,
  PopoverContent,
  Progress,
  CircularProgress,
  RadioGroup,
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
  CardSkeleton,
  Slider,
  Switch,
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
  TooltipProvider,
  Tooltip,
  TooltipTrigger,
  TooltipContent,
  Timeline,
  Stepper,
  NumberInput,
  OtpInput,
  EmptyState,
  DescriptionList,
} from "@etherealui/react"
import {
  InteractiveAlertDemo,
  InteractiveAlertDialogDemo,
  InteractiveDrawerDemo,
  InteractiveModalDemo,
  InteractiveToastDemo,
} from "./interactive-demos"

export const PrimitiveDemoRenderer: React.FC<{ slug: string; sectionId?: string }> = ({
  slug,
  sectionId,
}) => {
  const [comboboxVal, setComboboxVal] = React.useState("us-east")
  const [cmdOpen, setCmdOpen] = React.useState(false)
  const [radioVal, setRadioVal] = React.useState("pro")
  const [sliderVal, setSliderVal] = React.useState(65)

  // Section-specific sub-demos
  if (slug === "avatar" && sectionId === "sizes") {
    return (
      <div className="flex items-center gap-3">
        <Avatar size="xs" fallback="B" tint="blue" />
        <Avatar size="sm" fallback="B" tint="blue" />
        <Avatar size="default" fallback="B" tint="blue" />
        <Avatar size="lg" fallback="B" tint="blue" />
      </div>
    )
  }
  if (slug === "avatar" && sectionId === "initial-tints") {
    return (
      <div className="flex items-center gap-3">
        <Avatar fallback="M" tint="neutral" />
        <Avatar fallback="B" tint="blue" />
        <Avatar fallback="E" tint="emerald" />
        <Avatar fallback="A" tint="amber" />
      </div>
    )
  }
  if (slug === "avatar" && sectionId === "photo") {
    return (
      <AvatarGroup
        max={4}
        items={[
          {
            alt: "Sarah",
            src: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80",
          },
          { alt: "Ben", fallback: "B", tint: "blue" },
          { alt: "Marcus", fallback: "M", tint: "neutral" },
          { alt: "Elena", fallback: "E", tint: "emerald" },
          { alt: "Kenji", fallback: "K", tint: "neutral" },
        ]}
      />
    )
  }
  if (slug === "button" && sectionId === "sizes") {
    return (
      <div className="flex items-center gap-2.5">
        <Button size="sm" variant="outline">
          Small
        </Button>
        <Button size="default" variant="outline">
          Default
        </Button>
        <Button size="lg" variant="primary">
          Large
        </Button>
      </div>
    )
  }
  if (slug === "button" && sectionId === "loading") {
    return (
      <div className="flex items-center gap-3">
        <Button variant="primary" loading>
          Saving changes
        </Button>
        <Button variant="outline" loading>
          Processing
        </Button>
      </div>
    )
  }

  switch (slug) {
    case "alert":
      return <InteractiveAlertDemo />

    case "alert-dialog":
      return <InteractiveAlertDialogDemo />

    case "accordion":
      return (
        <Accordion
          className="max-w-md"
          items={[
            {
              id: "item-1",
              title: "How does automatic theme switching work?",
              content:
                "All components use semantic CSS variables that adapt to light and dark mode automatically.",
            },
            {
              id: "item-2",
              title: "Can I copy individual components without installing the full package?",
              content:
                "Yes. Use the CLI or copy the source code directly from the Manual tab.",
            },
            {
              id: "item-3",
              title: "Are enterprise blocks included for free?",
              content:
                "Every component, dashboard block, and template is 100% open-source under the MIT license.",
            },
          ]}
        />
      )

    case "announcement":
      return (
        <Announcement
          tag="New"
          title="Introducing 35+ light & dark mode components"
          href="/components/avatar"
        />
      )

    case "avatar":
      return (
        <div className="flex items-center gap-3">
          <Avatar
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80"
            alt="Sarah Jenkins"
          />
          <Avatar fallback="B" tint="blue" />
          <Avatar fallback="M" tint="neutral" />
        </div>
      )

    case "badge":
      return (
        <div className="flex flex-wrap items-center gap-2.5">
          <Badge variant="default">Neutral</Badge>
          <Badge variant="blue" dot>
            Active
          </Badge>
          <Badge variant="emerald" dot>
            Completed
          </Badge>
          <Badge variant="amber" dot>
            Pending
          </Badge>
          <Badge variant="rose" dot>
            Failed
          </Badge>
        </div>
      )

    case "breadcrumb":
      return (
        <Breadcrumb
          items={[
            { label: "Workspace", href: "#" },
            { label: "Components", href: "/components" },
            { label: "Breadcrumb" },
          ]}
        />
      )

    case "button":
      return (
        <div className="flex flex-wrap items-center gap-2.5">
          <Button variant="default">Default</Button>
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="destructive">Delete</Button>
        </div>
      )

    case "button-group":
      return (
        <ButtonGroup>
          <Button variant="ghost" size="sm">
            Day
          </Button>
          <Button variant="secondary" size="sm">
            Week
          </Button>
          <Button variant="ghost" size="sm">
            Month
          </Button>
        </ButtonGroup>
      )

    case "carousel":
      return <Carousel />

    // CHARTS
    case "checkbox":
      return (
        <div className="space-y-3">
          <label className="flex items-center gap-2.5 text-xs font-medium text-zinc-800 dark:text-zinc-200 cursor-pointer">
            <Checkbox defaultChecked />
            <span>Send weekly analytics digest via email</span>
          </label>
          <label className="flex items-center gap-2.5 text-xs font-medium text-zinc-800 dark:text-zinc-200 cursor-pointer">
            <Checkbox />
            <span>Require two-factor authentication for all members</span>
          </label>
        </div>
      )

    case "chip":
      return (
        <div className="flex flex-wrap items-center gap-2">
          <Chip active onRemove={() => {}}>
            Status: Active
          </Chip>
          <Chip onRemove={() => {}}>Plan: Enterprise</Chip>
          <Chip>Region: US-East</Chip>
        </div>
      )

    case "close-button":
      return (
        <div className="flex items-center gap-3">
          <CloseButton size="sm" />
          <CloseButton size="default" />
        </div>
      )

    case "color-picker":
      return <ColorPicker />

    case "combobox":
      return (
        <Combobox
          className="w-64"
          value={comboboxVal}
          onValueChange={setComboboxVal}
          options={[
            { value: "us-east", label: "US East (N. Virginia)", badge: "Primary" },
            { value: "eu-central", label: "EU Central (Frankfurt)", badge: "EU" },
            { value: "ap-south", label: "Asia Pacific (Singapore)", badge: "APAC" },
          ]}
        />
      )

    case "command-palette":
      return (
        <>
          <Button variant="outline" onClick={() => setCmdOpen(true)}>
            Open Command Palette (⌘K)
          </Button>
          <CommandPalette
            open={cmdOpen}
            onOpenChange={setCmdOpen}
            enableGlobalShortcut={false}
          />
        </>
      )

    case "card":
      return (
        <Card className="w-full max-w-sm">
          <CardHeader>
            <CardTitle>Create Project</CardTitle>
            <CardDescription>Deploy your new project in one click.</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-xs text-zinc-500">
              Connect your GitHub repository and automatically configure CI/CD pipelines.
            </p>
          </CardContent>
          <CardFooter className="flex justify-between">
            <Button variant="outline" size="sm">Cancel</Button>
            <Button size="sm">Deploy</Button>
          </CardFooter>
        </Card>
      )

    case "kbd":
      return (
        <div className="flex items-center gap-2">
          <span className="text-xs text-zinc-500">Quick Search:</span>
          <Kbd>⌘</Kbd>
          <Kbd>K</Kbd>
        </div>
      )

    case "rating":
      return (
        <div className="flex items-center gap-3">
          <Rating defaultValue={4} />
          <span className="text-xs font-medium text-zinc-600 dark:text-zinc-400">
            4 / 5 Stars
          </span>
        </div>
      )

    case "spinner":
      return (
        <div className="flex items-center gap-4">
          <Spinner size="sm" />
          <Spinner size="md" variant="primary" />
          <Spinner size="lg" />
        </div>
      )

    case "copy-button":
      return (
        <div className="flex items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 p-2 dark:border-zinc-800 dark:bg-zinc-900">
          <code className="text-xs font-mono text-zinc-700 dark:text-zinc-300">
            npm i @etherealui/react
          </code>
          <CopyButton value="npm i @etherealui/react" />
        </div>
      )

    case "aspect-ratio":
      return (
        <div className="w-80 rounded-xl overflow-hidden border border-zinc-200 dark:border-zinc-800">
          <AspectRatio ratio={16 / 9}>
            <div className="h-full w-full bg-linear-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-semibold text-xs">
              16 : 9 Aspect Ratio
            </div>
          </AspectRatio>
        </div>
      )

    case "password-input":
      return (
        <div className="w-full max-w-xs space-y-2">
          <PasswordInput placeholder="Enter strong password..." showStrengthMeter />
        </div>
      )

    case "tag-input":
      return (
        <div className="w-full max-w-sm space-y-2">
          <TagInput defaultValue={["React", "TypeScript", "Tailwind"]} placeholder="Add skill..." />
        </div>
      )

    case "form-field":
      return (
        <div className="w-full max-w-xs space-y-4">
          <FormField label="Organization Name" required description="Public company or team display name.">
            <Input placeholder="Acme Corp" />
          </FormField>
        </div>
      )

    case "collapsible":
      return (
        <Collapsible className="w-80 rounded-xl border border-zinc-200 bg-white p-4 shadow-2xs dark:border-zinc-800 dark:bg-zinc-950">
          <CollapsibleTrigger>Advanced Security Configuration</CollapsibleTrigger>
          <CollapsibleContent className="pt-2 text-xs text-zinc-500 dark:text-zinc-400">
            Configure biometric keys, session revocation thresholds, and hardware security token verification.
          </CollapsibleContent>
        </Collapsible>
      )

    case "hover-card":
      return (
        <div className="flex items-center gap-2">
          <span className="text-xs text-zinc-500">Collaborator:</span>
          <HoverCard
            content={
              <div className="space-y-1">
                <p className="font-medium text-zinc-900 dark:text-zinc-100">Elena Rostova</p>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  Principal Design Architect @ Ethereal Labs. Specializing in OKLCH palettes and design systems.
                </p>
              </div>
            }
          >
            <span className="text-xs font-semibold text-blue-600 underline cursor-pointer dark:text-blue-400">
              @elena
            </span>
          </HoverCard>
        </div>
      )

    case "segmented-control":
      return (
        <SegmentedControl
          defaultValue="monthly"
          options={[
            { label: "Daily", value: "daily" },
            { label: "Monthly", value: "monthly" },
            { label: "Quarterly", value: "quarterly" },
            { label: "Yearly", value: "yearly" },
          ]}
        />
      )

    case "context-menu":
      return (
        <ContextMenuBox
          actions={[
            { label: "View details", shortcut: "⌘ I" },
            { label: "Duplicate row", shortcut: "⌘ D" },
            { label: "Delete record", shortcut: "⌘ ⌫", destructive: true },
          ]}
          className="flex h-36 w-full max-w-xs items-center justify-center rounded-xl border border-dashed border-zinc-300 bg-white/50 text-xs text-zinc-500 dark:border-zinc-700 dark:bg-zinc-900/40"
        >
          Right-click anywhere inside this box
        </ContextMenuBox>
      )

    case "calendar":
    case "date-calendar":
      return (
        <div className="flex flex-col items-center gap-3">
          <Calendar />
        </div>
      )

    case "date-picker":
      return (
        <div className="flex flex-col items-center gap-3">
          <DatePicker />
        </div>
      )

    case "divider":
      return (
        <div className="w-full max-w-xs space-y-4">
          <Divider />
          <Divider label="Or continue with" />
        </div>
      )

    case "drawer":
    case "sheet":
      return <InteractiveDrawerDemo />

    case "dropdown":
      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline">
              Options
              <ChevronDown className="h-3.5 w-3.5 text-zinc-400" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem shortcut="⌘ E">Edit profile</DropdownMenuItem>
            <DropdownMenuItem shortcut="⌘ D">Duplicate</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem destructive shortcut="⌘ ⌫">
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      )

    case "file-upload":
      return <FileDropzone className="w-full max-w-md" />

    case "icon-button":
      return (
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon" aria-label="Settings">
            <Settings className="h-4 w-4" />
          </Button>
          <Button variant="secondary" size="icon" aria-label="Notifications">
            <Bell className="h-4 w-4" />
          </Button>
          <Button variant="primary" size="icon" aria-label="Add">
            <Plus className="h-4 w-4" />
          </Button>
        </div>
      )

    case "input":
      return (
        <div className="w-full max-w-xs space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="demo-email">Email address</Label>
            <Input id="demo-email" type="email" placeholder="you@ethereal.dev" leftIcon={<Mail className="h-4 w-4" />} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="demo-url">Workspace subdomain</Label>
            <Input
              id="demo-url"
              prefixText="https://"
              suffixText=".ethereal.dev"
              defaultValue="acme-corp"
            />
          </div>
          <div className="space-y-1.5">
            <Label optional>Search filter</Label>
            <Input placeholder="Filter records or keywords..." leftIcon={<Search className="h-4 w-4" />} />
          </div>
        </div>
      )

    case "modal":
      return <InteractiveModalDemo />

    case "pagination":
      return <Pagination totalPages={5} initialPage={2} />

    case "popover":
      return (
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline">Configure dimensions</Button>
          </PopoverTrigger>
          <PopoverContent className="space-y-3">
            <div className="text-xs font-semibold">Dimensions</div>
            <div className="space-y-1.5">
              <Label>Max width</Label>
              <Input defaultValue="100%" />
            </div>
          </PopoverContent>
        </Popover>
      )

    case "progress":
      return (
        <div className="flex items-center gap-6 w-full max-w-xs">
          <CircularProgress value={72} variant="blue" />
          <Progress
            value={72}
            label="Storage used"
            showValue
            className="flex-1"
          />
        </div>
      )

    case "radio-group":
      return (
        <RadioGroup
          className="w-full max-w-xs"
          value={radioVal}
          onValueChange={setRadioVal}
          options={[
            {
              value: "starter",
              label: "Starter — Free",
              description: "Up to 3 team members and 5 projects.",
            },
            {
              value: "pro",
              label: "Pro — $29/mo",
              description: "Unlimited projects and custom domains.",
            },
          ]}
        />
      )

    case "select":
      return (
        <Select defaultValue="admin">
          <SelectTrigger className="w-56">
            <SelectValue placeholder="Select role" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="owner">Workspace Owner</SelectItem>
            <SelectItem value="admin">Administrator</SelectItem>
            <SelectItem value="member">Member</SelectItem>
          </SelectContent>
        </Select>
      )

    case "skeleton":
      return <CardSkeleton className="w-full max-w-xs" />

    case "slider":
      return (
        <Slider
          value={sliderVal}
          onValueChange={setSliderVal}
          label="Alert threshold"
          className="w-full max-w-xs"
        />
      )

    case "switch":
      return (
        <label className="flex items-center gap-3 text-xs font-medium text-zinc-800 dark:text-zinc-200 cursor-pointer">
          <Switch defaultChecked />
          <span>Enable automatic daily backups</span>
        </label>
      )

    case "table":
      return (
        <div className="w-full max-w-lg overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950/50">
              <tr>
                <th className="px-4 py-2.5 font-medium text-zinc-500">Member</th>
                <th className="px-4 py-2.5 font-medium text-zinc-500">Status</th>
                <th className="px-4 py-2.5 font-medium text-zinc-500 text-right">
                  Role
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
              <tr>
                <td className="px-4 py-2.5 flex items-center gap-2.5">
                  <Avatar fallback="SR" tint="blue" size="xs" />
                  <span className="font-medium text-zinc-900 dark:text-zinc-100">
                    Saeful Rohman
                  </span>
                </td>
                <td className="px-4 py-2.5">
                  <Badge variant="emerald" dot>
                    Active
                  </Badge>
                </td>
                <td className="px-4 py-2.5 text-right text-zinc-500">Owner</td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 flex items-center gap-2.5">
                  <Avatar fallback="ER" tint="neutral" size="xs" />
                  <span className="font-medium text-zinc-900 dark:text-zinc-100">
                    Elena Rostova
                  </span>
                </td>
                <td className="px-4 py-2.5">
                  <Badge variant="blue" dot>
                    Online
                  </Badge>
                </td>
                <td className="px-4 py-2.5 text-right text-zinc-500">Admin</td>
              </tr>
            </tbody>
          </table>
        </div>
      )

    case "tabs":
      return (
        <Tabs defaultValue="overview" className="w-full max-w-xs">
          <TabsList variant="segmented">
            <TabsTrigger variant="segmented" value="overview">
              Overview
            </TabsTrigger>
            <TabsTrigger variant="segmented" value="analytics">
              Analytics
            </TabsTrigger>
            <TabsTrigger variant="segmented" value="reports">
              Reports
            </TabsTrigger>
          </TabsList>
          <TabsContent value="overview" className="text-xs text-zinc-500 pt-2">
            Overview metrics and recent activity.
          </TabsContent>
          <TabsContent value="analytics" className="text-xs text-zinc-500 pt-2">
            Real-time conversion and retention breakdowns.
          </TabsContent>
          <TabsContent value="reports" className="text-xs text-zinc-500 pt-2">
            Downloadable CSV and PDF statements.
          </TabsContent>
        </Tabs>
      )

    case "textarea":
      return (
        <div className="w-full max-w-xs space-y-1.5">
          <Label optional>Project description</Label>
          <Textarea autoResize placeholder="Write a short summary..." />
        </div>
      )

    case "toast":
      return <InteractiveToastDemo />

    case "tooltip":
      return (
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="outline">Hover me</Button>
            </TooltipTrigger>
            <TooltipContent>Add to workspace library</TooltipContent>
          </Tooltip>
        </TooltipProvider>
      )

    // BLOCKS
    // NEW ENTERPRISE PRIMITIVES
    case "timeline":
      return <Timeline />

    case "stepper":
      return <Stepper />

    case "number-input":
      return <NumberInput />

    case "otp-input":
      return <OtpInput />

    case "empty-state":
      return <EmptyState />

    case "description-list":
      return <DescriptionList />

    default:
      return (
        <div className="flex items-center gap-3">
          <Avatar fallback="B" tint="blue" />
          <Avatar fallback="M" tint="neutral" />
        </div>
      )
  }
}
