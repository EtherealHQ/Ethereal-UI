import * as React from "react"
import { cn } from "../utils/cn"

export interface RadioGroupOption {
  value: string
  label: string
  description?: string
}

export interface RadioGroupProps {
  options: RadioGroupOption[]
  value: string
  onValueChange: (val: string) => void
  className?: string
}

export const RadioGroup: React.FC<RadioGroupProps> = ({
  options,
  value,
  onValueChange,
  className,
}) => (
  <div role="radiogroup" className={cn("space-y-2", className)}>
    {options.map((opt) => {
      const checked = opt.value === value
      return (
        <label
          key={opt.value}
          onClick={() => onValueChange(opt.value)}
          className={cn(
            "flex items-start gap-3 rounded-xl border p-3.5 transition-colors cursor-pointer",
            checked
              ? "border-primary/50 bg-primary/10"
              : "border-border bg-card hover:bg-accent/60"
          )}
        >
          <span
            className={cn(
              "mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border",
              checked
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border"
            )}
          >
            {checked && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
          </span>
          <div className="space-y-0.5 text-xs">
            <div className="font-medium text-foreground">
              {opt.label}
            </div>
            {opt.description && (
              <div className="text-muted-foreground">
                {opt.description}
              </div>
            )}
          </div>
        </label>
      )
    })}
  </div>
)
RadioGroup.displayName = "RadioGroup"

