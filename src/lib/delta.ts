export type Unit = "rate" | "count" | "currency"
export type Direction = "up" | "down" | "flat"

/** Display a metric value in its unit. */
export function formatValue(value: number, unit: Unit) {
  if (unit === "rate") return `${value.toFixed(1)}%`
  if (unit === "currency") return `$${value.toLocaleString("en-US")}`
  return value.toLocaleString("en-US")
}

/**
 * How the focus is doing against a comparison.
 * Rates change in percentage points; counts and money change in percent.
 * `withAbsolute` adds the raw difference for counts, e.g. "25 (−35%)".
 */
export function getDelta(
  focus: number,
  comparison: number,
  unit: Unit,
  { withAbsolute = false }: { withAbsolute?: boolean } = {}
): { direction: Direction; label: string } {
  const diff = focus - comparison
  const direction: Direction =
    Math.abs(diff) < 0.05 ? "flat" : diff > 0 ? "up" : "down"

  if (unit === "rate") {
    return { direction, label: `${Math.abs(diff).toFixed(1)} pts` }
  }

  const pct = comparison === 0 ? 0 : Math.round((diff / comparison) * 100)
  const pctLabel = `${Math.abs(pct)}%`
  if (withAbsolute) {
    const sign = pct < 0 ? "−" : "+"
    return {
      direction,
      label: `${Math.abs(Math.round(diff))} (${sign}${Math.abs(pct)}%)`,
    }
  }
  return { direction, label: pctLabel }
}
