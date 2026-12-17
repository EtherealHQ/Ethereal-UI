import * as React from "react"
import {
  AreaStatisticChart,
  BarStatisticChart,
  DonutStatisticChart,
  GaugeStatisticChart,
  LineStatisticChart,
  RadarStatisticChart,
} from "@etherealui/react"
import { formatProp, joinProps } from "../codegen"
import type { PlaygroundSpec } from "../types"

export const CHART_SPECS: Record<string, PlaygroundSpec> = {
  "area-chart": {
    componentName: "AreaStatisticChart",
    defaultValues: {
      title: "Recurring Revenue Velocity",
      subtitle: "Net MRR expansion vs baseline forecast",
    },
    controls: [
      { name: "title", label: "Title", type: "text" },
      { name: "subtitle", label: "Subtitle", type: "text" },
    ],
    render: (v) => (
      <div className="w-full">
        <AreaStatisticChart title={String(v.title)} subtitle={String(v.subtitle)} />
      </div>
    ),
    generateCode: (v) =>
      `import { AreaStatisticChart } from "@etherealui/react"\n\nexport function Example() {\n  return (\n    <AreaStatisticChart${joinProps([
        formatProp("title", v.title),
        formatProp("subtitle", v.subtitle),
      ])} />\n  )\n}`,
  },

  "bar-chart": {
    componentName: "BarStatisticChart",
    defaultValues: {
      title: "Monthly Cohort Conversion",
      subtitle: "Enterprise vs self-serve onboarding completion (%)",
    },
    controls: [
      { name: "title", label: "Title", type: "text" },
      { name: "subtitle", label: "Subtitle", type: "text" },
    ],
    render: (v) => (
      <div className="w-full">
        <BarStatisticChart title={String(v.title)} subtitle={String(v.subtitle)} />
      </div>
    ),
    generateCode: (v) =>
      `import { BarStatisticChart } from "@etherealui/react"\n\nexport function Example() {\n  return (\n    <BarStatisticChart${joinProps([
        formatProp("title", v.title),
        formatProp("subtitle", v.subtitle),
      ])} />\n  )\n}`,
  },

  "line-chart": {
    componentName: "LineStatisticChart",
    defaultValues: {
      title: "Edge API Response Latency (ms)",
      subtitle: "P95 vs P50 global edge worker response time over 24 hours",
    },
    controls: [
      { name: "title", label: "Title", type: "text" },
      { name: "subtitle", label: "Subtitle", type: "text" },
    ],
    render: (v) => (
      <div className="w-full">
        <LineStatisticChart title={String(v.title)} subtitle={String(v.subtitle)} />
      </div>
    ),
    generateCode: (v) =>
      `import { LineStatisticChart } from "@etherealui/react"\n\nexport function Example() {\n  return (\n    <LineStatisticChart${joinProps([
        formatProp("title", v.title),
        formatProp("subtitle", v.subtitle),
      ])} />\n  )\n}`,
  },

  "donut-chart": {
    componentName: "DonutStatisticChart",
    defaultValues: {
      title: "Revenue Distribution by Tier",
    },
    controls: [{ name: "title", label: "Title", type: "text" }],
    render: (v) => (
      <div className="w-full">
        <DonutStatisticChart title={String(v.title)} />
      </div>
    ),
    generateCode: (v) =>
      `import { DonutStatisticChart } from "@etherealui/react"\n\nexport function Example() {\n  return <DonutStatisticChart${joinProps([
        formatProp("title", v.title),
      ])} />\n}`,
  },

  "gauge-chart": {
    componentName: "GaugeStatisticChart",
    defaultValues: {
      title: "Cluster Compute & GPU Pressure",
      subtitle: "Real-time AI inference capacity load",
      value: 78,
      unit: "%",
      statusLabel: "Elevated",
    },
    controls: [
      { name: "title", label: "Title", type: "text" },
      { name: "subtitle", label: "Subtitle", type: "text" },
      { name: "value", label: "Value", type: "number", min: 0, max: 100, step: 1 },
      { name: "unit", label: "Unit", type: "text" },
      {
        name: "statusLabel",
        label: "Status Label",
        type: "select",
        options: ["Optimal", "Elevated", "Critical"],
      },
    ],
    render: (v) => (
      <div className="w-full max-w-md">
        <GaugeStatisticChart
          title={String(v.title)}
          subtitle={String(v.subtitle)}
          value={Number(v.value)}
          unit={String(v.unit)}
          statusLabel={String(v.statusLabel)}
        />
      </div>
    ),
    generateCode: (v) =>
      `import { GaugeStatisticChart } from "@etherealui/react"\n\nexport function Example() {\n  return (\n    <GaugeStatisticChart${joinProps([
        formatProp("title", v.title),
        formatProp("subtitle", v.subtitle),
        formatProp("value", Number(v.value)),
        formatProp("unit", v.unit, "%"),
        formatProp("statusLabel", v.statusLabel),
      ])} />\n  )\n}`,
  },

  "radar-chart": {
    componentName: "RadarStatisticChart",
    defaultValues: {
      title: "AI Foundation Model Capability Radar",
      subtitle: "Multi-axis intelligence, speed, and safety benchmark",
    },
    controls: [
      { name: "title", label: "Title", type: "text" },
      { name: "subtitle", label: "Subtitle", type: "text" },
    ],
    render: (v) => (
      <div className="w-full">
        <RadarStatisticChart title={String(v.title)} subtitle={String(v.subtitle)} />
      </div>
    ),
    generateCode: (v) =>
      `import { RadarStatisticChart } from "@etherealui/react"\n\nexport function Example() {\n  return (\n    <RadarStatisticChart${joinProps([
        formatProp("title", v.title),
        formatProp("subtitle", v.subtitle),
      ])} />\n  )\n}`,
  },
}
