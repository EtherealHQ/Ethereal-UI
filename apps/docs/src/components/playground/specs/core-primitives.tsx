import * as React from "react"
import { Sparkles } from "lucide-react"
import {
  Alert,
  AlertDescription,
  AlertTitle,
  Announcement,
  Avatar,
  Badge,
  Button,
  Chip,
  CopyButton,
  EmptyState,
  IconButton,
  Progress,
  Spinner,
  ToastCard,
} from "@etherealui/react"
import { formatProp, joinProps } from "../codegen"
import type { PlaygroundSpec } from "../types"

export const CORE_PRIMITIVE_SPECS: Record<string, PlaygroundSpec> = {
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
      { name: "size", label: "Size", type: "select", options: ["sm", "default", "lg"] },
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

  "icon-button": {
    componentName: "IconButton",
    defaultValues: {
      variant: "outline",
      label: "Run AI Action",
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
      { name: "label", label: "ARIA Label", type: "text" },
      { name: "loading", label: "Loading", type: "boolean" },
      { name: "disabled", label: "Disabled", type: "boolean" },
    ],
    render: (v) => (
      <IconButton
        label={String(v.label)}
        variant={v.variant as "primary" | "secondary" | "outline" | "ghost" | "destructive" | "glow"}
        loading={Boolean(v.loading)}
        disabled={Boolean(v.disabled)}
      >
        <Sparkles className="h-4 w-4" />
      </IconButton>
    ),
    generateCode: (v) =>
      `import { Sparkles } from "lucide-react"\nimport { IconButton } from "@etherealui/react"\n\nexport function Example() {\n  return (\n    <IconButton${joinProps([
        formatProp("label", v.label),
        formatProp("variant", v.variant, "primary"),
        v.loading ? "loading" : null,
        v.disabled ? "disabled" : null,
      ])}>\n      <Sparkles className="h-4 w-4" />\n    </IconButton>\n  )\n}`,
  },

  "copy-button": {
    componentName: "CopyButton",
    defaultValues: {
      value: "npx @etherealui/cli@latest add button",
      label: "Copy CLI",
      copiedLabel: "Copied!",
      showText: true,
    },
    controls: [
      { name: "value", label: "Value to Copy", type: "text" },
      { name: "label", label: "Label", type: "text" },
      { name: "copiedLabel", label: "Copied Label", type: "text" },
      { name: "showText", label: "Show Text", type: "boolean" },
    ],
    render: (v) => (
      <CopyButton
        value={String(v.value)}
        label={String(v.label)}
        copiedLabel={String(v.copiedLabel)}
        showText={Boolean(v.showText)}
      />
    ),
    generateCode: (v) =>
      `import { CopyButton } from "@etherealui/react"\n\nexport function Example() {\n  return (\n    <CopyButton${joinProps([
        formatProp("value", v.value),
        formatProp("label", v.label, "Copy"),
        formatProp("copiedLabel", v.copiedLabel, "Copied"),
        v.showText ? "showText" : null,
      ])} />\n  )\n}`,
  },

  badge: {
    componentName: "Badge",
    defaultValues: {
      variant: "blue",
      label: "v1.1.0 Live",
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

  announcement: {
    componentName: "Announcement",
    defaultValues: {
      tag: "v1.1",
      title: "Ethereal UI MCP Server & 6 SaaS Templates are live",
      href: "/templates",
    },
    controls: [
      { name: "tag", label: "Tag", type: "text" },
      { name: "title", label: "Title", type: "text" },
      { name: "href", label: "Href", type: "text" },
    ],
    render: (v) => (
      <Announcement
        tag={String(v.tag)}
        title={String(v.title)}
        href={String(v.href)}
      />
    ),
    generateCode: (v) =>
      `import { Announcement } from "@etherealui/react"\n\nexport function Example() {\n  return (\n    <Announcement${joinProps([
        formatProp("tag", v.tag, "New"),
        formatProp("title", v.title),
        formatProp("href", v.href, "#"),
      ])} />\n  )\n}`,
  },

  toast: {
    componentName: "ToastCard",
    defaultValues: {
      variant: "success",
      title: "Workspace synced",
      description: "All 98 registry items verified against upstream.",
    },
    controls: [
      { name: "variant", label: "Variant", type: "select", options: ["info", "success", "warning", "error"] },
      { name: "title", label: "Title", type: "text" },
      { name: "description", label: "Description", type: "text" },
    ],
    render: (v) => (
      <div className="w-full max-w-sm">
        <ToastCard
          variant={v.variant as "info" | "success" | "warning" | "error"}
          title={String(v.title)}
          description={String(v.description)}
        />
      </div>
    ),
    generateCode: (v) =>
      `import { ToastCard } from "@etherealui/react"\n\nexport function Example() {\n  return (\n    <ToastCard${joinProps([
        formatProp("variant", v.variant, "info"),
        formatProp("title", v.title),
        formatProp("description", v.description),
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
}
