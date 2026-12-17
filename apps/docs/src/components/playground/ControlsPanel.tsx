import * as React from "react"
import { cn } from "@etherealui/react"
import type { ControlValue, PlaygroundControl } from "./types"

export interface ControlsPanelProps {
  componentName: string
  controls: PlaygroundControl[]
  values: Record<string, ControlValue>
  onUpdate: (name: string, value: ControlValue) => void
}

export const ControlsPanel: React.FC<ControlsPanelProps> = ({
  componentName,
  controls,
  values,
  onUpdate,
}) => {
  return (
    <div className="space-y-3.5 p-4 sm:p-5 lg:col-span-5">
      <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
        {componentName} Props
      </div>

      <div className="space-y-3">
        {controls.map((ctrl) => {
          const current = values[ctrl.name]

          if (ctrl.type === "boolean") {
            const checked = Boolean(current)
            return (
              <label
                key={ctrl.name}
                className="flex items-center justify-between rounded-xl border border-border bg-background px-3 py-2 text-xs cursor-pointer"
              >
                <span className="font-medium text-foreground">{ctrl.label}</span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={checked}
                  onClick={() => onUpdate(ctrl.name, !checked)}
                  className={cn(
                    "relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors cursor-pointer",
                    checked ? "bg-primary" : "bg-muted"
                  )}
                >
                  <span
                    className={cn(
                      "inline-block h-3.5 w-3.5 rounded-full bg-white shadow-2xs transition-transform",
                      checked ? "translate-x-4.5" : "translate-x-1"
                    )}
                  />
                </button>
              </label>
            )
          }

          if (ctrl.type === "select") {
            return (
              <div key={ctrl.name} className="space-y-1.5">
                <div className="text-[11px] font-medium text-muted-foreground">
                  {ctrl.label}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {ctrl.options.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => onUpdate(ctrl.name, opt)}
                      className={cn(
                        "rounded-lg border px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer",
                        current === opt
                          ? "border-primary bg-primary/10 text-primary"
                          : "border-border bg-background text-muted-foreground hover:text-foreground"
                      )}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            )
          }

          if (ctrl.type === "number") {
            return (
              <div key={ctrl.name} className="space-y-1.5">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-medium text-muted-foreground">{ctrl.label}</span>
                  <span className="font-mono font-semibold text-foreground">
                    {Number(current)}
                  </span>
                </div>
                <input
                  type="range"
                  min={ctrl.min}
                  max={ctrl.max}
                  step={ctrl.step ?? 1}
                  value={Number(current)}
                  onChange={(e) => onUpdate(ctrl.name, Number(e.target.value))}
                  className="w-full accent-primary cursor-pointer"
                />
              </div>
            )
          }

          return (
            <div key={ctrl.name} className="space-y-1">
              <label className="text-[11px] font-medium text-muted-foreground">
                {ctrl.label}
              </label>
              <input
                type="text"
                value={String(current ?? "")}
                placeholder={ctrl.placeholder}
                onChange={(e) => onUpdate(ctrl.name, e.target.value)}
                className="h-8 w-full rounded-lg border border-border bg-background px-2.5 text-xs text-foreground focus:border-ring focus:outline-none"
              />
            </div>
          )
        })}
      </div>
    </div>
  )
}
