export type RegistryCategory = "primitives" | "charts" | "blocks" | "templates"

export interface RegistryVariantSection {
  id: string
  title: string
  description: string
  code: string
}

export interface RegistryItem {
  slug: string
  title: string
  category: RegistryCategory
  subcategory: string
  description: string
  isNew?: boolean
  dependencies: string[]
  sourceFile: string
  code: string
  sections: RegistryVariantSection[]
}

export const REGISTRY_ITEMS: RegistryItem[] = [
  // ============================================================================
  // BASE COMPONENTS (One-by-one, matching BoardUI sidebar)
  // ============================================================================
  {
    slug: "alert",
    title: "Alert",
    category: "primitives",
    subcategory: "Base",
    description:
      "Contextual feedback banners for system alerts, warnings, errors, and informational callouts.",
    isNew: true,
    dependencies: ["lucide-react", "class-variance-authority"],
    sourceFile: "packages/ui/src/primitives/alert.tsx",
    code: `import { Alert, AlertTitle, AlertDescription } from "@etherealui/react"

export function AlertDemo() {
  return (
    <div className="space-y-3 max-w-md">
      <Alert variant="info">
        <AlertTitle>System Update Available</AlertTitle>
        <AlertDescription>
          A new version of the dashboard runtime has been deployed.
        </AlertDescription>
      </Alert>

      <Alert variant="success">
        <AlertTitle>Payment Successful</AlertTitle>
        <AlertDescription>
          Your monthly subscription payment has cleared.
        </AlertDescription>
      </Alert>

      <Alert variant="warning">
        <AlertTitle>High CPU Utilization</AlertTitle>
        <AlertDescription>
          Worker pod-09 exceeded 85% CPU capacity.
        </AlertDescription>
      </Alert>

      <Alert variant="destructive" onClose={() => console.log("dismissed")}>
        <AlertTitle>Connection Dropped</AlertTitle>
        <AlertDescription>
          Database cluster replica is unreachable.
        </AlertDescription>
      </Alert>
    </div>
  )
}`,
    sections: [
      {
        id: "variants",
        title: "Alert Variants",
        description: "Supports default, info, success, warning, and destructive variants.",
        code: `<Alert variant="warning">
  <AlertTitle>Warning</AlertTitle>
  <AlertDescription>Resource threshold exceeded.</AlertDescription>
</Alert>`,
      },
    ],
  },
  {
    slug: "alert-dialog",
    title: "Alert Dialog",
    category: "primitives",
    subcategory: "Base",
    description:
      "A modal confirmation dialog that interrupts the user with important content and requires an explicit confirmation or cancellation.",
    isNew: true,
    dependencies: ["@radix-ui/react-alert-dialog", "lucide-react"],
    sourceFile: "packages/ui/src/primitives/alert-dialog.tsx",
    code: `import {
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogAction,
  AlertDialogCancel,
  Button
} from "@etherealui/react"

export function AlertDialogDemo() {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="destructive">Delete Project</Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. This will permanently delete the project
            and remove all associated databases.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction variant="destructive">
            Yes, Delete Project
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}`,
    sections: [],
  },
  {
    slug: "accordion",
    title: "Accordion",
    category: "primitives",
    subcategory: "Base",
    description:
      "Vertically stacked collapsible panels for FAQs, settings sections, and progressive disclosure.",
    isNew: true,
    dependencies: ["lucide-react"],
    sourceFile: "packages/ui/src/primitives/dialog.tsx",
    code: `import { Accordion } from "@etherealui/react"

export function AccordionDemo() {
  return (
    <Accordion
      className="max-w-md"
      items={[
        {
          id: "item-1",
          title: "How does automatic theme switching work?",
          content: "All components use semantic CSS variables that adapt to light and dark mode automatically.",
        },
        {
          id: "item-2",
          title: "Can I copy individual components without installing the full package?",
          content: "Yes. Use the CLI or copy the source code directly from the Manual tab.",
        },
        {
          id: "item-3",
          title: "Are enterprise blocks included for free?",
          content: "Every component, dashboard block, and template is 100% open-source under the MIT license.",
        },
      ]}
    />
  )
}`,
    sections: [
      {
        id: "default-open",
        title: "Default expanded state",
        description: "Pass defaultOpenId to control which item starts expanded on mount.",
        code: `<Accordion defaultOpenId="item-2" items={items} />`,
      },
    ],
  },
  {
    slug: "announcement",
    title: "Announcement",
    category: "primitives",
    subcategory: "Base",
    description:
      "A compact pill banner with a highlight badge and directional arrow for product launches and changelogs.",
    isNew: true,
    dependencies: ["lucide-react"],
    sourceFile: "packages/ui/src/primitives/dialog.tsx",
    code: `import { Announcement } from "@etherealui/react"

export function AnnouncementDemo() {
  return (
    <Announcement
      tag="New"
      title="Introducing 35+ light & dark mode components"
      href="/components/avatar"
    />
  )
}`,
    sections: [
      {
        id: "tags",
        title: "Custom tag labels",
        description: "Customize the leading pill text for releases, beta features, or announcements.",
        code: `<Announcement tag="v1.0" title="Explore our new dashboard blocks" />`,
      },
    ],
  },
  {
    slug: "avatar",
    title: "Avatar",
    category: "primitives",
    subcategory: "Base",
    description:
      "A photo or initials avatar in four sizes (20 / 24 / 32 / 36px) with neutral and blue initial tints - used across tables, breadcrumbs, menus, and the sidebar.",
    dependencies: ["class-variance-authority"],
    sourceFile: "packages/ui/src/primitives/avatar.tsx",
    code: `import { Avatar } from "@etherealui/react"

export function AvatarDemo() {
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
}`,
    sections: [
      {
        id: "sizes",
        title: "Sizes",
        description: "Four standard sizes (20px xs, 24px sm, 32px default, and 36px lg) for dense tables or profile headers.",
        code: `<div className="flex items-center gap-3">
  <Avatar size="xs" fallback="B" tint="blue" />
  <Avatar size="sm" fallback="B" tint="blue" />
  <Avatar size="default" fallback="B" tint="blue" />
  <Avatar size="lg" fallback="B" tint="blue" />
</div>`,
      },
      {
        id: "initial-tints",
        title: "Initial tints",
        description: "Use neutral, blue, emerald, or amber tints when a user photo is unavailable.",
        code: `<div className="flex items-center gap-3">
  <Avatar fallback="M" tint="neutral" />
  <Avatar fallback="B" tint="blue" />
  <Avatar fallback="E" tint="emerald" />
  <Avatar fallback="A" tint="amber" />
</div>`,
      },
      {
        id: "photo",
        title: "Photo & Avatar Group",
        description: "Stack multiple avatars with an automatic overflow counter.",
        code: `<AvatarGroup
  max={4}
  items={[
    { alt: "Sarah", src: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80" },
    { alt: "Ben", fallback: "B", tint: "blue" },
    { alt: "Marcus", fallback: "M", tint: "neutral" },
    { alt: "Elena", fallback: "E", tint: "emerald" },
    { alt: "Kenji", fallback: "K", tint: "neutral" },
  ]}
/>`,
      },
    ],
  },
  {
    slug: "badge",
    title: "Badge",
    category: "primitives",
    subcategory: "Base",
    description:
      "Compact status indicators and semantic labels with optional dot indicators for tables, cards, and navigation items.",
    dependencies: ["class-variance-authority"],
    sourceFile: "packages/ui/src/primitives/badge.tsx",
    code: `import { Badge } from "@etherealui/react"

export function BadgeDemo() {
  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <Badge variant="default">Neutral</Badge>
      <Badge variant="blue" dot>Active</Badge>
      <Badge variant="emerald" dot>Completed</Badge>
      <Badge variant="amber" dot>Pending</Badge>
      <Badge variant="rose" dot>Failed</Badge>
    </div>
  )
}`,
    sections: [
      {
        id: "dot-indicators",
        title: "Status dots",
        description: "Add the dot prop to display a status indicator circle next to the label.",
        code: `<Badge variant="emerald" dot>Operational</Badge>`,
      },
    ],
  },
  {
    slug: "breadcrumb",
    title: "Breadcrumb",
    category: "primitives",
    subcategory: "Base",
    description:
      "Displays the current page hierarchy within a workspace so users can navigate back to parent views.",
    dependencies: ["lucide-react"],
    sourceFile: "packages/ui/src/primitives/dialog.tsx",
    code: `import { Breadcrumb } from "@etherealui/react"

export function BreadcrumbDemo() {
  return (
    <Breadcrumb
      items={[
        { label: "Workspace", href: "#" },
        { label: "Components", href: "/components" },
        { label: "Breadcrumb" },
      ]}
    />
  )
}`,
    sections: [],
  },
  {
    slug: "button",
    title: "Button",
    category: "primitives",
    subcategory: "Base",
    description:
      "Interactive button primitive with six semantic variants, four sizes, and built-in loading spinner support.",
    dependencies: ["@radix-ui/react-slot", "class-variance-authority", "lucide-react"],
    sourceFile: "packages/ui/src/primitives/button.tsx",
    code: `import { Button } from "@etherealui/react"

export function ButtonDemo() {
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
}`,
    sections: [
      {
        id: "sizes",
        title: "Sizes",
        description: "Available in small (32px), default (36px), large (40px), and square icon sizes.",
        code: `<div className="flex items-center gap-2.5">
  <Button size="sm" variant="outline">Small</Button>
  <Button size="default" variant="outline">Default</Button>
  <Button size="lg" variant="primary">Large</Button>
</div>`,
      },
      {
        id: "loading",
        title: "Loading state",
        description: "Pass loading={true} to disable interaction and render an inline spinner.",
        code: `<Button variant="primary" loading>Saving changes</Button>`,
      },
    ],
  },
  {
    slug: "button-group",
    title: "Button Group",
    category: "primitives",
    subcategory: "Base",
    description:
      "Groups related action buttons or view toggles into a unified segmented container.",
    dependencies: ["lucide-react"],
    sourceFile: "packages/ui/src/primitives/button.tsx",
    code: `import { Button, ButtonGroup } from "@etherealui/react"

export function ButtonGroupDemo() {
  return (
    <ButtonGroup>
      <Button variant="ghost" size="sm">Day</Button>
      <Button variant="secondary" size="sm">Week</Button>
      <Button variant="ghost" size="sm">Month</Button>
    </ButtonGroup>
  )
}`,
    sections: [],
  },
  {
    slug: "carousel",
    title: "Carousel",
    category: "primitives",
    subcategory: "Base",
    description:
      "A stepped card switcher for cycling through metric highlights, onboarding steps, or media slides.",
    isNew: true,
    dependencies: ["lucide-react"],
    sourceFile: "packages/ui/src/primitives/date-picker.tsx",
    code: `import { Carousel } from "@etherealui/react"

export function CarouselDemo() {
  return <Carousel />
}`,
    sections: [],
  },
  {
    slug: "checkbox",
    title: "Checkbox",
    category: "primitives",
    subcategory: "Base",
    description:
      "Accessible Radix UI checkbox control for forms, bulk table row selection, and filter lists.",
    dependencies: ["@radix-ui/react-checkbox", "lucide-react"],
    sourceFile: "packages/ui/src/primitives/switch.tsx",
    code: `import { Checkbox } from "@etherealui/react"

export function CheckboxDemo() {
  return (
    <div className="space-y-3">
      <label className="flex items-center gap-2.5 text-xs font-medium cursor-pointer">
        <Checkbox defaultChecked />
        <span>Send weekly analytics digest via email</span>
      </label>
      <label className="flex items-center gap-2.5 text-xs font-medium cursor-pointer">
        <Checkbox />
        <span>Require two-factor authentication for all members</span>
      </label>
    </div>
  )
}`,
    sections: [],
  },
  {
    slug: "chip",
    title: "Chip",
    category: "primitives",
    subcategory: "Base",
    description:
      "Interactive pill tags with optional remove buttons for active filters, multi-select inputs, and categories.",
    dependencies: ["lucide-react"],
    sourceFile: "packages/ui/src/primitives/badge.tsx",
    code: `import { Chip } from "@etherealui/react"

export function ChipDemo() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Chip active onRemove={() => {}}>Status: Active</Chip>
      <Chip onRemove={() => {}}>Plan: Enterprise</Chip>
      <Chip>Region: US-East</Chip>
    </div>
  )
}`,
    sections: [],
  },
  {
    slug: "close-button",
    title: "Close Button",
    category: "primitives",
    subcategory: "Base",
    description:
      "Standardized dismiss button for modals, drawers, alerts, and toast notifications.",
    dependencies: ["lucide-react"],
    sourceFile: "packages/ui/src/primitives/button.tsx",
    code: `import { CloseButton } from "@etherealui/react"

export function CloseButtonDemo() {
  return (
    <div className="flex items-center gap-3">
      <CloseButton size="sm" />
      <CloseButton size="default" />
    </div>
  )
}`,
    sections: [],
  },
  {
    slug: "color-picker",
    title: "Color Picker",
    category: "primitives",
    subcategory: "Base",
    description:
      "Interactive color selector supporting semantic theme roles (Primary, Secondary, Accent), standard swatches, custom hex inputs, EyeDropper API, and native spectrum picker.",
    isNew: true,
    dependencies: ["lucide-react"],
    sourceFile: "packages/ui/src/primitives/color-picker.tsx",
    code: `import { ColorPicker } from "@etherealui/react"

export function ColorPickerDemo() {
  return <ColorPicker />
}`,
    sections: [],
  },
  {
    slug: "combobox",
    title: "Combobox",
    category: "primitives",
    subcategory: "Base",
    description:
      "Searchable dropdown selector with instant filtering, checkmarks, and optional right-aligned metadata badges.",
    isNew: true,
    dependencies: ["@radix-ui/react-popover", "lucide-react"],
    sourceFile: "packages/ui/src/primitives/select.tsx",
    code: `import * as React from "react"
import { Combobox } from "@etherealui/react"

export function ComboboxDemo() {
  const [value, setValue] = React.useState("us-east")
  return (
    <Combobox
      className="w-64"
      value={value}
      onValueChange={setValue}
      options={[
        { value: "us-east", label: "US East (N. Virginia)", badge: "Primary" },
        { value: "eu-central", label: "EU Central (Frankfurt)", badge: "EU" },
        { value: "ap-south", label: "Asia Pacific (Singapore)", badge: "APAC" },
      ]}
    />
  )
}`,
    sections: [],
  },
  {
    slug: "command-palette",
    title: "Command Palette",
    category: "primitives",
    subcategory: "Base",
    description:
      "Keyboard-first Cmd+K search modal with categorized results and shortcut hints.",
    isNew: true,
    dependencies: ["@radix-ui/react-dialog", "lucide-react"],
    sourceFile: "packages/ui/src/primitives/command-palette.tsx",
    code: `import * as React from "react"
import { CommandPalette, Button } from "@etherealui/react"

export function CommandPaletteDemo() {
  const [open, setOpen] = React.useState(false)
  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>
        Open Command Palette (⌘K)
      </Button>
      <CommandPalette open={open} onOpenChange={setOpen} />
    </>
  )
}`,
    sections: [],
  },
  {
    slug: "card",
    title: "Card",
    category: "primitives",
    subcategory: "Base",
    description:
      "Composable card container with header, title, description, content, and footer primitives.",
    isNew: true,
    dependencies: [],
    sourceFile: "packages/ui/src/primitives/card.tsx",
    code: `import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
  Button
} from "@etherealui/react"

export function CardDemo() {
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
}`,
    sections: [],
  },
  {
    slug: "kbd",
    title: "Kbd",
    category: "primitives",
    subcategory: "Base",
    description:
      "Keyboard shortcut badge for key combinations and command palette triggers.",
    isNew: true,
    dependencies: [],
    sourceFile: "packages/ui/src/primitives/kbd.tsx",
    code: `import { Kbd } from "@etherealui/react"

export function KbdDemo() {
  return (
    <div className="flex items-center gap-2">
      <span className="text-xs text-zinc-500">Quick Search:</span>
      <Kbd>⌘</Kbd>
      <Kbd>K</Kbd>
    </div>
  )
}`,
    sections: [],
  },
  {
    slug: "rating",
    title: "Rating",
    category: "primitives",
    subcategory: "Base",
    description:
      "Interactive or read-only star rating input with hover feedback and half-star support.",
    isNew: true,
    dependencies: ["lucide-react"],
    sourceFile: "packages/ui/src/primitives/rating.tsx",
    code: `import * as React from "react"
import { Rating } from "@etherealui/react"

export function RatingDemo() {
  const [rate, setRate] = React.useState(4)
  return (
    <div className="flex items-center gap-3">
      <Rating value={rate} onChange={setRate} />
      <span className="text-xs font-medium text-zinc-600 dark:text-zinc-400">
        {rate} / 5 Stars
      </span>
    </div>
  )
}`,
    sections: [],
  },
  {
    slug: "spinner",
    title: "Spinner",
    category: "primitives",
    subcategory: "Base",
    description:
      "Standalone circular spinning loader with multiple sizes and color variants.",
    isNew: true,
    dependencies: ["lucide-react"],
    sourceFile: "packages/ui/src/primitives/spinner.tsx",
    code: `import { Spinner } from "@etherealui/react"

export function SpinnerDemo() {
  return (
    <div className="flex items-center gap-4">
      <Spinner size="sm" />
      <Spinner size="md" variant="primary" />
      <Spinner size="lg" />
    </div>
  )
}`,
    sections: [],
  },
  {
    slug: "copy-button",
    title: "Copy Button",
    category: "primitives",
    subcategory: "Base",
    description:
      "One-click clipboard copy button with feedback status and timeout transitions.",
    isNew: true,
    dependencies: ["lucide-react"],
    sourceFile: "packages/ui/src/primitives/copy-button.tsx",
    code: `import { CopyButton } from "@etherealui/react"

export function CopyButtonDemo() {
  return (
    <div className="flex items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 p-2 dark:border-zinc-800 dark:bg-zinc-900">
      <code className="text-xs font-mono text-zinc-700 dark:text-zinc-300">
        npm i @etherealui/react
      </code>
      <CopyButton value="npm i @etherealui/react" />
    </div>
  )
}`,
    sections: [],
  },
  {
    slug: "aspect-ratio",
    title: "Aspect Ratio",
    category: "primitives",
    subcategory: "Base",
    description:
      "Container primitive that enforces a desired width-to-height ratio for images and media.",
    isNew: true,
    dependencies: [],
    sourceFile: "packages/ui/src/primitives/aspect-ratio.tsx",
    code: `import { AspectRatio } from "@etherealui/react"

export function AspectRatioDemo() {
  return (
    <div className="w-80 rounded-xl overflow-hidden border border-zinc-200 dark:border-zinc-800">
      <AspectRatio ratio={16 / 9}>
        <div className="h-full w-full bg-linear-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-semibold text-xs">
          16 : 9 Aspect Ratio
        </div>
      </AspectRatio>
    </div>
  )
}`,
    sections: [],
  },
  {
    slug: "password-input",
    title: "Password Input",
    category: "primitives",
    subcategory: "Base",
    description:
      "Secure password text input with visibility toggle and optional real-time strength meter.",
    isNew: true,
    dependencies: ["lucide-react"],
    sourceFile: "packages/ui/src/primitives/password-input.tsx",
    code: `import * as React from "react"
import { PasswordInput } from "@etherealui/react"

export function PasswordInputDemo() {
  const [val, setVal] = React.useState("")
  return (
    <div className="w-full max-w-xs">
      <PasswordInput
        value={val}
        onChange={(e) => setVal(e.target.value)}
        placeholder="Enter password..."
        showStrengthMeter
      />
    </div>
  )
}`,
    sections: [],
  },
  {
    slug: "tag-input",
    title: "Tag Input",
    category: "primitives",
    subcategory: "Base",
    description:
      "Multi-value chip tag input with Enter/comma separators and backspace removal.",
    isNew: true,
    dependencies: ["lucide-react"],
    sourceFile: "packages/ui/src/primitives/tag-input.tsx",
    code: `import * as React from "react"
import { TagInput } from "@etherealui/react"

export function TagInputDemo() {
  const [tags, setTags] = React.useState(["React", "TypeScript", "Tailwind"])
  return (
    <div className="w-full max-w-sm">
      <TagInput value={tags} onChange={setTags} placeholder="Add skill..." />
    </div>
  )
}`,
    sections: [],
  },
  {
    slug: "form-field",
    title: "Form Field",
    category: "primitives",
    subcategory: "Base",
    description:
      "Form input layout wrapper handling label, required asterisk, description, and validation errors.",
    isNew: true,
    dependencies: [],
    sourceFile: "packages/ui/src/primitives/form-field.tsx",
    code: `import { FormField, Input } from "@etherealui/react"

export function FormFieldDemo() {
  return (
    <div className="w-full max-w-xs space-y-4">
      <FormField
        label="Organization Name"
        required
        description="Public display name for your team workspace."
      >
        <Input placeholder="Acme Corp" />
      </FormField>
      <FormField
        label="Domain Identifier"
        error="Domain has already been reserved."
      >
        <Input defaultValue="acme" />
      </FormField>
    </div>
  )
}`,
    sections: [],
  },
  {
    slug: "collapsible",
    title: "Collapsible",
    category: "primitives",
    subcategory: "Base",
    description:
      "Single-panel expand and collapse utility with animated trigger chevron.",
    isNew: true,
    dependencies: ["lucide-react"],
    sourceFile: "packages/ui/src/primitives/collapsible.tsx",
    code: `import {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent
} from "@etherealui/react"

export function CollapsibleDemo() {
  return (
    <Collapsible className="w-80 rounded-xl border border-zinc-200 bg-white p-4 shadow-2xs dark:border-zinc-800 dark:bg-zinc-950">
      <CollapsibleTrigger>
        Advanced Security Configuration
      </CollapsibleTrigger>
      <CollapsibleContent className="pt-2 text-xs text-zinc-500 space-y-2">
        <p>Configure hardware security keys (FIDO2) and session revocation policies.</p>
      </CollapsibleContent>
    </Collapsible>
  )
}`,
    sections: [],
  },
  {
    slug: "hover-card",
    title: "Hover Card",
    category: "primitives",
    subcategory: "Base",
    description:
      "Hover-triggered floating preview card with intentional open and close delays.",
    isNew: true,
    dependencies: ["@radix-ui/react-popover"],
    sourceFile: "packages/ui/src/primitives/hover-card.tsx",
    code: `import { HoverCard, Avatar } from "@etherealui/react"

export function HoverCardDemo() {
  return (
    <HoverCard
      content={
        <div className="flex items-start gap-3">
          <Avatar src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80" alt="Elena" />
          <div className="space-y-1">
            <h4 className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">Elena Rostova</h4>
            <p className="text-[11px] text-zinc-500">Lead Design Technologist @ Ethereal UI</p>
          </div>
        </div>
      }
    >
      <span className="text-xs font-semibold text-blue-600 dark:text-blue-400 cursor-pointer underline">
        @elena
      </span>
    </HoverCard>
  )
}`,
    sections: [],
  },
  {
    slug: "segmented-control",
    title: "Segmented Control",
    category: "primitives",
    subcategory: "Base",
    description:
      "Compact sliding toggle button group for filtering views, metrics, or billing cycles.",
    isNew: true,
    dependencies: [],
    sourceFile: "packages/ui/src/primitives/segmented-control.tsx",
    code: `import * as React from "react"
import { SegmentedControl } from "@etherealui/react"

export function SegmentedControlDemo() {
  const [val, setVal] = React.useState("monthly")
  return (
    <SegmentedControl
      value={val}
      onChange={setVal}
      options={[
        { label: "Daily", value: "daily" },
        { label: "Monthly", value: "monthly" },
        { label: "Quarterly", value: "quarterly" },
        { label: "Yearly", value: "yearly" },
      ]}
    />
  )
}`,
    sections: [],
  },
  {
    slug: "context-menu",
    title: "Context Menu",
    category: "primitives",
    subcategory: "Base",
    description:
      "Right-click contextual action menu with keyboard shortcut labels and destructive item styling.",
    isNew: true,
    dependencies: ["lucide-react"],
    sourceFile: "packages/ui/src/primitives/dropdown-menu.tsx",
    code: `import { ContextMenuBox } from "@etherealui/react"

export function ContextMenuDemo() {
  return (
    <ContextMenuBox
      actions={[
        { label: "View details", shortcut: "⌘ I" },
        { label: "Duplicate row", shortcut: "⌘ D" },
        { label: "Delete record", shortcut: "⌘ ⌫", destructive: true },
      ]}
      className="flex h-36 w-80 items-center justify-center rounded-xl border border-dashed border-zinc-300 dark:border-zinc-700 text-xs text-zinc-500"
    >
      Right-click anywhere here
    </ContextMenuBox>
  )
}`,
    sections: [],
  },
  {
    slug: "calendar",
    title: "Calendar",
    category: "primitives",
    subcategory: "Base",
    description:
      "Interactive inline calendar with day, month, and year navigation views and today shortcut.",
    isNew: true,
    dependencies: ["lucide-react"],
    sourceFile: "packages/ui/src/primitives/calendar.tsx",
    code: `import * as React from "react"
import { Calendar } from "@etherealui/react"

export function CalendarDemo() {
  const [date, setDate] = React.useState<Date | null>(new Date())

  return (
    <div className="flex flex-col items-center gap-3">
      <Calendar value={date} onChange={setDate} />
      <p className="text-xs text-zinc-500">
        Selected: {date ? date.toDateString() : "None"}
      </p>
    </div>
  )
}`,
    sections: [],
  },
  {
    slug: "date-calendar",
    title: "Date Calendar",
    category: "primitives",
    subcategory: "Base",
    description:
      "Alias for Calendar primitive with day, month, and year navigation.",
    dependencies: ["lucide-react"],
    sourceFile: "packages/ui/src/primitives/date-calendar.tsx",
    code: `import { Calendar } from "@etherealui/react"

export function DateCalendarDemo() {
  return <Calendar />
}`,
    sections: [],
  },
  {
    slug: "date-picker",
    title: "Date Picker",
    category: "primitives",
    subcategory: "Base",
    description:
      "Popover date input with interactive calendar grid, quick presets, and clear button.",
    dependencies: ["@radix-ui/react-popover", "lucide-react"],
    sourceFile: "packages/ui/src/primitives/date-picker.tsx",
    code: `import * as React from "react"
import { DatePicker } from "@etherealui/react"

export function DatePickerDemo() {
  const [date, setDate] = React.useState<Date | null>(new Date())

  return (
    <div className="flex flex-col items-center gap-3">
      <DatePicker value={date} onChange={setDate} placeholder="Select date..." />
    </div>
  )
}`,
    sections: [],
  },
  {
    slug: "divider",
    title: "Divider",
    category: "primitives",
    subcategory: "Base",
    description:
      "Horizontal structural hairline with an optional centered section label.",
    dependencies: [],
    sourceFile: "packages/ui/src/primitives/dialog.tsx",
    code: `import { Divider } from "@etherealui/react"

export function DividerDemo() {
  return (
    <div className="w-80 space-y-4">
      <Divider />
      <Divider label="Or continue with" />
    </div>
  )
}`,
    sections: [],
  },
  {
    slug: "drawer",
    title: "Drawer (Sheet)",
    category: "primitives",
    subcategory: "Base",
    description:
      "Flexible side modal overlay sliding from the right, left, top, or bottom of the viewport with multiple size presets. (Also aliased as Sheet).",
    isNew: true,
    dependencies: ["@radix-ui/react-dialog", "lucide-react", "class-variance-authority"],
    sourceFile: "packages/ui/src/primitives/drawer.tsx",
    code: `import {
  Drawer,
  DrawerTrigger,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
  DrawerFooter,
  DrawerClose,
  Button
} from "@etherealui/react"

export function DrawerDemo() {
  return (
    <Drawer>
      <DrawerTrigger asChild>
        <Button variant="primary">Open Side Drawer (Sheet)</Button>
      </DrawerTrigger>
      <DrawerContent side="right" size="default">
        <DrawerHeader>
          <DrawerTitle>User Configuration</DrawerTitle>
          <DrawerDescription>Adjust parameters and preferences.</DrawerDescription>
        </DrawerHeader>
        <div className="py-6 text-xs text-muted-foreground">
          Drawer and Sheet share the exact same underlying primitive in Ethereal UI, supporting 4 side directions (right, left, top, bottom) and 5 sizes (sm, default, lg, xl, full).
        </div>
        <DrawerFooter>
          <DrawerClose asChild>
            <Button variant="outline">Close</Button>
          </DrawerClose>
          <Button variant="primary">Save Changes</Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}`,
    sections: [
      {
        id: "sides",
        title: "Slide Sides & Sizes",
        description: "Supports side='right' | 'left' | 'top' | 'bottom' with size='sm' | 'default' | 'lg' | 'xl' | 'full'.",
        code: `<DrawerContent side="left" size="lg">...</DrawerContent>`,
      },
    ],
  },
  {
    slug: "dropdown",
    title: "Dropdown",
    category: "primitives",
    subcategory: "Base",
    description:
      "Accessible menu overlay triggered by a button for row actions, profile menus, and quick settings.",
    dependencies: ["@radix-ui/react-dropdown-menu", "lucide-react"],
    sourceFile: "packages/ui/src/primitives/dropdown-menu.tsx",
    code: `import {
  DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, Button
} from "@etherealui/react"

export function DropdownDemo() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Options</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem shortcut="⌘ E">Edit profile</DropdownMenuItem>
        <DropdownMenuItem shortcut="⌘ D">Duplicate</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem destructive shortcut="⌘ ⌫">Delete</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}`,
    sections: [],
  },
  {
    slug: "file-upload",
    title: "File Upload",
    category: "primitives",
    subcategory: "Base",
    description:
      "Drag-and-drop file upload zone with file size formatting and upload progress bars.",
    dependencies: ["lucide-react"],
    sourceFile: "packages/ui/src/primitives/date-picker.tsx",
    code: `import { FileDropzone } from "@etherealui/react"

export function FileUploadDemo() {
  return <FileDropzone className="w-full max-w-md" />
}`,
    sections: [],
  },
  {
    slug: "icon-button",
    title: "Icon Button",
    category: "primitives",
    subcategory: "Base",
    description:
      "Compact square button designed specifically for toolbar icons, table actions, and navigation controls.",
    dependencies: ["lucide-react"],
    sourceFile: "packages/ui/src/primitives/button.tsx",
    code: `import { Button } from "@etherealui/react"
import { Settings, Bell, Plus } from "lucide-react"

export function IconButtonDemo() {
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
}`,
    sections: [],
  },
  {
    slug: "input",
    title: "Input",
    category: "primitives",
    subcategory: "Base",
    description:
      "Single-line text input supporting leading/trailing icons and fixed text prefixes or suffixes.",
    dependencies: ["lucide-react"],
    sourceFile: "packages/ui/src/primitives/input.tsx",
    code: `import { Input, Label } from "@etherealui/react"

export function InputDemo() {
  return (
    <div className="w-80 space-y-3">
      <div className="space-y-1.5">
        <Label>Email address</Label>
        <Input placeholder="you@example.com" />
      </div>
      <div className="space-y-1.5">
        <Label>Workspace URL</Label>
        <Input prefixText="https://" suffixText=".ethereal.dev" defaultValue="acme" />
      </div>
    </div>
  )
}`,
    sections: [],
  },
  {
    slug: "modal",
    title: "Modal",
    category: "primitives",
    subcategory: "Base",
    description:
      "Centered dialog window with backdrop blur, focus trapping, and accessible keyboard dismissal.",
    dependencies: ["@radix-ui/react-dialog", "lucide-react"],
    sourceFile: "packages/ui/src/primitives/dialog.tsx",
    code: `import {
  Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, Button
} from "@etherealui/react"

export function ModalDemo() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="primary">Open Modal</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create new project</DialogTitle>
          <DialogDescription>
            Deploy a new workspace project in your organization.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button variant="primary" size="sm">Create project</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}`,
    sections: [],
  },
  {
    slug: "pagination",
    title: "Pagination",
    category: "primitives",
    subcategory: "Base",
    description:
      "Page number navigation bar with previous and next buttons for multi-page tables and lists.",
    dependencies: ["lucide-react"],
    sourceFile: "packages/ui/src/primitives/dialog.tsx",
    code: `import { Pagination } from "@etherealui/react"

export function PaginationDemo() {
  return <Pagination totalPages={5} initialPage={2} />
}`,
    sections: [],
  },
  {
    slug: "popover",
    title: "Popover",
    category: "primitives",
    subcategory: "Base",
    description:
      "Floating card anchored to a trigger button for quick settings, filters, and inline forms.",
    dependencies: ["@radix-ui/react-popover"],
    sourceFile: "packages/ui/src/primitives/tooltip.tsx",
    code: `import { Popover, PopoverTrigger, PopoverContent, Button, Input, Label } from "@etherealui/react"

export function PopoverDemo() {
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
}`,
    sections: [],
  },
  {
    slug: "progress",
    title: "Progress",
    category: "primitives",
    subcategory: "Base",
    description:
      "Linear and circular progress bars for quota consumption, onboarding completion, and file uploads.",
    dependencies: [],
    sourceFile: "packages/ui/src/primitives/progress.tsx",
    code: `import { Progress, CircularProgress } from "@etherealui/react"

export function ProgressDemo() {
  return (
    <div className="flex items-center gap-6 w-80">
      <CircularProgress value={72} variant="blue" />
      <Progress value={72} label="Storage used" showValue className="flex-1" />
    </div>
  )
}`,
    sections: [],
  },
  {
    slug: "radio-group",
    title: "Radio Group",
    category: "primitives",
    subcategory: "Base",
    description:
      "Mutually exclusive card selection group for billing plans, roles, and configuration options.",
    dependencies: [],
    sourceFile: "packages/ui/src/primitives/switch.tsx",
    code: `import * as React from "react"
import { RadioGroup } from "@etherealui/react"

export function RadioGroupDemo() {
  const [plan, setPlan] = React.useState("pro")
  return (
    <RadioGroup
      className="w-80"
      value={plan}
      onValueChange={setPlan}
      options={[
        { value: "starter", label: "Starter — Free", description: "Up to 3 team members and 5 projects." },
        { value: "pro", label: "Pro — $29/mo", description: "Unlimited projects and custom domains." },
      ]}
    />
  )
}`,
    sections: [],
  },
  {
    slug: "select",
    title: "Select",
    category: "primitives",
    subcategory: "Base",
    description:
      "Native-feeling accessible dropdown menu built on Radix UI Select primitives.",
    dependencies: ["@radix-ui/react-select", "lucide-react"],
    sourceFile: "packages/ui/src/primitives/select.tsx",
    code: `import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@etherealui/react"

export function SelectDemo() {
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
}`,
    sections: [],
  },
  {
    slug: "skeleton",
    title: "Skeleton",
    category: "primitives",
    subcategory: "Base",
    description:
      "Animated placeholder shapes that preview the layout of cards and tables while data is loading.",
    dependencies: [],
    sourceFile: "packages/ui/src/primitives/skeleton.tsx",
    code: `import { CardSkeleton } from "@etherealui/react"

export function SkeletonDemo() {
  return <CardSkeleton className="w-80" />
}`,
    sections: [],
  },
  {
    slug: "slider",
    title: "Slider",
    category: "primitives",
    subcategory: "Base",
    description:
      "Range input control for selecting numeric values or percentages within a defined interval.",
    dependencies: [],
    sourceFile: "packages/ui/src/primitives/switch.tsx",
    code: `import * as React from "react"
import { Slider } from "@etherealui/react"

export function SliderDemo() {
  const [val, setVal] = React.useState(65)
  return <Slider value={val} onValueChange={setVal} label="Alert threshold" className="w-72" />
}`,
    sections: [],
  },
  {
    slug: "switch",
    title: "Switch",
    category: "primitives",
    subcategory: "Base",
    description:
      "Two-state toggle switch built on Radix UI Switch for instant boolean preferences.",
    dependencies: ["@radix-ui/react-switch"],
    sourceFile: "packages/ui/src/primitives/switch.tsx",
    code: `import { Switch } from "@etherealui/react"

export function SwitchDemo() {
  return (
    <label className="flex items-center gap-3 text-xs font-medium cursor-pointer">
      <Switch defaultChecked />
      <span>Enable automatic backups</span>
    </label>
  )
}`,
    sections: [],
  },
  {
    slug: "table",
    title: "Table",
    category: "primitives",
    subcategory: "Base",
    description:
      "Clean, responsive tabular layout with subtle row hover states, avatars, and status badges.",
    dependencies: [],
    sourceFile: "packages/ui/src/blocks/data-table.tsx",
    code: `import { Avatar, Badge } from "@etherealui/react"

export function SimpleTableDemo() {
  return (
    <div className="w-full max-w-xl overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800">
      <table className="w-full text-left text-xs">
        <thead className="border-b border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900">
          <tr>
            <th className="px-4 py-2.5 font-medium text-zinc-500">Member</th>
            <th className="px-4 py-2.5 font-medium text-zinc-500">Status</th>
            <th className="px-4 py-2.5 font-medium text-zinc-500 text-right">Role</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-200 bg-white dark:divide-zinc-800 dark:bg-zinc-950">
          <tr>
            <td className="px-4 py-2.5 flex items-center gap-2.5">
              <Avatar fallback="SR" tint="blue" size="xs" />
              <span className="font-medium">Saeful Rohman</span>
            </td>
            <td className="px-4 py-2.5"><Badge variant="emerald" dot>Active</Badge></td>
            <td className="px-4 py-2.5 text-right text-zinc-500">Owner</td>
          </tr>
        </tbody>
      </table>
    </div>
  )
}`,
    sections: [],
  },
  {
    slug: "tabs",
    title: "Tabs",
    category: "primitives",
    subcategory: "Base",
    description:
      "Layered content views supporting Segmented, Underline, and Pill trigger styles.",
    dependencies: ["@radix-ui/react-tabs", "class-variance-authority"],
    sourceFile: "packages/ui/src/primitives/tabs.tsx",
    code: `import { Tabs, TabsList, TabsTrigger, TabsContent } from "@etherealui/react"

export function TabsDemo() {
  return (
    <Tabs defaultValue="overview" className="w-80">
      <TabsList variant="segmented">
        <TabsTrigger variant="segmented" value="overview">Overview</TabsTrigger>
        <TabsTrigger variant="segmented" value="analytics">Analytics</TabsTrigger>
        <TabsTrigger variant="segmented" value="reports">Reports</TabsTrigger>
      </TabsList>
      <TabsContent value="overview" className="text-xs text-zinc-500 pt-2">
        Overview metrics and recent activity.
      </TabsContent>
    </Tabs>
  )
}`,
    sections: [],
  },
  {
    slug: "textarea",
    title: "Textarea",
    category: "primitives",
    subcategory: "Base",
    description:
      "Multi-line text input with optional automatic height expansion as the user types.",
    dependencies: [],
    sourceFile: "packages/ui/src/primitives/input.tsx",
    code: `import { Textarea, Label } from "@etherealui/react"

export function TextareaDemo() {
  return (
    <div className="w-80 space-y-1.5">
      <Label optional>Project description</Label>
      <Textarea autoResize placeholder="Write a short summary..." />
    </div>
  )
}`,
    sections: [],
  },
  {
    slug: "toast",
    title: "Toast",
    category: "primitives",
    subcategory: "Base",
    description:
      "Non-disruptive notification card with semantic status icons (success, info, warning, error).",
    dependencies: ["lucide-react"],
    sourceFile: "packages/ui/src/primitives/toast.tsx",
    code: `import { ToastCard } from "@etherealui/react"

export function ToastDemo() {
  return (
    <ToastCard
      variant="success"
      title="Changes saved"
      description="Your workspace settings have been updated."
    />
  )
}`,
    sections: [],
  },
  {
    slug: "tooltip",
    title: "Tooltip",
    category: "primitives",
    subcategory: "Base",
    description:
      "Compact floating label that appears on hover or keyboard focus to explain icon controls.",
    dependencies: ["@radix-ui/react-tooltip"],
    sourceFile: "packages/ui/src/primitives/tooltip.tsx",
    code: `import { TooltipProvider, Tooltip, TooltipTrigger, TooltipContent, Button } from "@etherealui/react"

export function TooltipDemo() {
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
}`,
    sections: [],
  },
  {
    slug: "timeline",
    title: "Timeline",
    category: "primitives",
    subcategory: "Data Display",
    description:
      "Vertical audit trail and activity log primitive for Core Banking wire settlement traces, Maker-Checker sign-offs, and HRMS recruitment pipelines.",
    isNew: true,
    dependencies: ["lucide-react"],
    sourceFile: "packages/ui/src/primitives/timeline.tsx",
    code: `import { Timeline } from "@etherealui/react"

export function TimelineDemo() {
  return <Timeline />
}`,
    sections: [],
  },
  {
    slug: "stepper",
    title: "Stepper",
    category: "primitives",
    subcategory: "Navigation",
    description:
      "Interactive multi-step progress wizard for KYC/AML compliance verification, HRMS employee onboarding, and multi-stage loan origination.",
    isNew: true,
    dependencies: ["lucide-react"],
    sourceFile: "packages/ui/src/primitives/stepper.tsx",
    code: `import { Stepper } from "@etherealui/react"

export function StepperDemo() {
  return <Stepper currentStep={1} />
}`,
    sections: [],
  },
  {
    slug: "number-input",
    title: "Number Input",
    category: "primitives",
    subcategory: "Forms",
    description:
      "Formatted currency and numeric amount input with +/- steppers, min/max clamping, and quick amount presets for Treasury wires and HRMS payroll.",
    isNew: true,
    dependencies: ["lucide-react"],
    sourceFile: "packages/ui/src/primitives/number-input.tsx",
    code: `import { NumberInput } from "@etherealui/react"

export function NumberInputDemo() {
  return <NumberInput currency="USD" defaultValue={25000} step={500} />
}`,
    sections: [],
  },
  {
    slug: "otp-input",
    title: "OTP / PIN Input",
    category: "primitives",
    subcategory: "Forms",
    description:
      "6-digit Transaction Authorization PIN and 2FA OTP input with automatic focus advance, keyboard navigation, and clipboard paste support.",
    isNew: true,
    dependencies: ["lucide-react"],
    sourceFile: "packages/ui/src/primitives/otp-input.tsx",
    code: `import { OtpInput } from "@etherealui/react"

export function OtpInputDemo() {
  return <OtpInput length={6} onComplete={(code) => console.log("PIN:", code)} />
}`,
    sections: [],
  },
  {
    slug: "empty-state",
    title: "Empty State",
    category: "primitives",
    subcategory: "Feedback",
    description:
      "Enterprise empty state placeholder for zero-result search queries, cleared approval queues, and unconfigured dashboard modules.",
    isNew: true,
    dependencies: ["lucide-react"],
    sourceFile: "packages/ui/src/primitives/empty-state.tsx",
    code: `import { EmptyState } from "@etherealui/react"

export function EmptyStateDemo() {
  return <EmptyState />
}`,
    sections: [],
  },
  {
    slug: "description-list",
    title: "Description List",
    category: "primitives",
    subcategory: "Data Display",
    description:
      "Structured key-value dossier for Core Banking SWIFT/IBAN settlement records, KYC entity profiles, and HRMS employee contracts with one-click copy.",
    isNew: true,
    dependencies: ["lucide-react"],
    sourceFile: "packages/ui/src/primitives/description-list.tsx",
    code: `import { DescriptionList } from "@etherealui/react"

export function DescriptionListDemo() {
  return <DescriptionList />
}`,
    sections: [],
  },

  // ============================================================================
  // ENTERPRISE DASHBOARD BLOCKS (Individual blocks)
  // ============================================================================
  {
    slug: "sidebar",
    title: "Sidebar",
    category: "blocks",
    subcategory: "Navigation",
    description:
      "Collapsible application sidebar with workspace switcher, nested sub-menus, badge counters, and user profile footer.",
    isNew: true,
    dependencies: ["lucide-react"],
    sourceFile: "packages/ui/src/blocks/app-shell.tsx",
    code: `import { SidebarShell } from "@etherealui/react"

export function SidebarBlockDemo() {
  return <SidebarShell />
}`,
    sections: [],
  },
  {
    slug: "header-navbar",
    title: "Header Navbar",
    category: "blocks",
    subcategory: "Navigation",
    description:
      "Top application bar featuring breadcrumb navigation, Cmd+K quick search trigger, and notification bell.",
    dependencies: ["lucide-react"],
    sourceFile: "packages/ui/src/blocks/app-shell.tsx",
    code: `import { HeaderNavbar, PageHeaderBar } from "@etherealui/react"

export function HeaderNavbarDemo() {
  return (
    <div className="w-full space-y-6">
      <HeaderNavbar />
      <PageHeaderBar
        title="Revenue Overview"
        subtitle="Monthly recurring revenue and customer cohort metrics."
      />
    </div>
  )
}`,
    sections: [],
  },
  {
    slug: "stat-card",
    title: "Stat Card",
    category: "blocks",
    subcategory: "Metrics",
    description:
      "KPI metric card with percentage trend badge, comparison subtitle, and inline SVG sparkline.",
    dependencies: ["lucide-react"],
    sourceFile: "packages/ui/src/blocks/stat-cards.tsx",
    code: `import { StatMetricCard, ProgressMetricCard } from "@etherealui/react"

export function StatCardDemo() {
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
}`,
    sections: [],
  },
  {
    slug: "metric-grid",
    title: "Metric Grid",
    category: "blocks",
    subcategory: "Metrics",
    description:
      "Four-column responsive KPI grid displaying core business metrics and sparkline trends.",
    isNew: true,
    dependencies: ["lucide-react"],
    sourceFile: "packages/ui/src/blocks/stat-cards.tsx",
    code: `import { MultiMetricGrid } from "@etherealui/react"

export function MetricGridDemo() {
  return <MultiMetricGrid />
}`,
    sections: [],
  },
  {
    slug: "data-table",
    title: "Data Table",
    category: "blocks",
    subcategory: "Tables",
    description:
      "Full-featured customer data table with search toolbar, status tabs, column sorting, bulk selection, pagination, and a slide-over details drawer on row click.",
    isNew: true,
    dependencies: ["@radix-ui/react-dialog", "@radix-ui/react-dropdown-menu", "lucide-react"],
    sourceFile: "packages/ui/src/blocks/data-table.tsx",
    code: `import { EnterpriseDataTable } from "@etherealui/react"

export function DataTableDemo() {
  return <EnterpriseDataTable />
}`,
    sections: [],
  },
  {
    slug: "filter-bar",
    title: "Filter Bar",
    category: "blocks",
    subcategory: "Tables",
    description:
      "Multi-condition filter bar with search input, removable filter chips, date-range picker, and list/grid view toggle.",
    dependencies: ["lucide-react"],
    sourceFile: "packages/ui/src/blocks/filter-bar.tsx",
    code: `import { AdvancedFilterBar } from "@etherealui/react"

export function FilterBarDemo() {
  return <AdvancedFilterBar />
}`,
    sections: [],
  },
  {
    slug: "profile-form",
    title: "Profile Form",
    category: "blocks",
    subcategory: "Settings",
    description:
      "Account profile form block with avatar upload header, prefix username input, timezone select, and auto-resizing bio.",
    dependencies: ["@radix-ui/react-select", "lucide-react"],
    sourceFile: "packages/ui/src/blocks/settings-blocks.tsx",
    code: `import { UserProfileFormBlock } from "@etherealui/react"

export function ProfileFormDemo() {
  return <UserProfileFormBlock />
}`,
    sections: [],
  },
  {
    slug: "team-members",
    title: "Team Members",
    category: "blocks",
    subcategory: "Settings",
    description:
      "Workspace team directory with online presence avatars, role selector dropdowns, and member invitation flow.",
    dependencies: ["@radix-ui/react-select", "lucide-react"],
    sourceFile: "packages/ui/src/blocks/settings-blocks.tsx",
    code: `import { TeamRbacTableBlock } from "@etherealui/react"

export function TeamMembersDemo() {
  return <TeamRbacTableBlock />
}`,
    sections: [],
  },
  {
    slug: "security-settings",
    title: "Security Settings",
    category: "blocks",
    subcategory: "Settings",
    description:
      "Two-factor authentication toggles (TOTP & WebAuthn passkeys) paired with an active device session list.",
    dependencies: ["@radix-ui/react-switch", "lucide-react"],
    sourceFile: "packages/ui/src/blocks/settings-blocks.tsx",
    code: `import { SecurityPasswordFormBlock } from "@etherealui/react"

export function SecuritySettingsDemo() {
  return <SecurityPasswordFormBlock />
}`,
    sections: [],
  },
  {
    slug: "billing-card",
    title: "Billing Card",
    category: "blocks",
    subcategory: "Settings",
    description:
      "Subscription plan overview with seat/storage usage meters and default payment method management.",
    dependencies: ["lucide-react"],
    sourceFile: "packages/ui/src/blocks/settings-blocks.tsx",
    code: `import { BillingPlanCardBlock } from "@etherealui/react"

export function BillingCardDemo() {
  return <BillingPlanCardBlock />
}`,
    sections: [],
  },
  {
    slug: "login-form",
    title: "Login Form",
    category: "blocks",
    subcategory: "Authentication",
    description:
      "Enterprise authentication card with Google/GitHub social sign-in, email validation, password visibility toggle, remember-me checkbox, and loading state.",
    isNew: true,
    dependencies: ["lucide-react"],
    sourceFile: "packages/ui/src/blocks/login-form.tsx",
    code: `import { LoginFormBlock } from "@etherealui/react"

export function LoginFormDemo() {
  return (
    <LoginFormBlock
      onSuccess={({ email }) => console.log("Logged in:", email)}
      onSocialLogin={(provider) => console.log("Social login:", provider)}
      onForgotPassword={() => alert("Forgot password clicked")}
      onSignUpClick={() => alert("Sign up clicked")}
    />
  )
}`,
    sections: [],
  },
  {
    slug: "prompt-composer",
    title: "AI Prompt Composer",
    category: "blocks",
    subcategory: "AI & Agentic",
    description:
      "Multi-modal AI prompt composer with device & preset attachment menu (Image, Video, Document/CSV, Code), controlled model selector dropdown (Gemini, Claude, GPT), and typed submit callbacks.",
    isNew: true,
    dependencies: ["@radix-ui/react-dropdown-menu", "@radix-ui/react-select", "lucide-react"],
    sourceFile: "packages/ui/src/blocks/prompt-composer.tsx",
    code: `import * as React from "react"
import { PromptComposerBlock, type PromptSubmitPayload } from "@etherealui/react"

export function PromptComposerDemo() {
  const [modelId, setModelId] = React.useState("gemini-3.1-pro")

  const handlePromptSubmit = (payload: PromptSubmitPayload) => {
    // Receive selected modelId ("gemini-3.1-pro"), prompt text, and attachments:
    console.log("Model:", payload.modelId, payload.model.provider)
    console.log("Attachments:", payload.attachments)
    console.log("Prompt:", payload.prompt)
  }

  return (
    <PromptComposerBlock
      selectedModel={modelId}
      onModelChange={(id) => setModelId(id)}
      onSubmitPrompt={handlePromptSubmit}
    />
  )
}`,
    sections: [
      {
        id: "controlled-api",
        title: "Controlled model & backend callback integration",
        description:
          "Pass selectedModel, onModelChange, onAttach, and onSubmitPrompt to receive the active AI model (e.g. Gemini 3.1 Pro), uploaded files, and prompt text in your application state.",
        code: `import * as React from "react"
import {
  PromptComposerBlock,
  type PromptModelOption,
  type PromptSubmitPayload,
} from "@etherealui/react"

const CUSTOM_MODELS: PromptModelOption[] = [
  { id: "gemini-3.1-pro", name: "Gemini 3.1 Pro", provider: "Google", badge: "2M Context" },
  { id: "gemini-3.1-flash", name: "Gemini 3.1 Flash", provider: "Google", badge: "Fast" },
  { id: "claude-4.6-sonnet", name: "Claude 4.6 Sonnet", provider: "Anthropic", badge: "Coding" },
]

export function ControlledGeminiComposer() {
  const [selectedModel, setSelectedModel] = React.useState("gemini-3.1-pro")
  const [lastPayload, setLastPayload] = React.useState<PromptSubmitPayload | null>(null)

  return (
    <PromptComposerBlock
      models={CUSTOM_MODELS}
      selectedModel={selectedModel}
      onModelChange={(modelId) => setSelectedModel(modelId)}
      onSubmitPrompt={(payload) => setLastPayload(payload)}
    />
  )
}`,
      },
      {
        id: "attachments",
        title: "Multi-modal attachments (Image, Video, CSV, Code)",
        description:
          "Use the Attach dropdown menu to upload real files from disk (PNG, MP4, PDF/CSV, TSX) or test with quick presets.",
        code: `import { PromptComposerBlock } from "@etherealui/react"

export function ComposerAttachmentsDemo() {
  return <PromptComposerBlock variant="attachments-only" />
}`,
      },
      {
        id: "compact",
        title: "Compact inline composer",
        description:
          "Streamlined prompt input without the attachment grid for floating command bars and chat sidebars.",
        code: `import { PromptComposerBlock } from "@etherealui/react"

export function CompactPromptComposerDemo() {
  return <PromptComposerBlock variant="compact" />
}`,
      },
    ],
  },
  {
    slug: "agent-progress",
    title: "Agent Progress & Thinking",
    category: "blocks",
    subcategory: "AI & Agentic",
    description:
      "Autonomous agent workflow tracker with multi-step execution progress, streaming chain-of-thought reasoning traces, and live search citations.",
    isNew: true,
    dependencies: ["lucide-react"],
    sourceFile: "packages/ui/src/blocks/agent-progress.tsx",
    code: `import { AgentProgressBlock } from "@etherealui/react"

export function AgentProgressDemo() {
  return <AgentProgressBlock />
}`,
    sections: [
      {
        id: "reasoning-trace",
        title: "Streaming reasoning trace",
        description:
          "Step-by-step chain-of-thought reasoning indicator (Thinking, Searching docs, Reading tokens, Writing answer) with live telemetry output.",
        code: `import { AgentProgressBlock } from "@etherealui/react"

export function ReasoningTraceDemo() {
  return <AgentProgressBlock variant="reasoning" />
}`,
      },
      {
        id: "search-stream",
        title: "Command & search query stream",
        description:
          "Real-time registry search trace with query latency badge, source citation pills, and indexing status.",
        code: `import { AgentProgressBlock } from "@etherealui/react"

export function SearchStreamDemo() {
  return <AgentProgressBlock variant="search-stream" />
}`,
      },
    ],
  },
  {
    slug: "token-usage",
    title: "Token Usage & Limits",
    category: "blocks",
    subcategory: "AI & Agentic",
    description:
      "Multi-segment AI context window meter with interactive token breakdown, context compaction toggle, and enterprise burst/weekly rate limit bars.",
    isNew: true,
    dependencies: ["lucide-react"],
    sourceFile: "packages/ui/src/blocks/token-usage.tsx",
    code: `import { TokenUsageBlock } from "@etherealui/react"

export function TokenUsageDemo() {
  return <TokenUsageBlock />
}`,
    sections: [
      {
        id: "context-window",
        title: "Context window multi-segment breakdown",
        description:
          "Interactive token distribution across System & MCP Tools, Workspace Files, and Reasoning Output with one-click context compaction.",
        code: `import { TokenUsageBlock } from "@etherealui/react"

export function ContextWindowDemo() {
  return <TokenUsageBlock variant="context-only" />
}`,
      },
      {
        id: "rate-limits",
        title: "Plan burst & weekly rate limits",
        description:
          "Enterprise rate limit telemetry bars with countdown reset timers and active SLA status badge.",
        code: `import { TokenUsageBlock } from "@etherealui/react"

export function RateLimitsDemo() {
  return <TokenUsageBlock variant="limits-only" />
}`,
      },
    ],
  },
  {
    slug: "kanban-board",
    title: "Kanban Board",
    category: "blocks",
    subcategory: "AI & Agentic",
    description:
      "Configurable SaaS & Agentic Kanban board with custom columns, custom category tags, search input, HTML5 drag-and-drop, and a full New Task modal dialog.",
    isNew: true,
    dependencies: ["@radix-ui/react-dialog", "@radix-ui/react-select", "@radix-ui/react-switch", "lucide-react"],
    sourceFile: "packages/ui/src/blocks/kanban-board.tsx",
    code: `import { KanbanBoardBlock } from "@etherealui/react"

export function KanbanBoardDemo() {
  return (
    <KanbanBoardBlock
      onTaskCreate={(task) => console.log("Created task:", task)}
      onTaskMove={(id, from, to) => console.log("Moved:", id, from, "->", to)}
    />
  )
}`,
    sections: [
      {
        id: "custom-config",
        title: "Custom columns, categories & callbacks",
        description:
          "Pass custom columns, categories, taskCodePrefix, and callbacks (onTaskCreate, onTaskMove, onTaskDelete) to adapt the board to any domain.",
        code: `import { KanbanBoardBlock } from "@etherealui/react"

export function CustomDomainKanbanDemo() {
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
}`,
      },
      {
        id: "compact-board",
        title: "Compact 3-column sprint board",
        description:
          "Focused 3-column layout (In Progress, Agent Review, Shipped) ideal for embedded project views.",
        code: `import { KanbanBoardBlock } from "@etherealui/react"

export function CompactKanbanDemo() {
  return <KanbanBoardBlock variant="compact" />
}`,
      },
      {
        id: "agent-tasks",
        title: "Autonomous agent task queue",
        description:
          "Filtered Kanban board displaying only tasks actively assigned to autonomous AI agents.",
        code: `import { KanbanBoardBlock } from "@etherealui/react"

export function AgentQueueKanbanDemo() {
  return <KanbanBoardBlock variant="agent-queue" />
}`,
      },
    ],
  },
  {
    slug: "ai-chat-thread",
    title: "AI Copilot Chat Thread",
    category: "blocks",
    subcategory: "AI & Agentic",
    description:
      "Multi-turn Agentic Copilot conversation block featuring expandable MCP tool-call execution cards, generated TypeScript code artifacts with copy action, and inline prompt reply.",
    isNew: true,
    dependencies: ["lucide-react"],
    sourceFile: "packages/ui/src/blocks/ai-chat-thread.tsx",
    code: `import * as React from "react"
import { AiChatThreadBlock, type ChatTurnMessage } from "@etherealui/react"

export function AiChatThreadDemo() {
  const [messages, setMessages] = React.useState<ChatTurnMessage[]>([
    {
      id: "msg-1",
      role: "user",
      author: "Saeful Rohman",
      timestamp: "10:14 AM",
      content: "Audit the Q4 SWIFT settlement anomalies in USD Nostro.",
    },
    {
      id: "msg-2",
      role: "assistant",
      author: "Copilot",
      timestamp: "10:14 AM",
      modelBadge: "claude-4.6-sonnet",
      content: "Inspected the ISO-20022 ledger. One wire is held in Maker-Checker review.",
      toolCalls: [
        {
          id: "tc-1",
          toolName: "core_banking.query_swift_ledger",
          durationMs: 184,
          status: "success",
          inputSummary: '{ "currency": "USD", "minAmount": 100000 }',
          outputJson: '{ "matched": 2, "pendingDualControl": ["SWFT-2026-8819"] }',
        },
      ],
    },
  ])

  return (
    <AiChatThreadBlock
      title="Agentic Thread & Tool Execution"
      subtitle="Multi-turn workspace thread with inspectable tool calls and code output."
      statusLabel="Connected"
      messages={messages}
      onSendMessage={(text, newUserMessage) => {
        // Receive the user's prompt & append or send to your LLM backend
        setMessages((prev) => [...prev, newUserMessage])
      }}
    />
  )
}`,
    sections: [
      {
        id: "modular-composition",
        title: "Modular sub-component composition",
        description:
          "Build your own custom AI interface by composing standalone ChatMessageBubble, ToolCallExecutionCard, and CodeArtifactCard components with custom parameters.",
        code: `import {
  ToolCallExecutionCard,
  CodeArtifactCard,
} from "@etherealui/react"

export function CustomCopilotComposition() {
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
        code={\`export async function reconcileInvoice(id: string) {
  return await db.invoices.update({ where: { id }, data: { reconciled: true } })
}\`}
      />
    </div>
  )
}`,
      },
    ],
  },
  {
    slug: "approval-workflow",
    title: "Maker-Checker Approval",
    category: "blocks",
    subcategory: "FinTech & HRMS",
    description:
      "Dual-control Maker-Checker approval center for Core Banking high-value wire transfers, HRMS paid leave requests, expense claims, and JIT security access with a modal request creator.",
    isNew: true,
    dependencies: ["@radix-ui/react-dialog", "@radix-ui/react-select", "lucide-react"],
    sourceFile: "packages/ui/src/blocks/approval-workflow.tsx",
    code: `import * as React from "react"
import { ApprovalWorkflowBlock, type ApprovalRequestItem } from "@etherealui/react"

export function ApprovalWorkflowDemo() {
  const [requests, setRequests] = React.useState<ApprovalRequestItem[]>([
    {
      id: "req-1",
      code: "TRX-9941",
      title: "SWIFT Outbound Wire — Cloud Infrastructure Settlement",
      category: "wire-transfer",
      requesterName: "Nadia Kusuma",
      requesterRole: "VP Treasury • Finance",
      amountOrDuration: "$148,500.00 USD",
      submittedAt: "14m ago",
      riskLevel: "high",
      status: "pending",
      approversRequired: 2,
      approversSigned: 1,
      notes: "Dual-control sign-off required for wires exceeding $100,000 USD.",
    },
  ])

  return (
    <ApprovalWorkflowBlock
      title="Maker-Checker Approvals"
      subtitle="Dual-authorization queue for treasury wires, HRMS leave, and access grants."
      categories={[
        { id: "wire-transfer", label: "Treasury Wire", codePrefix: "TRX" },
        { id: "leave-request", label: "HRMS Leave", codePrefix: "HR" },
      ]}
      requests={requests}
      onApprove={(id, updatedReq) => {
        // Send approval to your API & sync state
        setRequests((prev) => prev.map((r) => (r.id === id ? updatedReq : r)))
      }}
      onReject={(id, updatedReq) => {
        setRequests((prev) => prev.map((r) => (r.id === id ? updatedReq : r)))
      }}
      onRequestCreate={(newReq) => {
        // Receive new request created from the modal Dialog
        setRequests((prev) => [newReq, ...prev])
      }}
    />
  )
}`,
    sections: [
      {
        id: "modular-composition",
        title: "Standalone ApprovalRequestCard composition",
        description:
          "Render individual approval cards anywhere in your app using ApprovalRequestCard with custom approve/reject handlers.",
        code: `import { ApprovalRequestCard } from "@etherealui/react"

export function StandaloneApprovalCardDemo() {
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
        onApprove={(id) => console.log("Approved:", id)}
        onReject={(id) => console.log("Rejected:", id)}
      />
    </div>
  )
}`,
      },
    ],
  },
  {
    slug: "transaction-ledger",
    title: "Core Banking Ledger",
    category: "blocks",
    subcategory: "FinTech & HRMS",
    description:
      "ISO-20022 Core Banking Treasury block displaying multi-currency Nostro account vaults (USD, IDR, EUR), real-time SWIFT / BI-FAST / SEPA settlement ledger, AML hold badges, and an Outbound Wire modal.",
    isNew: true,
    dependencies: ["@radix-ui/react-dialog", "@radix-ui/react-select", "lucide-react"],
    sourceFile: "packages/ui/src/blocks/transaction-ledger.tsx",
    code: `import * as React from "react"
import {
  TransactionLedgerBlock,
  type TreasuryAccountBalance,
  type LedgerTransactionItem,
} from "@etherealui/react"

export function TransactionLedgerDemo() {
  const accounts: TreasuryAccountBalance[] = [
    {
      currency: "USD",
      name: "JPMorgan Chase • Operating",
      ibanOrAccount: "US89 0021 4491 8820",
      balance: "$2,845,920.00",
      change24h: "+$142,000 today",
    },
    {
      currency: "IDR",
      name: "Bank Mandiri • BI-FAST Clearing",
      ibanOrAccount: "ID44 0081 9920 1104",
      balance: "Rp 18.450.000.000",
      change24h: "-Rp 420jt payroll",
    },
  ]

  const [transactions, setTransactions] = React.useState<LedgerTransactionItem[]>([
    {
      id: "tx-1",
      reference: "SWFT-2026-8841",
      counterparty: "Stripe Global Payouts Ltd",
      bankOrRail: "SWIFT",
      direction: "inbound",
      amount: "+$184,250.00",
      currency: "USD",
      status: "settled",
      timestamp: "Today, 14:22 UTC",
      category: "Merchant Settlement",
    },
  ])

  return (
    <TransactionLedgerBlock
      title="Treasury & Settlement Ledger"
      rails={["SWIFT", "RTGS", "BI-FAST", "SEPA"]}
      accounts={accounts}
      transactions={transactions}
      onInitiateTransfer={(newWireTx) => {
        // Receive new outbound wire from the modal Dialog & dispatch to your API
        setTransactions((prev) => [newWireTx, ...prev])
      }}
    />
  )
}`,
    sections: [
      {
        id: "modular-composition",
        title: "Modular TreasuryVaultCard & TransactionLedgerTable",
        description:
          "Compose standalone Nostro currency vault cards or the responsive ledger table independently with your own banking data.",
        code: `import { TreasuryVaultCard } from "@etherealui/react"

export function CustomTreasuryVaultsDemo() {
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
}`,
      },
    ],
  },
  {
    slug: "org-directory",
    title: "HRMS People & KPI Directory",
    category: "blocks",
    subcategory: "FinTech & HRMS",
    description:
      "HRMS Employee Directory paired with a Contributor KPI Spotlight card and 90-day attendance/velocity heatmap (powering Landing Card 7) plus an Employee Onboarding modal.",
    isNew: true,
    dependencies: ["@radix-ui/react-dialog", "@radix-ui/react-select", "lucide-react"],
    sourceFile: "packages/ui/src/blocks/org-directory.tsx",
    code: `import * as React from "react"
import { OrgDirectoryBlock, type EmployeeProfileItem } from "@etherealui/react"

export function OrgDirectoryDemo() {
  const [employees, setEmployees] = React.useState<EmployeeProfileItem[]>([
    {
      id: "emp-1",
      employeeCode: "EMP-0042",
      name: "Saeful Rohman",
      handle: "@xenchinryu7",
      role: "Principal Staff Architect",
      department: "Core Platform",
      location: "Jakarta, ID (Hybrid)",
      status: "active",
      mrrOrKpiValue: "$7,402",
      mrrOrKpiLabel: "MRR Impact • +15.8%",
      commitsOrTasks: "1,428",
      attendanceScore: "99.4%",
      heatmapLevels: [
        3, 3, 2, 3, 3, 2, 3, 1, 2, 3, 3, 3, 2, 3, 3, 3, 2, 3,
        3, 2, 3, 3, 1, 2, 3, 3, 3, 2, 3, 3, 2, 3, 3, 3, 2, 3,
      ],
    },
  ])

  return (
    <OrgDirectoryBlock
      title="People Directory & Contributor Telemetry"
      departments={["Core Platform", "Core Banking Operations", "People & HRMS"]}
      employees={employees}
      onEmployeeSelect={(selectedEmp) => {
        console.log("Selected employee:", selectedEmp)
      }}
      onEmployeeCreate={(newEmp) => {
        // Receive newly onboarded employee from the modal Dialog
        setEmployees((prev) => [newEmp, ...prev])
      }}
    />
  )
}`,
    sections: [
      {
        id: "spotlight",
        title: "Standalone ContributorProfileCard spotlight",
        description:
          "Import ContributorProfileCard directly to render an employee KPI card and 36-cell activity matrix anywhere.",
        code: `import { ContributorProfileCard } from "@etherealui/react"

export function ContributorSpotlightDemo() {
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
}`,
      },
    ],
  },
  {
    slug: "event-scheduler",
    title: "Event & Shift Scheduler",
    category: "blocks",
    subcategory: "Operations",
    description:
      "Interactive monthly release train calendar, HRMS shift roster, and compliance audit scheduler (powering Landing Card 12) with a New Event modal dialog.",
    isNew: true,
    dependencies: ["@radix-ui/react-dialog", "@radix-ui/react-select", "lucide-react"],
    sourceFile: "packages/ui/src/blocks/event-scheduler.tsx",
    code: `import * as React from "react"
import { EventSchedulerBlock, type ScheduledEventItem } from "@etherealui/react"

export function EventSchedulerDemo() {
  const [events, setEvents] = React.useState<ScheduledEventItem[]>([
    {
      id: "ev-1",
      day: 5,
      title: "Release v2.4",
      time: "02:00 PM",
      category: "release",
      owner: "Release Train",
    },
    {
      id: "ev-2",
      day: 12,
      title: "ISO Audit",
      time: "10:00 AM",
      category: "audit",
      owner: "Compliance",
    },
  ])

  return (
    <EventSchedulerBlock
      monthLabel="November 2026"
      events={events}
      onEventCreate={(newEvent) => {
        // Receive newly scheduled event from the modal Dialog
        setEvents((prev) => [...prev, newEvent])
      }}
    />
  )
}`,
    sections: [
      {
        id: "modular-composition",
        title: "Standalone DayAgendaCard composition",
        description:
          "Use DayAgendaCard and CalendarDayCell independently to build custom sidebar agendas or shift rosters.",
        code: `import { DayAgendaCard } from "@etherealui/react"

export function CustomDayAgendaDemo() {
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
}`,
      },
    ],
  },
  {
    slug: "system-health",
    title: "System SLA & Alert Feed",
    category: "blocks",
    subcategory: "Metrics",
    description:
      "Composite multi-ring SVG SLA health gauge (98 Excellent) paired with an interactive PagerDuty / incident alert acknowledgement feed (powering Landing Card 5).",
    isNew: true,
    dependencies: ["@radix-ui/react-progress", "lucide-react"],
    sourceFile: "packages/ui/src/blocks/system-health.tsx",
    code: `import * as React from "react"
import { SystemHealthBlock, type SystemAlertItem } from "@etherealui/react"

export function SystemHealthDemo() {
  const [alerts, setAlerts] = React.useState<SystemAlertItem[]>([
    {
      id: "al-1",
      title: "High P99 Latency (142ms) — Payment Gateway",
      regionOrCluster: "us-east-1 • Edge Cluster",
      timestamp: "14m ago",
      severity: "warning",
      acknowledged: false,
    },
  ])

  return (
    <SystemHealthBlock
      title="System SLA Health & Incident Telemetry"
      score={98}
      alerts={alerts}
      onAcknowledgeAlert={(alertId) => {
        // Mark incident acknowledged in your monitoring backend
        setAlerts((prev) =>
          prev.map((a) => (a.id === alertId ? { ...a, acknowledged: true } : a))
        )
      }}
    />
  )
}`,
    sections: [
      {
        id: "modular-composition",
        title: "Standalone SlaRingGaugeCard & IncidentAlertRow",
        description:
          "Compose the concentric SVG ring gauge card or individual incident alert rows in custom monitoring layouts.",
        code: `import { SlaRingGaugeCard } from "@etherealui/react"

export function CustomSlaRingDemo() {
  return (
    <div className="w-full max-w-md">
      <SlaRingGaugeCard
        score={99}
        title="Global Edge Network"
        subtitle="Multi-region telemetry"
        statusLabel="Operational"
        metrics={[
          { id: "api", label: "API Availability", valueLabel: "99.99%", percent: 99 },
          { id: "cache", label: "Cache Hit Ratio", valueLabel: "96.4%", percent: 96 },
        ]}
      />
    </div>
  )
}`,
      },
    ],
  },
  {
    slug: "notification-center",
    title: "Notification Center",
    category: "blocks",
    subcategory: "Feedback",
    description:
      "Enterprise dashboard notification bell with real-time unread badge, category filter tabs, mark-as-read, and dismissible activity stream.",
    isNew: true,
    dependencies: ["@radix-ui/react-popover", "lucide-react"],
    sourceFile: "packages/ui/src/blocks/notification-center.tsx",
    code: `import { NotificationCenter } from "@etherealui/react"

export function NotificationCenterDemo() {
  return (
    <div className="flex items-center gap-4 p-6 rounded-2xl border border-border bg-card">
      <span className="text-xs text-muted-foreground">Click the bell to test notifications:</span>
      <NotificationCenter />
    </div>
  )
}`,
    sections: [
      {
        id: "controlled",
        title: "Controlled Notification Feed",
        description: "Pass custom notification items, handlers for mark-as-read, and action triggers.",
        code: `<NotificationCenter
  notifications={[
    { id: "1", title: "Deployment v1.0.0", message: "Edge workers ready", timestamp: "Just now", read: false, type: "success" }
  ]}
  onMarkAsRead={(id) => console.log("Read:", id)}
/>`,
      },
    ],
  },

  // ============================================================================
  // FULL PAGE TEMPLATES
  // ============================================================================
  {
    slug: "executive-analytics",
    title: "Analytics Dashboard",
    category: "templates",
    subcategory: "Templates",
    description:
      "Complete SaaS analytics dashboard combining the collapsible sidebar, 4 KPI cards, revenue chart, activity feed, and top accounts table.",
    isNew: true,
    dependencies: ["lucide-react"],
    sourceFile: "packages/ui/src/templates/executive-analytics.tsx",
    code: `import { ExecutiveAnalyticsTemplate } from "@etherealui/react"

export default function AnalyticsDashboardPage() {
  return <ExecutiveAnalyticsTemplate />
}`,
    sections: [],
  },
  {
    slug: "control-tower",
    title: "Customer Directory",
    category: "templates",
    subcategory: "Templates",
    description:
      "Full-page customer management view featuring the filter bar, sortable data table, and slide-over customer details drawer.",
    dependencies: ["lucide-react"],
    sourceFile: "packages/ui/src/templates/control-tower.tsx",
    code: `import { ControlTowerTemplate } from "@etherealui/react"

export default function CustomerDirectoryPage() {
  return <ControlTowerTemplate />
}`,
    sections: [],
  },
  {
    slug: "workspace-settings",
    title: "Workspace Settings",
    category: "templates",
    subcategory: "Templates",
    description:
      "Tabbed organization settings portal covering profile details, team members, billing usage, API keys, and security.",
    dependencies: ["lucide-react"],
    sourceFile: "packages/ui/src/templates/workspace-settings.tsx",
    code: `import { WorkspaceSettingsTemplate } from "@etherealui/react"

export default function WorkspaceSettingsPage() {
  return <WorkspaceSettingsTemplate />
}`,
    sections: [],
  },
  {
    slug: "ai-agent-workspace",
    title: "AI Agent Command Center",
    category: "templates",
    subcategory: "Templates",
    description:
      "Full-page AI Agent workspace uniting streaming chat threads, prompt composer, live agent execution trace, and token quota telemetry.",
    isNew: true,
    dependencies: ["lucide-react"],
    sourceFile: "packages/ui/src/templates/ai-agent-workspace.tsx",
    code: `import { AiAgentWorkspaceTemplate } from "@etherealui/react"

export default function AiAgentWorkspacePage() {
  return <AiAgentWorkspaceTemplate />
}`,
    sections: [],
  },
  {
    slug: "fintech-trading-desk",
    title: "Fintech Trading & Treasury Desk",
    category: "templates",
    subcategory: "Templates",
    description:
      "Institutional trading and treasury desk combining multi-timeframe Candlestick OHLCV, order-book Depth chart, and real-time settlement ledger.",
    isNew: true,
    dependencies: ["lucide-react"],
    sourceFile: "packages/ui/src/templates/fintech-trading-desk.tsx",
    code: `import { FintechTradingDeskTemplate } from "@etherealui/react"

export default function FintechTradingDeskPage() {
  return <FintechTradingDeskTemplate />
}`,
    sections: [],
  },
  {
    slug: "crm-pipeline",
    title: "CRM & Deal Pipeline",
    category: "templates",
    subcategory: "Templates",
    description:
      "Full 4-view Revenue Ops & CRM workspace with interactive Kanban deal pipeline, Deal Inspector drawer, Contacts directory, Follow-up tasks, and ARR Forecast.",
    isNew: true,
    dependencies: ["lucide-react"],
    sourceFile: "packages/ui/src/templates/crm-pipeline.tsx",
    code: `import { CrmPipelineTemplate } from "@etherealui/react"

export default function CrmPipelinePage() {
  return <CrmPipelineTemplate />
}`,
    sections: [],
  },

  // ============================================================================
  // CHARTS (Dedicated Statistical Charts category in Sidebar)
  // ============================================================================
  {
    slug: "area-chart",
    title: "Area Chart",
    category: "charts",
    subcategory: "Charts",
    description:
      "Interactive SVG Area & Line velocity chart with timeframe switching (7D / 30D / 90D), gradient fill, comparison line, and live hover crosshair.",
    isNew: true,
    dependencies: ["lucide-react"],
    sourceFile: "packages/ui/src/charts/area-chart.tsx",
    code: `import { AreaStatisticChart } from "@etherealui/react"

export function AreaChartDemo() {
  return (
    <AreaStatisticChart
      title="Net Revenue & MRR Velocity"
      subtitle="Real-time settled volume vs previous billing cycle"
      value="$128,430"
      change="+18.4%"
    />
  )
}`,
    sections: [],
  },
  {
    slug: "bar-chart",
    title: "Bar Chart",
    category: "charts",
    subcategory: "Charts",
    description:
      "Dual-series comparative bar chart for cohort conversion, monthly revenue, and quota benchmarks with hover value tooltips.",
    isNew: true,
    dependencies: ["lucide-react"],
    sourceFile: "packages/ui/src/charts/bar-chart.tsx",
    code: `import { BarStatisticChart } from "@etherealui/react"

export function BarChartDemo() {
  return (
    <BarStatisticChart
      title="Monthly Cohort Conversion"
      subtitle="Enterprise vs self-serve onboarding completion (%)"
    />
  )
}`,
    sections: [],
  },
  {
    slug: "line-chart",
    title: "Line Chart",
    category: "charts",
    subcategory: "Charts",
    description:
      "Multi-series telemetry line chart for tracking P95/P50 API latency, request throughput, and time-series benchmarks.",
    isNew: true,
    dependencies: ["lucide-react"],
    sourceFile: "packages/ui/src/charts/line-chart.tsx",
    code: `import { LineStatisticChart } from "@etherealui/react"

export function LineChartDemo() {
  return (
    <LineStatisticChart
      title="Edge API Response Latency (ms)"
      subtitle="P95 vs P50 global edge worker response time over 24 hours"
    />
  )
}`,
    sections: [],
  },
  {
    slug: "donut-chart",
    title: "Donut Chart",
    category: "charts",
    subcategory: "Charts",
    description:
      "Multi-segment SVG ring chart with interactive segment highlighting, dynamic center total, and breakdown legend.",
    isNew: true,
    dependencies: ["lucide-react"],
    sourceFile: "packages/ui/src/charts/donut-chart.tsx",
    code: `import { DonutStatisticChart } from "@etherealui/react"

export function DonutChartDemo() {
  return (
    <DonutStatisticChart title="Revenue Distribution by Tier" />
  )
}`,
    sections: [],
  },
  {
    slug: "radial-chart",
    title: "Radial Ring Chart",
    category: "charts",
    subcategory: "Charts",
    description:
      "Concentric multi-ring KPI health score gauge for SLA uptime, cache efficiency, and quota completion.",
    isNew: true,
    dependencies: ["lucide-react"],
    sourceFile: "packages/ui/src/charts/radial-chart.tsx",
    code: `import { RadialStatisticChart } from "@etherealui/react"

export function RadialChartDemo() {
  return (
    <RadialStatisticChart
      title="Workspace Health & SLA Score"
      score={98}
    />
  )
}`,
    sections: [],
  },
  {
    slug: "heatmap-chart",
    title: "Activity Heatmap",
    category: "charts",
    subcategory: "Charts",
    description:
      "64-day contribution and production deployment intensity matrix with interactive cell hover inspection.",
    isNew: true,
    dependencies: ["lucide-react"],
    sourceFile: "packages/ui/src/charts/heatmap-chart.tsx",
    code: `import { HeatmapStatisticChart } from "@etherealui/react"

export function HeatmapChartDemo() {
  return (
    <HeatmapStatisticChart
      title="Deployment & Commit Frequency Heatmap"
      subtitle="64-day production release intensity across workspace repositories"
    />
  )
}`,
    sections: [],
  },
  {
    slug: "candlestick-chart",
    title: "Candlestick Chart",
    category: "charts",
    subcategory: "Charts",
    description:
      "Interactive financial candlestick OHLC chart with bullish/bearish candle wicks, volume bars, timeframe switching, and hover price readout.",
    isNew: true,
    dependencies: ["lucide-react"],
    sourceFile: "packages/ui/src/charts/candlestick-chart.tsx",
    code: `import { CandlestickStatisticChart, DEFAULT_TIMEFRAME_CANDLESTICKS } from "@etherealui/react"

export function CandlestickChartDemo() {
  return (
    <CandlestickStatisticChart
      title="BTC/USDT Perpetual"
      timeframes={["15m", "1H", "4H", "1D", "1W", "1M"]}
      defaultTimeframe="15m"
      timeframeData={DEFAULT_TIMEFRAME_CANDLESTICKS}
    />
  )
}`,
    sections: [],
  },
  {
    slug: "depth-chart",
    title: "Market Depth Chart",
    category: "charts",
    subcategory: "Charts",
    description:
      "Order book market depth chart visualizing cumulative Bid vs Ask volume curves, center market spread, and hover liquidity inspection.",
    isNew: true,
    dependencies: ["lucide-react"],
    sourceFile: "packages/ui/src/charts/depth-chart.tsx",
    code: `import { DepthStatisticChart } from "@etherealui/react"

export function DepthChartDemo() {
  return (
    <DepthStatisticChart
      title="Market Order Book Depth"
      subtitle="Cumulative Bids (Buy) vs Asks (Sell) Liquidity"
      midPrice="$97,810.00"
      spread="$20.00 (0.02%)"
    />
  )
}`,
    sections: [],
  },
  {
    slug: "radar-chart",
    title: "Radar Chart",
    category: "charts",
    subcategory: "Charts",
    description:
      "Multivariate spider/polar chart for comparative AI foundation model benchmarking, security postures, and engineering skill matrices.",
    isNew: true,
    dependencies: [],
    sourceFile: "packages/ui/src/charts/radar-chart.tsx",
    code: `import { RadarStatisticChart } from "@etherealui/react"

export function RadarChartDemo() {
  return (
    <RadarStatisticChart
      title="AI Foundation Model Capability Radar"
      subtitle="Multi-axis intelligence, speed, and safety benchmark"
    />
  )
}`,
    sections: [],
  },
  {
    slug: "funnel-chart",
    title: "Funnel Chart",
    category: "charts",
    subcategory: "Charts",
    description:
      "Multi-stage horizontal conversion funnel tracking visitor drop-off percentages, pipeline ARR values, and overall win rates.",
    isNew: true,
    dependencies: ["lucide-react"],
    sourceFile: "packages/ui/src/charts/funnel-chart.tsx",
    code: `import { FunnelStatisticChart } from "@etherealui/react"

export function FunnelChartDemo() {
  return (
    <FunnelStatisticChart
      title="Enterprise Sales & Conversion Funnel"
      subtitle="End-to-end customer journey drop-off and conversion benchmarks"
    />
  )
}`,
    sections: [],
  },
  {
    slug: "gauge-chart",
    title: "Gauge Speedometer Chart",
    category: "charts",
    subcategory: "Charts",
    description:
      "Semi-circular speedometer gauge with animated needle indicator, color threshold zones (Safe, Elevated, Critical), and workload index.",
    isNew: true,
    dependencies: ["lucide-react"],
    sourceFile: "packages/ui/src/charts/gauge-chart.tsx",
    code: `import { GaugeStatisticChart } from "@etherealui/react"

export function GaugeChartDemo() {
  return (
    <GaugeStatisticChart
      title="Cluster Compute & GPU Pressure"
      subtitle="Real-time AI inference capacity load"
      value={78}
      statusLabel="Elevated"
    />
  )
}`,
    sections: [],
  },
  {
    slug: "treemap-chart",
    title: "Treemap Cost Chart",
    category: "charts",
    subcategory: "Charts",
    description:
      "Hierarchical proportional tile chart mapping cloud infrastructure compute, database, and lakehouse monthly spend.",
    isNew: true,
    dependencies: ["lucide-react"],
    sourceFile: "packages/ui/src/charts/treemap-chart.tsx",
    code: `import { TreemapStatisticChart } from "@etherealui/react"

export function TreemapChartDemo() {
  return (
    <TreemapStatisticChart
      title="Cloud Infrastructure Cost Treemap"
      subtitle="Proportional compute, database, and storage monthly burn"
      totalSpend="$43,910/mo"
    />
  )
}`,
    sections: [],
  },
]

export function getRegistryByCategory(category: RegistryCategory) {
  return REGISTRY_ITEMS.filter((item) => item.category === category)
}

export function getRegistryBySlug(slug: string) {
  return REGISTRY_ITEMS.find((item) => item.slug === slug)
}

export const PRIMITIVE_ITEMS = getRegistryByCategory("primitives")
export const CHART_ITEMS = getRegistryByCategory("charts")
export const BLOCK_ITEMS = getRegistryByCategory("blocks")
export const TEMPLATE_ITEMS = getRegistryByCategory("templates")

