import * as React from "react"
import {
  Accordion,
  Badge,
  Breadcrumb,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  CardSkeleton,
  Divider,
  Kbd,
  Pagination,
  Skeleton,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@etherealui/react"
import { formatProp, joinProps } from "../codegen"
import type { PlaygroundSpec } from "../types"

export const LAYOUT_PRIMITIVE_SPECS: Record<string, PlaygroundSpec> = {
  card: {
    componentName: "Card",
    defaultValues: {
      title: "Edge Compute Cluster",
      description: "24 active regions across US, EU, and APAC.",
      body: "All nodes are healthy with 99.99% uptime over the last 30 days.",
      showFooter: true,
    },
    controls: [
      { name: "title", label: "Title", type: "text" },
      { name: "description", label: "Description", type: "text" },
      { name: "body", label: "Content", type: "text" },
      { name: "showFooter", label: "Show Footer", type: "boolean" },
    ],
    render: (v) => (
      <Card className="w-full max-w-sm">
        <CardHeader>
          <div className="flex items-center justify-between gap-2">
            <CardTitle>{String(v.title)}</CardTitle>
            <Badge variant="emerald" dot>
              Healthy
            </Badge>
          </div>
          <CardDescription>{String(v.description)}</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-xs text-muted-foreground">{String(v.body)}</p>
        </CardContent>
        {Boolean(v.showFooter) && (
          <CardFooter className="justify-end gap-2">
            <Button variant="outline" size="sm">
              Logs
            </Button>
            <Button variant="primary" size="sm">
              Inspect
            </Button>
          </CardFooter>
        )}
      </Card>
    ),
    generateCode: (v) =>
      `import { Card, CardHeader, CardTitle, CardDescription, CardContent${v.showFooter ? ", CardFooter" : ""}, Button } from "@etherealui/react"\n\nexport function Example() {\n  return (\n    <Card className="max-w-sm">\n      <CardHeader>\n        <CardTitle>${String(v.title)}</CardTitle>\n        <CardDescription>${String(v.description)}</CardDescription>\n      </CardHeader>\n      <CardContent>\n        <p className="text-xs text-muted-foreground">${String(v.body)}</p>\n      </CardContent>${
        v.showFooter
          ? `\n      <CardFooter className="justify-end gap-2">\n        <Button variant="outline" size="sm">Logs</Button>\n        <Button variant="primary" size="sm">Inspect</Button>\n      </CardFooter>`
          : ""
      }\n    </Card>\n  )\n}`,
  },

  tabs: {
    componentName: "Tabs",
    defaultValues: {
      defaultValue: "overview",
      tabOne: "Overview",
      tabTwo: "Analytics",
      tabThree: "API Keys",
    },
    controls: [
      {
        name: "defaultValue",
        label: "Default Tab",
        type: "select",
        options: ["overview", "analytics", "keys"],
      },
      { name: "tabOne", label: "Tab 1 Label", type: "text" },
      { name: "tabTwo", label: "Tab 2 Label", type: "text" },
      { name: "tabThree", label: "Tab 3 Label", type: "text" },
    ],
    render: (v) => (
      <div className="w-full max-w-md" key={String(v.defaultValue)}>
        <Tabs defaultValue={String(v.defaultValue)}>
          <TabsList>
            <TabsTrigger value="overview">{String(v.tabOne)}</TabsTrigger>
            <TabsTrigger value="analytics">{String(v.tabTwo)}</TabsTrigger>
            <TabsTrigger value="keys">{String(v.tabThree)}</TabsTrigger>
          </TabsList>
          <TabsContent value="overview" className="rounded-xl border border-border bg-card p-4 text-xs text-muted-foreground">
            Workspace overview metrics and recent deployment activity.
          </TabsContent>
          <TabsContent value="analytics" className="rounded-xl border border-border bg-card p-4 text-xs text-muted-foreground">
            Real-time edge throughput, latency percentiles, and conversion funnels.
          </TabsContent>
          <TabsContent value="keys" className="rounded-xl border border-border bg-card p-4 text-xs text-muted-foreground">
            Manage scoped production tokens and webhook signing secrets.
          </TabsContent>
        </Tabs>
      </div>
    ),
    generateCode: (v) =>
      `import { Tabs, TabsList, TabsTrigger, TabsContent } from "@etherealui/react"\n\nexport function Example() {\n  return (\n    <Tabs defaultValue="${String(v.defaultValue)}">\n      <TabsList>\n        <TabsTrigger value="overview">${String(v.tabOne)}</TabsTrigger>\n        <TabsTrigger value="analytics">${String(v.tabTwo)}</TabsTrigger>\n        <TabsTrigger value="keys">${String(v.tabThree)}</TabsTrigger>\n      </TabsList>\n      <TabsContent value="overview">Workspace overview...</TabsContent>\n      <TabsContent value="analytics">Real-time analytics...</TabsContent>\n      <TabsContent value="keys">API keys & secrets...</TabsContent>\n    </Tabs>\n  )\n}`,
  },

  accordion: {
    componentName: "Accordion",
    defaultValues: {
      defaultOpenId: "item-1",
    },
    controls: [
      {
        name: "defaultOpenId",
        label: "Default Open",
        type: "select",
        options: ["item-1", "item-2", "item-3"],
      },
    ],
    render: (v) => (
      <div className="w-full max-w-md" key={String(v.defaultOpenId)}>
        <Accordion
          defaultOpenId={String(v.defaultOpenId)}
          items={[
            {
              id: "item-1",
              title: "Does Ethereal UI support Tailwind CSS v4?",
              content: "Yes — it ships native @theme inline OKLCH tokens with zero tailwind.config.js overhead.",
            },
            {
              id: "item-2",
              title: "Can I copy source code via CLI?",
              content: "Run npx @etherealui/cli@latest add <slug> and sync updates anytime with diff & update.",
            },
            {
              id: "item-3",
              title: "Is it compatible with AI coding agents?",
              content: "Connect @etherealui/mcp to Cursor, Claude Desktop, or Windsurf for instant component discovery.",
            },
          ]}
        />
      </div>
    ),
    generateCode: (v) =>
      `import { Accordion } from "@etherealui/react"\n\nexport function Example() {\n  return (\n    <Accordion\n      defaultOpenId="${String(v.defaultOpenId)}"\n      items={[\n        { id: "item-1", title: "Tailwind CSS v4?", content: "Native @theme inline OKLCH tokens." },\n        { id: "item-2", title: "CLI Source Copy?", content: "Use @etherealui/cli add, diff, and update." },\n      ]}\n    />\n  )\n}`,
  },

  kbd: {
    componentName: "Kbd",
    defaultValues: {
      variant: "default",
      size: "sm",
      keys: "⌘ K",
    },
    controls: [
      { name: "variant", label: "Variant", type: "select", options: ["default", "outline", "solid"] },
      { name: "size", label: "Size", type: "select", options: ["xs", "sm", "md"] },
      { name: "keys", label: "Shortcut Keys", type: "text" },
    ],
    render: (v) => (
      <div className="inline-flex items-center gap-1.5">
        {String(v.keys)
          .split(" ")
          .filter(Boolean)
          .map((k, idx) => (
            <Kbd
              key={`${k}-${idx}`}
              variant={v.variant as "default" | "outline" | "solid"}
              size={v.size as "xs" | "sm" | "md"}
            >
              {k}
            </Kbd>
          ))}
      </div>
    ),
    generateCode: (v) =>
      `import { Kbd } from "@etherealui/react"\n\nexport function Example() {\n  return (\n    <Kbd${joinProps([
        formatProp("variant", v.variant, "default"),
        formatProp("size", v.size, "sm"),
      ])}>${String(v.keys)}</Kbd>\n  )\n}`,
  },

  divider: {
    componentName: "Divider",
    defaultValues: {
      label: "OR CONTINUE WITH",
    },
    controls: [{ name: "label", label: "Center Label (empty = plain line)", type: "text" }],
    render: (v) => (
      <div className="w-full max-w-sm">
        <Divider label={String(v.label) || undefined} />
      </div>
    ),
    generateCode: (v) =>
      `import { Divider } from "@etherealui/react"\n\nexport function Example() {\n  return <Divider${joinProps([
        v.label ? formatProp("label", v.label) : null,
      ])} />\n}`,
  },

  skeleton: {
    componentName: "Skeleton",
    defaultValues: {
      preset: "card",
    },
    controls: [
      { name: "preset", label: "Preset", type: "select", options: ["card", "profile", "lines"] },
    ],
    render: (v) => {
      if (v.preset === "card") {
        return (
          <div className="w-full max-w-xs">
            <CardSkeleton />
          </div>
        )
      }
      if (v.preset === "profile") {
        return (
          <div className="flex w-full max-w-xs items-center gap-3">
            <Skeleton className="h-11 w-11 rounded-full shrink-0" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-3.5 w-32" />
              <Skeleton className="h-3 w-44" />
            </div>
          </div>
        )
      }
      return (
        <div className="w-full max-w-sm space-y-2.5">
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-3.5 w-full" />
          <Skeleton className="h-3.5 w-5/6" />
        </div>
      )
    },
    generateCode: (v) =>
      v.preset === "card"
        ? `import { CardSkeleton } from "@etherealui/react"\n\nexport function Example() {\n  return <CardSkeleton />\n}`
        : `import { Skeleton } from "@etherealui/react"\n\nexport function Example() {\n  return (\n    <div className="space-y-2.5">\n      <Skeleton className="h-4 w-3/4" />\n      <Skeleton className="h-3.5 w-full" />\n    </div>\n  )\n}`,
  },

  breadcrumb: {
    componentName: "Breadcrumb",
    defaultValues: {
      root: "Workspace",
      section: "Templates",
      current: "CRM Pipeline",
    },
    controls: [
      { name: "root", label: "Root", type: "text" },
      { name: "section", label: "Section", type: "text" },
      { name: "current", label: "Current Page", type: "text" },
    ],
    render: (v) => (
      <Breadcrumb
        items={[
          { label: String(v.root), href: "#" },
          { label: String(v.section), href: "#" },
          { label: String(v.current) },
        ]}
      />
    ),
    generateCode: (v) =>
      `import { Breadcrumb } from "@etherealui/react"\n\nexport function Example() {\n  return (\n    <Breadcrumb\n      items={[\n        { label: "${String(v.root)}", href: "/" },\n        { label: "${String(v.section)}", href: "/templates" },\n        { label: "${String(v.current)}" },\n      ]}\n    />\n  )\n}`,
  },

  pagination: {
    componentName: "Pagination",
    defaultValues: {
      totalPages: 5,
      initialPage: 2,
    },
    controls: [
      { name: "totalPages", label: "Total Pages", type: "number", min: 2, max: 8, step: 1 },
      { name: "initialPage", label: "Initial Page", type: "number", min: 1, max: 5, step: 1 },
    ],
    render: (v) => (
      <Pagination
        key={`${v.totalPages}-${v.initialPage}`}
        totalPages={Number(v.totalPages)}
        initialPage={Math.min(Number(v.initialPage), Number(v.totalPages))}
      />
    ),
    generateCode: (v) =>
      `import { Pagination } from "@etherealui/react"\n\nexport function Example() {\n  return (\n    <Pagination${joinProps([
        formatProp("totalPages", Number(v.totalPages), 5),
        formatProp("initialPage", Math.min(Number(v.initialPage), Number(v.totalPages)), 1),
      ])} />\n  )\n}`,
  },
}
