import { ArrowUpDown } from "lucide-react"
import { Fragment } from "react"

import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { breakdown, breakdownGroups, focusChannels, focusEntity, type Comparison, type ComparisonId } from "@/data/compare"
import { formatValue, getDelta } from "@/lib/delta"
import { cn } from "@/lib/utils"

import { DeltaBadge, IconTile, SeriesMarker } from "./primitives"

const columns = breakdownGroups.flatMap((g) => g.columns)
const groupStart = new Set(breakdownGroups.slice(1).map((g) => g.columns[0].key))

/** Breakdown by Channel table with "Show change against" switcher. */
export function BreakdownCard({
  active,
  changeAgainst,
  onChangeAgainst,
}: {
  active: Comparison[]
  changeAgainst: ComparisonId
  onChangeAgainst: (id: ComparisonId) => void
}) {
  const liveSummary = active.map((c) => `${c.name.replace(" avg", "")} ${c.live.replace(" live", "")}`).join(", ")

  return (
    <Card className="gap-0 overflow-hidden py-0">
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-5">
        <div className="flex items-center gap-2.5">
          <IconTile icon="layers" size="sm" />
          <h2 className="text-[15px] font-semibold">Breakdown by Channel</h2>
        </div>
        {active.length > 0 && (
          <div className="flex items-center gap-3">
            <span className="text-muted-foreground text-xs">Show change against</span>
            <Tabs value={changeAgainst} onValueChange={(v) => onChangeAgainst(v as ComparisonId)}>
              <TabsList>
                {active.map((c) => (
                  <TabsTrigger key={c.id} value={c.id} className="px-3 text-xs">
                    {c.name}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </div>
        )}
      </div>

      <Table className="min-w-[1100px] table-fixed">
        <colgroup>
          <col className="w-[240px]" />
          {columns.map((c) => (
            <col key={c.key} />
          ))}
          <col className="w-5" />
        </colgroup>
        <TableHeader>
          <TableRow className="border-0 hover:bg-transparent">
            <TableHead />
            {breakdownGroups.map((g) => (
              <TableHead key={g.label} colSpan={g.columns.length} className="h-auto px-2 pt-1 pb-0">
                <div className="text-muted-foreground border-b pb-2 text-center text-[11px] font-semibold tracking-wide uppercase">
                  {g.label}
                </div>
              </TableHead>
            ))}
            <TableHead />
          </TableRow>
          <TableRow className="bg-muted/60 hover:bg-muted/60">
            <TableHead className="pl-5" />
            {columns.map((c) => (
              <TableHead key={c.key} className="text-muted-foreground px-3 text-right text-[11px] font-semibold">
                <button type="button" className="hover:text-foreground inline-flex items-center gap-1">
                  {c.label}
                  <ArrowUpDown className="size-3" aria-hidden />
                </button>
              </TableHead>
            ))}
            <TableHead />
          </TableRow>
        </TableHeader>
        <TableBody>
          {/* Focus dealer */}
          <TableRow className="bg-muted/45 hover:bg-muted/45">
            <TableCell className="py-3 pl-5">
              <span className="inline-flex items-center gap-2 text-[13px] font-semibold">
                {focusEntity.name}
                <Badge className="h-[18px] rounded-sm px-1.5 text-[10px] tracking-wide">FOCUS</Badge>
              </span>
            </TableCell>
            {columns.map((c) => {
              const value = breakdown.focus[c.key]
              const delta = active.length ? getDelta(value, breakdown[changeAgainst][c.key], c.unit) : null
              return (
                <TableCell key={c.key} className={cn("px-3 py-3 text-right", groupStart.has(c.key) && "pl-5")}>
                  <div className="flex flex-col items-end gap-1">
                    <span className="text-[13px] font-semibold tabular-nums">{formatValue(value, c.unit)}</span>
                    {delta && <DeltaBadge {...delta} />}
                  </div>
                </TableCell>
              )
            })}
            <TableCell />
          </TableRow>

          {/* Focus dealer by channel */}
          {focusChannels.map((ch) => (
            <TableRow key={ch.name}>
              <TableCell className="text-muted-foreground py-2.5 pl-14 text-xs">{ch.name}</TableCell>
              {columns.map((c) => {
                const v = ch.values[c.key]
                return (
                  <TableCell key={c.key} className="px-3 py-2.5 text-right text-xs tabular-nums">
                    {v == null ? (
                      <span className="text-muted-foreground/60">–</span>
                    ) : (
                      <span className="text-muted-foreground">{formatValue(v, c.unit)}</span>
                    )}
                  </TableCell>
                )
              })}
              <TableCell />
            </TableRow>
          ))}

          {/* Comparisons */}
          {active.map((comp) => (
            <Fragment key={comp.id}>
              <TableRow>
                <TableCell className="py-3 pl-5">
                  <span className="inline-flex items-center gap-2 text-[13px] font-semibold">
                    <SeriesMarker n={comp.series} />
                    {comp.name}
                  </span>
                </TableCell>
                {columns.map((c) => (
                  <TableCell key={c.key} className="px-3 py-3 text-right text-[13px] tabular-nums">
                    {formatValue(breakdown[comp.id][c.key], c.unit)}
                  </TableCell>
                ))}
                <TableCell />
              </TableRow>
            </Fragment>
          ))}
        </TableBody>
      </Table>

      <p className="text-muted-foreground border-t px-5 py-3 text-xs">
        Averages are per store and only include live dealers{liveSummary ? `: ${liveSummary}` : ""}. Changes on the focus row follow
        "Show change against".
      </p>
    </Card>
  )
}
