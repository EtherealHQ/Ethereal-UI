import * as React from "react"
import { Monitor, Moon, Palette, Sun } from "lucide-react"
import { cn } from "@etherealui/react"
import { PLAYGROUND_THEME_PRESETS } from "./theme-presets"
import type { StageSurface } from "./types"

export interface ThemeSwitcherBarProps {
  activeThemeId: string
  onSelectTheme: (id: string) => void
  surface: StageSurface
  onSelectSurface: (surface: StageSurface) => void
}

export const ThemeSwitcherBar: React.FC<ThemeSwitcherBarProps> = ({
  activeThemeId,
  onSelectTheme,
  surface,
  onSelectSurface,
}) => {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-muted/30 px-4 py-2.5">
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="mr-1 inline-flex items-center gap-1 text-[11px] font-medium text-muted-foreground">
          <Palette className="h-3.5 w-3.5" />
          Theme
        </span>
        {PLAYGROUND_THEME_PRESETS.map((preset) => {
          const isActive = preset.id === activeThemeId
          return (
            <button
              key={preset.id}
              type="button"
              onClick={() => onSelectTheme(preset.id)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium transition-colors cursor-pointer",
                isActive
                  ? "border-primary bg-primary/10 text-foreground"
                  : "border-border bg-background text-muted-foreground hover:text-foreground"
              )}
              title={`Preview with ${preset.label} OKLCH theme`}
            >
              <span
                className="h-2.5 w-2.5 rounded-full border border-black/15"
                style={{ backgroundColor: preset.swatch }}
              />
              <span>{preset.label}</span>
            </button>
          )
        })}
      </div>

      <div className="inline-flex items-center rounded-lg border border-border bg-background p-0.5">
        {(
          [
            { id: "auto", label: "Auto", icon: Monitor },
            { id: "light", label: "Light", icon: Sun },
            { id: "dark", label: "Dark", icon: Moon },
          ] as const
        ).map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => onSelectSurface(id)}
            className={cn(
              "inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-medium transition-colors cursor-pointer",
              surface === id
                ? "bg-muted text-foreground shadow-2xs"
                : "text-muted-foreground hover:text-foreground"
            )}
            title={`Stage surface: ${label}`}
          >
            <Icon className="h-3 w-3" />
            <span className="hidden sm:inline">{label}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
