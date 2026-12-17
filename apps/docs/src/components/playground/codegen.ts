import type { ControlValue } from "./types"

export function formatProp(
  name: string,
  value: ControlValue,
  defaultVal?: ControlValue
): string | null {
  if (defaultVal !== undefined && value === defaultVal) return null
  if (typeof value === "boolean") return value ? name : `${name}={false}`
  if (typeof value === "number") return `${name}={${value}}`
  return `${name}="${String(value).replace(/"/g, '\\"')}"`
}

export function joinProps(props: Array<string | null>): string {
  const active = props.filter(Boolean) as string[]
  return active.length > 0 ? " " + active.join(" ") : ""
}
