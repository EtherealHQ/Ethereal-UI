import { BLOCK_SPECS } from "./specs/blocks"
import { CHART_SPECS } from "./specs/charts"
import { CORE_PRIMITIVE_SPECS } from "./specs/core-primitives"
import { FORM_PRIMITIVE_SPECS } from "./specs/form-primitives"
import { LAYOUT_PRIMITIVE_SPECS } from "./specs/layout-primitives"
import type { PlaygroundSpec } from "./types"

export const PLAYGROUND_SPECS: Record<string, PlaygroundSpec> = {
  ...CORE_PRIMITIVE_SPECS,
  ...FORM_PRIMITIVE_SPECS,
  ...LAYOUT_PRIMITIVE_SPECS,
  ...BLOCK_SPECS,
  ...CHART_SPECS,
}

export const PLAYGROUND_COUNT = Object.keys(PLAYGROUND_SPECS).length

export function hasPlayground(slug: string): boolean {
  return Boolean(PLAYGROUND_SPECS[slug])
}
