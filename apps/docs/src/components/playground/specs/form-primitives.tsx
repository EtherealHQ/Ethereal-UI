import * as React from "react"
import {
  Checkbox,
  Input,
  NumberInput,
  PasswordInput,
  Rating,
  SegmentedControl,
  Slider,
  Switch,
  Textarea,
} from "@etherealui/react"
import { formatProp, joinProps } from "../codegen"
import type { PlaygroundSpec } from "../types"

export const FORM_PRIMITIVE_SPECS: Record<string, PlaygroundSpec> = {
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

  textarea: {
    componentName: "Textarea",
    defaultValues: {
      placeholder: "Write release notes or prompt instructions...",
      rows: 3,
      autoResize: true,
      disabled: false,
    },
    controls: [
      { name: "placeholder", label: "Placeholder", type: "text" },
      { name: "rows", label: "Rows", type: "number", min: 2, max: 8, step: 1 },
      { name: "autoResize", label: "Auto Resize", type: "boolean" },
      { name: "disabled", label: "Disabled", type: "boolean" },
    ],
    render: (v) => (
      <div className="w-full max-w-sm">
        <Textarea
          placeholder={String(v.placeholder)}
          rows={Number(v.rows)}
          autoResize={Boolean(v.autoResize)}
          disabled={Boolean(v.disabled)}
        />
      </div>
    ),
    generateCode: (v) =>
      `import { Textarea } from "@etherealui/react"\n\nexport function Example() {\n  return (\n    <Textarea${joinProps([
        formatProp("placeholder", v.placeholder),
        formatProp("rows", Number(v.rows), 3),
        v.autoResize ? "autoResize" : null,
        v.disabled ? "disabled" : null,
      ])} />\n  )\n}`,
  },

  checkbox: {
    componentName: "Checkbox",
    defaultValues: {
      checked: true,
      disabled: false,
      label: "Enable automated nightly backups",
    },
    controls: [
      { name: "checked", label: "Checked", type: "boolean" },
      { name: "disabled", label: "Disabled", type: "boolean" },
      { name: "label", label: "Label", type: "text" },
    ],
    render: (v) => (
      <label className="inline-flex items-center gap-2.5 text-sm text-foreground cursor-pointer">
        <Checkbox checked={Boolean(v.checked)} disabled={Boolean(v.disabled)} />
        <span>{String(v.label)}</span>
      </label>
    ),
    generateCode: (v) =>
      `import { Checkbox } from "@etherealui/react"\n\nexport function Example() {\n  return (\n    <label className="inline-flex items-center gap-2.5 text-sm">\n      <Checkbox${joinProps([
        formatProp("checked", Boolean(v.checked)),
        v.disabled ? "disabled" : null,
      ])} />\n      <span>${String(v.label)}</span>\n    </label>\n  )\n}`,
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

  "number-input": {
    componentName: "NumberInput",
    defaultValues: {
      value: 25000,
      currency: "USD",
      label: "Wire Transfer Amount",
      step: 500,
    },
    controls: [
      { name: "value", label: "Amount", type: "number", min: 0, max: 250000, step: 5000 },
      { name: "currency", label: "Currency", type: "select", options: ["USD", "IDR", "EUR", "SGD"] },
      { name: "label", label: "Label", type: "text" },
    ],
    render: (v) => (
      <div className="w-full max-w-md">
        <NumberInput
          value={Number(v.value)}
          currency={String(v.currency)}
          label={String(v.label)}
          step={Number(v.step)}
          onValueChange={() => {}}
        />
      </div>
    ),
    generateCode: (v) =>
      `import { NumberInput } from "@etherealui/react"\n\nexport function Example() {\n  return (\n    <NumberInput${joinProps([
        formatProp("value", Number(v.value)),
        formatProp("currency", v.currency, "USD"),
        formatProp("label", v.label),
      ])} />\n  )\n}`,
  },

  "segmented-control": {
    componentName: "SegmentedControl",
    defaultValues: {
      size: "md",
      fullWidth: false,
      disabled: false,
    },
    controls: [
      { name: "size", label: "Size", type: "select", options: ["sm", "md", "lg"] },
      { name: "fullWidth", label: "Full Width", type: "boolean" },
      { name: "disabled", label: "Disabled", type: "boolean" },
    ],
    render: (v) => (
      <div className={v.fullWidth ? "w-full max-w-md" : ""}>
        <SegmentedControl
          size={v.size as "sm" | "md" | "lg"}
          fullWidth={Boolean(v.fullWidth)}
          disabled={Boolean(v.disabled)}
          defaultValue="monthly"
          options={[
            { label: "Daily", value: "daily" },
            { label: "Monthly", value: "monthly" },
            { label: "Annual", value: "annual" },
          ]}
        />
      </div>
    ),
    generateCode: (v) =>
      `import { SegmentedControl } from "@etherealui/react"\n\nexport function Example() {\n  return (\n    <SegmentedControl${joinProps([
        formatProp("size", v.size, "md"),
        v.fullWidth ? "fullWidth" : null,
        v.disabled ? "disabled" : null,
      ])}\n      defaultValue="monthly"\n      options={[\n        { label: "Daily", value: "daily" },\n        { label: "Monthly", value: "monthly" },\n        { label: "Annual", value: "annual" },\n      ]}\n    />\n  )\n}`,
  },
}
