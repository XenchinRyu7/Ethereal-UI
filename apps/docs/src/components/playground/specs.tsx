import * as React from "react"
import {
  Alert,
  AlertDescription,
  AlertTitle,
  Avatar,
  Badge,
  Button,
  Chip,
  EmptyState,
  Input,
  PasswordInput,
  Progress,
  Rating,
  Slider,
  Spinner,
  StatMetricCard,
  Switch,
} from "@etherealui/react"
import type { ControlValue, PlaygroundSpec } from "./types"

function formatProp(name: string, value: ControlValue, defaultVal?: ControlValue): string | null {
  if (defaultVal !== undefined && value === defaultVal) return null
  if (typeof value === "boolean") return value ? name : `${name}={false}`
  if (typeof value === "number") return `${name}={${value}}`
  return `${name}="${String(value).replace(/"/g, '\\"')}"`
}

function joinProps(props: Array<string | null>): string {
  const active = props.filter(Boolean) as string[]
  return active.length > 0 ? " " + active.join(" ") : ""
}

export const PLAYGROUND_SPECS: Record<string, PlaygroundSpec> = {
  button: {
    componentName: "Button",
    defaultValues: {
      variant: "primary",
      size: "default",
      label: "Deploy Release",
      loading: false,
      disabled: false,
    },
    controls: [
      {
        name: "variant",
        label: "Variant",
        type: "select",
        options: ["primary", "secondary", "outline", "ghost", "destructive", "glow"],
      },
      {
        name: "size",
        label: "Size",
        type: "select",
        options: ["sm", "default", "lg"],
      },
      { name: "label", label: "Label", type: "text" },
      { name: "loading", label: "Loading", type: "boolean" },
      { name: "disabled", label: "Disabled", type: "boolean" },
    ],
    render: (v) => (
      <Button
        variant={v.variant as "primary" | "secondary" | "outline" | "ghost" | "destructive" | "glow"}
        size={v.size as "sm" | "default" | "lg"}
        loading={Boolean(v.loading)}
        disabled={Boolean(v.disabled)}
      >
        {String(v.label)}
      </Button>
    ),
    generateCode: (v) =>
      `import { Button } from "@etherealui/react"\n\nexport function Example() {\n  return (\n    <Button${joinProps([
        formatProp("variant", v.variant),
        formatProp("size", v.size, "default"),
        v.loading ? "loading" : null,
        v.disabled ? "disabled" : null,
      ])}>\n      ${String(v.label)}\n    </Button>\n  )\n}`,
  },

  badge: {
    componentName: "Badge",
    defaultValues: {
      variant: "blue",
      label: "v1.0.0 Live",
      dot: true,
    },
    controls: [
      {
        name: "variant",
        label: "Variant",
        type: "select",
        options: ["default", "secondary", "blue", "primary", "emerald", "amber", "rose", "muted"],
      },
      { name: "label", label: "Label", type: "text" },
      { name: "dot", label: "Status Dot", type: "boolean" },
    ],
    render: (v) => (
      <Badge
        variant={
          v.variant as "default" | "secondary" | "blue" | "primary" | "emerald" | "amber" | "rose" | "muted"
        }
        dot={Boolean(v.dot)}
      >
        {String(v.label)}
      </Badge>
    ),
    generateCode: (v) =>
      `import { Badge } from "@etherealui/react"\n\nexport function Example() {\n  return (\n    <Badge${joinProps([
        formatProp("variant", v.variant, "default"),
        v.dot ? "dot" : null,
      ])}>\n      ${String(v.label)}\n    </Badge>\n  )\n}`,
  },

  avatar: {
    componentName: "Avatar",
    defaultValues: {
      size: "lg",
      tint: "blue",
      status: "online",
      fallback: "SR",
    },
    controls: [
      { name: "size", label: "Size", type: "select", options: ["xs", "sm", "default", "lg", "xl"] },
      { name: "tint", label: "Tint", type: "select", options: ["neutral", "blue", "emerald", "amber"] },
      { name: "status", label: "Status", type: "select", options: ["none", "online", "busy", "away", "offline"] },
      { name: "fallback", label: "Initials", type: "text" },
    ],
    render: (v) => (
      <Avatar
        size={v.size as "xs" | "sm" | "default" | "lg" | "xl"}
        tint={v.tint as "neutral" | "blue" | "emerald" | "amber"}
        status={v.status === "none" ? undefined : (v.status as "online" | "busy" | "away" | "offline")}
        fallback={String(v.fallback)}
      />
    ),
    generateCode: (v) =>
      `import { Avatar } from "@etherealui/react"\n\nexport function Example() {\n  return (\n    <Avatar${joinProps([
        formatProp("size", v.size, "default"),
        formatProp("tint", v.tint, "neutral"),
        v.status !== "none" ? formatProp("status", v.status) : null,
        formatProp("fallback", v.fallback),
      ])} />\n  )\n}`,
  },

  alert: {
    componentName: "Alert",
    defaultValues: {
      variant: "info",
      title: "Deployment Succeeded",
      description: "Your production bundle is now live across 24 edge regions.",
    },
    controls: [
      {
        name: "variant",
        label: "Variant",
        type: "select",
        options: ["default", "info", "success", "warning", "destructive"],
      },
      { name: "title", label: "Title", type: "text" },
      { name: "description", label: "Description", type: "text" },
    ],
    render: (v) => (
      <div className="w-full max-w-md">
        <Alert variant={v.variant as "default" | "info" | "success" | "warning" | "destructive"}>
          <AlertTitle>{String(v.title)}</AlertTitle>
          <AlertDescription>{String(v.description)}</AlertDescription>
        </Alert>
      </div>
    ),
    generateCode: (v) =>
      `import { Alert, AlertTitle, AlertDescription } from "@etherealui/react"\n\nexport function Example() {\n  return (\n    <Alert${joinProps([formatProp("variant", v.variant, "default")])}>\n      <AlertTitle>${String(v.title)}</AlertTitle>\n      <AlertDescription>${String(v.description)}</AlertDescription>\n    </Alert>\n  )\n}`,
  },

  input: {
    componentName: "Input",
    defaultValues: {
      type: "email",
      placeholder: "name@company.com",
      disabled: false,
    },
    controls: [
      { name: "type", label: "Type", type: "select", options: ["text", "email", "url", "search"] },
      { name: "placeholder", label: "Placeholder", type: "text" },
      { name: "disabled", label: "Disabled", type: "boolean" },
    ],
    render: (v) => (
      <div className="w-full max-w-sm">
        <Input
          type={String(v.type)}
          placeholder={String(v.placeholder)}
          disabled={Boolean(v.disabled)}
        />
      </div>
    ),
    generateCode: (v) =>
      `import { Input } from "@etherealui/react"\n\nexport function Example() {\n  return (\n    <Input${joinProps([
        formatProp("type", v.type, "text"),
        formatProp("placeholder", v.placeholder),
        v.disabled ? "disabled" : null,
      ])} />\n  )\n}`,
  },

  "password-input": {
    componentName: "PasswordInput",
    defaultValues: {
      placeholder: "Enter strong password...",
      showStrengthMeter: true,
      disabled: false,
    },
    controls: [
      { name: "placeholder", label: "Placeholder", type: "text" },
      { name: "showStrengthMeter", label: "Strength Meter", type: "boolean" },
      { name: "disabled", label: "Disabled", type: "boolean" },
    ],
    render: (v) => (
      <div className="w-full max-w-sm">
        <PasswordInput
          placeholder={String(v.placeholder)}
          showStrengthMeter={Boolean(v.showStrengthMeter)}
          disabled={Boolean(v.disabled)}
        />
      </div>
    ),
    generateCode: (v) =>
      `import { PasswordInput } from "@etherealui/react"\n\nexport function Example() {\n  return (\n    <PasswordInput${joinProps([
        formatProp("placeholder", v.placeholder),
        v.showStrengthMeter ? "showStrengthMeter" : null,
        v.disabled ? "disabled" : null,
      ])} />\n  )\n}`,
  },

  progress: {
    componentName: "Progress",
    defaultValues: {
      value: 72,
      variant: "blue",
      size: "default",
      label: "Storage Quota",
      showValue: true,
    },
    controls: [
      { name: "value", label: "Value (%)", type: "number", min: 0, max: 100, step: 1 },
      { name: "variant", label: "Variant", type: "select", options: ["blue", "emerald", "amber", "rose"] },
      { name: "size", label: "Size", type: "select", options: ["sm", "default", "lg"] },
      { name: "label", label: "Label", type: "text" },
      { name: "showValue", label: "Show Value", type: "boolean" },
    ],
    render: (v) => (
      <div className="w-full max-w-sm">
        <Progress
          value={Number(v.value)}
          variant={v.variant as "blue" | "emerald" | "amber" | "rose"}
          size={v.size as "sm" | "default" | "lg"}
          label={String(v.label)}
          showValue={Boolean(v.showValue)}
        />
      </div>
    ),
    generateCode: (v) =>
      `import { Progress } from "@etherealui/react"\n\nexport function Example() {\n  return (\n    <Progress${joinProps([
        formatProp("value", Number(v.value)),
        formatProp("variant", v.variant, "blue"),
        formatProp("size", v.size, "default"),
        formatProp("label", v.label),
        v.showValue ? "showValue" : null,
      ])} />\n  )\n}`,
  },

  slider: {
    componentName: "Slider",
    defaultValues: {
      value: 60,
      min: 0,
      max: 100,
      step: 5,
    },
    controls: [
      { name: "value", label: "Value", type: "number", min: 0, max: 100, step: 5 },
      { name: "step", label: "Step", type: "number", min: 1, max: 25, step: 1 },
    ],
    render: (v) => (
      <div className="w-full max-w-sm">
        <Slider
          value={Number(v.value)}
          min={Number(v.min)}
          max={Number(v.max)}
          step={Number(v.step)}
          onValueChange={() => {}}
        />
      </div>
    ),
    generateCode: (v) =>
      `import { Slider } from "@etherealui/react"\n\nexport function Example() {\n  return (\n    <Slider${joinProps([
        formatProp("value", Number(v.value)),
        formatProp("min", Number(v.min)),
        formatProp("max", Number(v.max)),
        formatProp("step", Number(v.step), 1),
      ])} />\n  )\n}`,
  },

  spinner: {
    componentName: "Spinner",
    defaultValues: {
      size: "md",
      variant: "primary",
      label: "Syncing workspace...",
    },
    controls: [
      { name: "size", label: "Size", type: "select", options: ["xs", "sm", "md", "lg", "xl"] },
      { name: "variant", label: "Variant", type: "select", options: ["default", "primary", "muted"] },
      { name: "label", label: "ARIA Label", type: "text" },
    ],
    render: (v) => (
      <Spinner
        size={v.size as "xs" | "sm" | "md" | "lg" | "xl"}
        variant={v.variant as "default" | "primary" | "muted"}
        label={String(v.label)}
      />
    ),
    generateCode: (v) =>
      `import { Spinner } from "@etherealui/react"\n\nexport function Example() {\n  return (\n    <Spinner${joinProps([
        formatProp("size", v.size, "md"),
        formatProp("variant", v.variant, "default"),
        formatProp("label", v.label, "Loading..."),
      ])} />\n  )\n}`,
  },

  switch: {
    componentName: "Switch",
    defaultValues: {
      checked: true,
      disabled: false,
    },
    controls: [
      { name: "checked", label: "Checked", type: "boolean" },
      { name: "disabled", label: "Disabled", type: "boolean" },
    ],
    render: (v) => (
      <Switch
        checked={Boolean(v.checked)}
        disabled={Boolean(v.disabled)}
        onCheckedChange={() => {}}
      />
    ),
    generateCode: (v) =>
      `import { Switch } from "@etherealui/react"\n\nexport function Example() {\n  return (\n    <Switch${joinProps([
        formatProp("checked", Boolean(v.checked)),
        v.disabled ? "disabled" : null,
      ])} />\n  )\n}`,
  },

  rating: {
    componentName: "Rating",
    defaultValues: {
      value: 4,
      max: 5,
      size: "md",
      readOnly: false,
    },
    controls: [
      { name: "value", label: "Value", type: "number", min: 0, max: 5, step: 1 },
      { name: "size", label: "Size", type: "select", options: ["sm", "md", "lg"] },
      { name: "readOnly", label: "Read Only", type: "boolean" },
    ],
    render: (v) => (
      <Rating
        value={Number(v.value)}
        max={Number(v.max)}
        size={v.size as "sm" | "md" | "lg"}
        readOnly={Boolean(v.readOnly)}
      />
    ),
    generateCode: (v) =>
      `import { Rating } from "@etherealui/react"\n\nexport function Example() {\n  return (\n    <Rating${joinProps([
        formatProp("value", Number(v.value)),
        formatProp("size", v.size, "md"),
        v.readOnly ? "readOnly" : null,
      ])} />\n  )\n}`,
  },

  chip: {
    componentName: "Chip",
    defaultValues: {
      label: "Tailwind v4",
      active: true,
    },
    controls: [
      { name: "label", label: "Label", type: "text" },
      { name: "active", label: "Active", type: "boolean" },
    ],
    render: (v) => <Chip active={Boolean(v.active)}>{String(v.label)}</Chip>,
    generateCode: (v) =>
      `import { Chip } from "@etherealui/react"\n\nexport function Example() {\n  return (\n    <Chip${joinProps([v.active ? "active" : null])}>\n      ${String(v.label)}\n    </Chip>\n  )\n}`,
  },

  "empty-state": {
    componentName: "EmptyState",
    defaultValues: {
      title: "No deployments yet",
      description: "Connect a GitHub repository to trigger your first automated build.",
      primaryActionLabel: "Connect Repo",
    },
    controls: [
      { name: "title", label: "Title", type: "text" },
      { name: "description", label: "Description", type: "text" },
      { name: "primaryActionLabel", label: "Action Label", type: "text" },
    ],
    render: (v) => (
      <div className="w-full max-w-md">
        <EmptyState
          title={String(v.title)}
          description={String(v.description)}
          primaryActionLabel={String(v.primaryActionLabel)}
        />
      </div>
    ),
    generateCode: (v) =>
      `import { EmptyState } from "@etherealui/react"\n\nexport function Example() {\n  return (\n    <EmptyState\n      title="${String(v.title)}"\n      description="${String(v.description)}"\n      primaryActionLabel="${String(v.primaryActionLabel)}"\n    />\n  )\n}`,
  },

  "stat-card": {
    componentName: "StatMetricCard",
    defaultValues: {
      title: "Net Revenue (MRR)",
      value: "$128,430",
      change: "+18.4%",
      trend: "up",
      accent: "blue",
    },
    controls: [
      { name: "title", label: "Title", type: "text" },
      { name: "value", label: "Value", type: "text" },
      { name: "change", label: "Delta", type: "text" },
      { name: "trend", label: "Trend", type: "select", options: ["up", "down"] },
      { name: "accent", label: "Accent", type: "select", options: ["blue", "emerald", "indigo", "amber"] },
    ],
    render: (v) => (
      <div className="w-full max-w-xs">
        <StatMetricCard
          title={String(v.title)}
          value={String(v.value)}
          change={String(v.change)}
          trend={v.trend as "up" | "down"}
          accent={v.accent as "blue" | "emerald" | "indigo" | "amber"}
          sparkline={[24, 32, 36, 48, 55, 68, 82]}
        />
      </div>
    ),
    generateCode: (v) =>
      `import { StatMetricCard } from "@etherealui/react"\n\nexport function Example() {\n  return (\n    <StatMetricCard\n      title="${String(v.title)}"\n      value="${String(v.value)}"\n      change="${String(v.change)}"\n      trend="${String(v.trend)}"\n      accent="${String(v.accent)}"\n    />\n  )\n}`,
  },
}

export function hasPlayground(slug: string): boolean {
  return Boolean(PLAYGROUND_SPECS[slug])
}
