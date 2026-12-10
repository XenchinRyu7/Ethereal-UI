# `@etherealui/cli`

Official CLI for **Ethereal UI (`@etherealui/react`)** — scaffold accessible React 19 primitives, statistical SVG charts, and enterprise dashboard blocks directly into your project.

---

## 🚀 Usage

### 1. Initialize Configuration & `cn` Helper
```bash
npx @etherealui/cli@latest init
```

### 2. Add Components, Charts, or Enterprise Blocks
```bash
npx @etherealui/cli@latest add avatar button stat-card
npx @etherealui/cli@latest add candlestick-chart ai-chat-thread data-table --overwrite
```

### 3. Download OKLCH Theme Presets (870+ Community Themes)
```bash
npx @etherealui/cli@latest theme add cyberpunk
npx @etherealui/cli@latest theme add light-green zen-inspired-theme
npx @etherealui/cli@latest theme list neon
```

### 4. Check & Update Installed Components
```bash
# Compare all local components against the latest registry
npx @etherealui/cli@latest diff
npx @etherealui/cli@latest diff button --verbose

# Update specific or all outdated components
npx @etherealui/cli@latest update button data-table
npx @etherealui/cli@latest update --all
```

### 5. List All 97+ Registry Items
```bash
npx @etherealui/cli@latest list
```

---

## 🔗 Links

- **Documentation & Live Playground**: [https://ethereal-ui.saefulrohman.dev](https://ethereal-ui.saefulrohman.dev)
- **React Package**: [`@etherealui/react`](https://www.npmjs.com/package/@etherealui/react)
- **GitHub Repository**: [https://github.com/XenchinRyu7/Ethereal-UI](https://github.com/XenchinRyu7/Ethereal-UI)
