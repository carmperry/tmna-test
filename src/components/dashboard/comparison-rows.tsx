import type { Comparison } from "@/data/compare"
import { formatValue, getDelta, type Unit } from "@/lib/delta"

import { DeltaBadge, SeriesMarker } from "./primitives"

/** The "1 Chicago avg · 12.3% · ▲ 16.3 pts" rows under each headline metric. */
export function ComparisonRows({
  focusValue,
  items,
  unit,
  withAbsolute,
}: {
  focusValue: number
  items: { comparison: Comparison; value: number }[]
  unit: Unit
  withAbsolute?: boolean
}) {
  return (
    <ul className="flex flex-col gap-2 border-t pt-2.5">
      {items.map(({ comparison, value }) => {
        const delta = getDelta(focusValue, value, unit, { withAbsolute })
        return (
          <li key={comparison.id} className="flex min-h-5 items-center gap-2">
            <SeriesMarker n={comparison.series} />
            <span className="text-muted-foreground flex-1 truncate text-xs">{comparison.name}</span>
            <span className="text-[13px] font-semibold tabular-nums">{formatValue(value, unit)}</span>
            <DeltaBadge {...delta} />
          </li>
        )
      })}
    </ul>
  )
}

/** Count how many comparisons the focus is ahead of. */
export function countAhead(focusValue: number, values: number[]) {
  return values.filter((v) => focusValue - v >= 0.05).length
}
