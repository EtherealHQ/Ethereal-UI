import * as React from "react"
import {
  AgentProgressBlock,
  ProgressMetricCard,
  StatMetricCard,
  TokenUsageBlock,
} from "@etherealui/react"
import { formatProp, joinProps } from "../codegen"
import type { PlaygroundSpec } from "../types"

export const BLOCK_SPECS: Record<string, PlaygroundSpec> = {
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

  "metric-grid": {
    componentName: "ProgressMetricCard",
    defaultValues: {
      title: "API Rate Quota",
      current: "742,000",
      target: "1M req/mo",
      percentage: 74,
      variant: "blue",
    },
    controls: [
      { name: "title", label: "Title", type: "text" },
      { name: "current", label: "Current Usage", type: "text" },
      { name: "target", label: "Target", type: "text" },
      { name: "percentage", label: "Percentage (%)", type: "number", min: 0, max: 100, step: 1 },
      {
        name: "variant",
        label: "Variant",
        type: "select",
        options: ["blue", "indigo", "emerald", "amber", "rose"],
      },
    ],
    render: (v) => (
      <div className="w-full max-w-sm">
        <ProgressMetricCard
          title={String(v.title)}
          current={String(v.current)}
          target={String(v.target)}
          percentage={Number(v.percentage)}
          variant={v.variant as "blue" | "indigo" | "emerald" | "amber" | "rose"}
        />
      </div>
    ),
    generateCode: (v) =>
      `import { ProgressMetricCard } from "@etherealui/react"\n\nexport function Example() {\n  return (\n    <ProgressMetricCard\n      title="${String(v.title)}"\n      current="${String(v.current)}"\n      target="${String(v.target)}"\n      percentage={${Number(v.percentage)}}\n      variant="${String(v.variant)}"\n    />\n  )\n}`,
  },

  "token-usage": {
    componentName: "TokenUsageBlock",
    defaultValues: {
      variant: "default",
      planName: "Enterprise AI Pro",
      totalContextLabel: "128K Context Window",
    },
    controls: [
      {
        name: "variant",
        label: "Variant",
        type: "select",
        options: ["default", "context-only", "limits-only"],
      },
      { name: "planName", label: "Plan Name", type: "text" },
      { name: "totalContextLabel", label: "Context Label", type: "text" },
    ],
    render: (v) => (
      <div className="w-full max-w-xl">
        <TokenUsageBlock
          variant={v.variant as "default" | "context-only" | "limits-only"}
          planName={String(v.planName)}
          totalContextLabel={String(v.totalContextLabel)}
        />
      </div>
    ),
    generateCode: (v) =>
      `import { TokenUsageBlock } from "@etherealui/react"\n\nexport function Example() {\n  return (\n    <TokenUsageBlock${joinProps([
        formatProp("variant", v.variant, "default"),
        formatProp("planName", v.planName),
        formatProp("totalContextLabel", v.totalContextLabel),
      ])} />\n  )\n}`,
  },

  "agent-progress": {
    componentName: "AgentProgressBlock",
    defaultValues: {
      variant: "default",
      autoPlay: false,
    },
    controls: [
      {
        name: "variant",
        label: "Variant",
        type: "select",
        options: ["default", "reasoning", "search-stream"],
      },
      { name: "autoPlay", label: "Auto Play", type: "boolean" },
    ],
    render: (v) => (
      <div className="w-full max-w-xl">
        <AgentProgressBlock
          variant={v.variant as "default" | "reasoning" | "search-stream"}
          autoPlay={Boolean(v.autoPlay)}
        />
      </div>
    ),
    generateCode: (v) =>
      `import { AgentProgressBlock } from "@etherealui/react"\n\nexport function Example() {\n  return (\n    <AgentProgressBlock${joinProps([
        formatProp("variant", v.variant, "default"),
        v.autoPlay ? "autoPlay" : null,
      ])} />\n  )\n}`,
  },
}
