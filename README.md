<div align="center">
  <img src="./apps/docs/public/favicon.svg" alt="Ethereal UI Logo" width="64" height="64" />

  # Ethereal UI (`@etherealui/react`)

  **Free, Open-Source, Modern Enterprise Dashboard Blocks & Component System for React**

  [![NPM Version](https://img.shields.io/npm/v/@etherealui/react?style=flat-square&logo=npm&color=2563eb&label=%40etherealui%2Freact)](https://www.npmjs.com/package/@etherealui/react)
  [![License: MIT](https://img.shields.io/badge/License-MIT-10b981.svg?style=flat-square)](./LICENSE)
  [![Astro Docs](https://img.shields.io/badge/Docs-Astro%20v5-ff5d01?style=flat-square&logo=astro&logoColor=white)](https://ethereal-ui.saefulrohman.dev)
  [![Tailwind CSS v4](https://img.shields.io/badge/Tailwind%20CSS-v4.0-38bdf8?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
  [![Build Status](https://img.shields.io/github/actions/workflow/status/XenchinRyu7/Ethereal-UI/release.yml?branch=main&style=flat-square&logo=githubactions&logoColor=white&label=Build%20%26%20Release)](https://github.com/XenchinRyu7/Ethereal-UI/actions)

  <p align="center">
    <a href="https://ethereal-ui.saefulrohman.dev"><strong>Explore Documentation (EN &amp; ID)</strong></a> ·
    <a href="https://ethereal-ui.saefulrohman.dev/components"><strong>58+ Primitives</strong></a> ·
    <a href="https://ethereal-ui.saefulrohman.dev/charts"><strong>12 Statistical Charts</strong></a> ·
    <a href="https://ethereal-ui.saefulrohman.dev/blocks"><strong>22+ Enterprise &amp; AI Blocks</strong></a> ·
    <a href="https://ethereal-ui.saefulrohman.dev/templates"><strong>SaaS Templates</strong></a> ·
    <a href="https://ethereal-ui.saefulrohman.dev/themes"><strong>870+ Themes</strong></a>
  </p>
</div>

---

## ✨ Vision & Differentiator

Most modern UI ecosystems lock their most valuable **Application Shells**, **Multi-Metric Analytics Grids**, **Data Tables with Slide-Over Drawers**, **AI Agent Workflows**, and **RBAC Settings Views** behind $299+ commercial paywalls.

**Ethereal UI (`@etherealui/react`)** is built to democratize enterprise interface engineering:

- **100% Free & Open-Source Enterprise Blocks**: Every primitive, zero-dependency SVG chart, complex data table, AI/Agentic block, FinTech/HRMS workflow, and full-page SaaS template is completely free under the [MIT License](./LICENSE).
- **Balanced High-Contrast Light & Dark Mode**: Engineered with crisp `1px` structural borders, high-contrast outlines, and semantic OKLCH CSS variables that look equally sharp in both Light Mode and Dark Mode.
- **870+ Community OKLCH Theme Presets**: Browse, live-preview, and install 870+ color palettes directly from the [Theme Explorer](https://ethereal-ui.saefulrohman.dev/themes) or via `npx @etherealui/cli@latest theme add <slug>`.
- **Tailwind CSS v4 Native**: Zero legacy `tailwind.config.js` overhead—powered by `@import "tailwindcss";` and native `@theme` tokens.
- **Headless WAI-ARIA Accessibility**: Built on top of **Radix UI Primitives** and **Class Variance Authority (CVA)** with full keyboard navigation and strict TypeScript types.
- **Dual Consumption Workflow**: Install `@etherealui/react` directly from NPM **or** copy source code into your project via `@etherealui/cli` and our `shadcn`-compatible JSON Registry (`/registry/[slug].json`).
- **Bilingual Documentation (`EN | ID`)**: Full core guides available in both English and Indonesian with a live language switcher.

---

## 📦 Installation

### Option 1: Install via NPM (`@etherealui/react`)

Install `@etherealui/react` and its peer utilities using your preferred package manager:

```bash
# Using pnpm (recommended)
pnpm add @etherealui/react lucide-react clsx tailwind-merge class-variance-authority

# Using npm
npm install @etherealui/react lucide-react clsx tailwind-merge class-variance-authority

# Using yarn
yarn add @etherealui/react lucide-react clsx tailwind-merge class-variance-authority
```

Import the Ethereal UI stylesheet in your application's root CSS or entry file:

```css
@import "tailwindcss";
@import "@etherealui/react/styles.css";
```

### Option 2: Copy Source via CLI (`@etherealui/cli`)

Prefer owning the source code directly in your repository? Use the official CLI to scaffold components, blocks, and OKLCH themes:

```bash
# Initialize config & cn() utility
npx @etherealui/cli@latest init

# Add primitives, charts, or enterprise blocks
npx @etherealui/cli@latest add button data-table candlestick-chart ai-chat-thread

# Install any of the 870+ OKLCH theme presets
npx @etherealui/cli@latest theme add cyberpunk
```

---

## 🚀 Quickstart Usage

Compose accessible primitives and production-ready enterprise dashboard blocks in seconds:

```tsx
import {
  AppShell,
  Avatar,
  Button,
  StatCard,
  PageHeaderBar,
} from "@etherealui/react"

export default function ExecutiveDashboard() {
  return (
    <AppShell
      workspaceName="Acme Corp"
      planBadge="Enterprise"
      breadcrumbs={["Workspace", "Analytics", "Overview"]}
      user={{
        name: "Saeful Rohman",
        email: "saefulrohmandevelopers@gmail.com",
        initials: "SR",
      }}
    >
      <PageHeaderBar
        title="Revenue & Telemetry Overview"
        subtitle="Real-time financial metrics, active seats, and API throughput across regions."
        badge="Live Sync"
        actions={
          <div className="flex items-center gap-2.5">
            <Avatar initials="SR" size="sm" tint="blue" status="online" />
            <Button variant="outline" size="sm">Export CSV</Button>
            <Button variant="primary" size="sm">Create Report</Button>
          </div>
        }
      />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <StatCard
          title="Net Revenue (MRR)"
          value="$128,430"
          change="+18.4%"
          trend="up"
          accent="blue"
          sparkline={[32, 40, 38, 52, 61, 58, 74, 89]}
        />
        <StatCard
          title="Active Enterprise Seats"
          value="14,892"
          change="+11.2%"
          trend="up"
          accent="emerald"
          sparkline={[20, 24, 28, 35, 42, 49, 55, 64]}
        />
        <StatCard
          title="P99 Edge Latency"
          value="18.4ms"
          change="-4.1%"
          trend="up"
          accent="indigo"
          sparkline={[44, 41, 39, 35, 31, 28, 22, 18]}
        />
      </div>
    </AppShell>
  )
}
```

---

## 🧩 What's Inside `@etherealui/react`

| Category | Count | Included Components & Blocks |
| :--- | :---: | :--- |
| **Base Primitives** | **58** | `Accordion`, `Alert`, `AlertDialog`, `Announcement`, `AspectRatio`, `Avatar`, `Badge`, `Breadcrumb`, `Button`, `ButtonGroup`, `Calendar`, `Card`, `Carousel`, `Checkbox`, `Chip`, `CloseButton`, `Collapsible`, `ColorPicker`, `Combobox`, `CommandPalette`, `ContextMenuBox`, `CopyButton`, `DateCalendar`, `DatePicker`, `DateRangePicker`, `DescriptionList`, `Dialog`, `Divider`, `Drawer`, `DropdownMenu`, `EmptyState`, `FileDropzone`, `FormField`, `HoverCard`, `IconButton`, `Input`, `Kbd`, `Modal`, `NumberInput`, `OtpInput`, `Pagination`, `PasswordInput`, `Popover`, `Progress`, `RadioGroup`, `Rating`, `SegmentedControl`, `Select`, `Sheet`, `Skeleton`, `Slider`, `Spinner`, `Stepper`, `Switch`, `Table`, `Tabs`, `TagInput`, `Textarea`, `Timeline`, `ToastCard`, `Tooltip` |
| **Statistical Charts** | **12** | `AreaStatisticChart`, `BarStatisticChart`, `LineStatisticChart`, `DonutStatisticChart`, `RadialStatisticChart`, `HeatmapStatisticChart`, `CandlestickChart`, `DepthChart`, `RadarChart`, `FunnelChart`, `GaugeChart`, `TreemapChart` |
| **Enterprise & AI Blocks** | **22** | `AppShell`, `SidebarShell`, `HeaderNavbar`, `PageHeaderBar`, `StatCard`, `ProgressMetricCard`, `MultiMetricGrid`, `EnterpriseDataTable`, `AdvancedFilterBar`, `UserProfileFormBlock`, `TeamRbacTableBlock`, `SecurityPasswordFormBlock`, `BillingPlanCardBlock`, `LoginForm`, `PromptComposer`, `AiChatThread`, `AgentProgress`, `TokenUsage`, `KanbanBoard`, `ApprovalWorkflow`, `TransactionLedger`, `OrgDirectory`, `EventScheduler`, `SystemHealth`, `NotificationCenter` |
| **SaaS Templates** | **3+** | `ExecutiveAnalyticsTemplate`, `ControlTowerTemplate`, `WorkspaceSettingsTemplate` (plus `InteractiveShell`) |

---

## 🏗️ Monorepo Structure

Ethereal UI is organized as a high-performance **pnpm + Turborepo** monorepo:

```text
ethereal-ui/
├── .changeset/                 # Changesets versioning & automated release notes
├── .github/workflows/          # GitHub Actions CI/CD (release.yml & deploy-docs.yml)
├── .husky/                     # Pre-commit quality gate (ESLint + tsc + Astro build)
├── apps/
│   └── docs/                   # Astro v5 Bilingual Documentation, Registry & Theme Explorer
├── packages/
│   ├── ui/                     # @etherealui/react source, Tailwind v4 tokens & tsup bundler
│   └── cli/                    # @etherealui/cli scaffolding & theme installer
├── scripts/                    # Theme sync & build automation scripts
├── ETHEREAL_AGENT_GUIDE.md     # AI agent reference & component usage guide
├── CONTRIBUTING.md             # Contributor setup, coding standards & PR workflow
├── FUNDING.md                  # Open-source sponsorship & enterprise support guide
├── LICENSE                     # MIT License (Copyright © 2026 Saeful Rohman)
├── SECURITY.md                 # Private vulnerability disclosure policy
└── SUPPORT.md                  # Community support & bug reporting guide
```

### Local Development Commands

```bash
# Install dependencies across all workspaces
pnpm install

# Start documentation & component development servers with instant HMR
pnpm dev

# Run ESLint & strict TypeScript typechecking across workspaces
pnpm lint

# Build @etherealui/react, @etherealui/cli, and static documentation routes
pnpm build
```

---

## 🔗 Links & Resources

- **Official Documentation & Playground**: [https://ethereal-ui.saefulrohman.dev](https://ethereal-ui.saefulrohman.dev)
- **NPM Package Registry**: [https://www.npmjs.com/package/@etherealui/react](https://www.npmjs.com/package/@etherealui/react)
- **Author's Personal Website**: [https://saefulrohman.dev](https://saefulrohman.dev)
- **Contributing Guide**: [CONTRIBUTING.md](./CONTRIBUTING.md)
- **Funding & Sponsorship**: [FUNDING.md](./FUNDING.md)
- **Support & Bug Reports**: [SUPPORT.md](./SUPPORT.md)
- **Security Policy**: [SECURITY.md](./SECURITY.md)

---

## 🙏 Acknowledgements & Community Credits

Ethereal UI proudly builds upon and draws inspiration from wonderful projects in the modern web community:
- **[Radix UI](https://www.radix-ui.com/)**: Unstyled, accessible primitives powering component accessibility and keyboard navigation.
- **[Tailwind CSS v4](https://tailwindcss.com/)**: High-performance CSS-first styling engine and `@theme inline` architecture.
- **[tweakcn](https://tweakcn.com)**: Created by [Sahaj (@jnsahaj)](https://github.com/jnsahaj/tweakcn) — the 870+ color palettes featured in our Theme Explorer are adapted and ported from community presets on tweakcn into native OKLCH CSS variables.
- **[Lucide Icons](https://lucide.dev/)**: Clean, consistent open-source vector icon family.

---

## 📄 License

Licensed under the **[MIT License](./LICENSE)** · Copyright © 2026 **[Saeful Rohman](https://saefulrohman.dev)**.
