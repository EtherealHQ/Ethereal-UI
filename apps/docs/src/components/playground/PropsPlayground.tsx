import * as React from "react"
import { RotateCcw, SlidersHorizontal } from "lucide-react"
import { SyntaxHighlightedCodeBox } from "../preview/syntax-highlighter"
import { ControlsPanel } from "./ControlsPanel"
import { PLAYGROUND_SPECS } from "./specs"
import type { ControlValue } from "./types"

export interface PropsPlaygroundProps {
  slug: string
}

export const PropsPlayground: React.FC<PropsPlaygroundProps> = ({ slug }) => {
  const spec = PLAYGROUND_SPECS[slug]
  const [values, setValues] = React.useState<Record<string, ControlValue>>(
    () => (spec ? { ...spec.defaultValues } : {})
  )

  React.useEffect(() => {
    if (spec) setValues({ ...spec.defaultValues })
  }, [slug, spec])

  if (!spec) return null

  const updateValue = (name: string, nextVal: ControlValue) => {
    setValues((prev) => ({ ...prev, [name]: nextVal }))
  }

  const liveCode = spec.generateCode(values)

  return (
    <section id="playground" className="space-y-4 scroll-mt-20">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="flex items-center gap-2 text-lg font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
            <SlidersHorizontal className="h-4 w-4 text-primary" />
            Interactive Props Playground
          </h2>
          <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">
            Tweak props live to test variants, sizes, and states — the TSX snippet updates automatically.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setValues({ ...spec.defaultValues })}
          className="inline-flex h-8 items-center gap-1.5 rounded-xl border border-border bg-card px-3 text-xs font-medium text-foreground hover:bg-accent transition-colors cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset
        </button>
      </div>

      {/* Live Preview + Controls Grid */}
      <div className="grid grid-cols-1 overflow-hidden rounded-2xl border border-border bg-card shadow-2xs lg:grid-cols-12">
        {/* Live Stage */}
        <div className="flex min-h-[240px] items-center justify-center bg-background/60 p-6 sm:p-10 lg:col-span-7 border-b border-border lg:border-b-0 lg:border-r">
          {spec.render(values)}
        </div>

        {/* Controls Panel */}
        <ControlsPanel
          componentName={spec.componentName}
          controls={spec.controls}
          values={values}
          onUpdate={updateValue}
        />
      </div>

      {/* Live Auto-Generated Code */}
      <SyntaxHighlightedCodeBox code={liveCode} filename={`${slug}-playground.tsx`} />
    </section>
  )
}
