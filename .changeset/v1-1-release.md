---
"@etherealui/react": minor
"@etherealui/cli": minor
"@etherealui/mcp": minor
---

# Ethereal UI v1.1.0 Release

Feature, Clean Architecture, and OKLCH theming release across **`@etherealui/react`**, **`@etherealui/cli`**, and **`@etherealui/mcp`**:

- **3 New Full 4-View SaaS Templates (`@etherealui/react`)**: Added modular, interactive `AiAgentWorkspaceTemplate`, `FintechTradingDeskTemplate`, and `CrmPipelineTemplate` (now 6 full SaaS templates).
- **Semantic OKLCH Token Migration (`@etherealui/react`)**: Migrated 70 primitives, blocks, and all 12 statistical SVG charts from hardcoded color pairs to native Tailwind v4 semantic OKLCH tokens (`bg-primary`, `bg-card`, `border-border`, `text-foreground`, `text-muted-foreground`, `var(--primary)`) so all 870+ OKLCH themes apply consistently everywhere.
- **Clean Architecture Chart Split & Quality Gate (`@etherealui/react`)**: Split `chart.tsx` into 12 standalone modules under `packages/ui/src/charts/` and added Vitest + Testing Library + `vitest-axe` accessibility tests.
- **CLI `diff` & `update` Commands (`@etherealui/cli`)**: Added upstream line-diff inspection (`diff --verbose`), one-command syncing (`update --all`), full Clean Architecture modularization (`commands/`, `lib/`, `constants.ts`, `types.ts`), and registry support for all 6 SaaS templates.
- **New AI Agent MCP Server (`@etherealui/mcp`)**: Initial release of the stdio Model Context Protocol server enabling Cursor, Claude Desktop, and Windsurf to browse components, inspect source code, and generate CLI install commands.
