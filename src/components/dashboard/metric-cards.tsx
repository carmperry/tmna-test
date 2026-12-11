import { Card } from "@/components/ui/card"
import { kpiCards, metrics, roColumns, type Comparison } from "@/data/compare"
import { formatValue } from "@/lib/delta"

import { ComparisonRows, countAhead } from "./comparison-rows"
import { IconTile, InfoTip, TrendBadge } from "./primitives"

/** RO Conversion hero: all alerts, maintenance and warning light side by side. */
export function RoConversionCard({ active }: { active: Comparison[] }) {
  return (
    <Card className="gap-5 py-5">
      <div className="flex items-start justify-between gap-4 px-5">
        <div className="flex items-center gap-3">
          <IconTile icon="wrench" />
          <div className="flex flex-col gap-1">
            <h2 className="text-base leading-none font-semibold">RO Conversion</h2>
            <p className="text-muted-foreground text-xs">Service Connect · cars that came in after an alert</p>
          </div>
        </div>
        <InfoTip label="BDC Console dealers only" className="mt-2">
          Averages only include dealers live on BDC Console, not every store in the region.
        </InfoTip>
      </div>

      <div className="grid grid-cols-1 gap-y-6 px-5 md:grid-cols-3 md:divide-x">
        {roColumns.map((col, i) => {
          const focusValue = metrics.focus[col.key]
          const items = active.map((c) => ({ comparison: c, value: metrics[c.id][col.key] }))
          return (
            <section
              key={col.key}
              className={i === 0 ? "flex flex-col gap-2 md:pr-6" : i === 1 ? "flex flex-col gap-2 md:px-6" : "flex flex-col gap-2 md:pl-6"}
            >
              <h3 className="text-muted-foreground text-[11px] font-semibold tracking-wide uppercase">{col.label}</h3>
              <div className="flex items-center gap-3">
                <span className="text-3xl font-semibold tracking-tight tabular-nums">{formatValue(focusValue, "rate")}</span>
                <TrendBadge ahead={countAhead(focusValue, items.map((x) => x.value))} total={items.length} />
              </div>
              <div className="text-muted-foreground mb-2 text-xs leading-[17px]">
                {col.detail.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
              <ComparisonRows focusValue={focusValue} items={items} unit="rate" />
            </section>
          )
        })}
      </div>
    </Card>
  )
}

/** Appointments, text booking rate and call booking rate. */
export function KpiCards({ active }: { active: Comparison[] }) {
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
      {kpiCards.map((kpi) => {
        const focusValue = metrics.focus[kpi.key]
        const items = active.map((c) => ({ comparison: c, value: metrics[c.id][kpi.key] }))
        return (
          <Card key={kpi.key} className="gap-0 py-5">
            <div className="flex items-start justify-between px-5">
              <div className="flex items-center gap-2.5">
                <IconTile icon={kpi.icon} size="sm" />
                <h2 className="text-sm font-semibold">{kpi.title}</h2>
              </div>
              <InfoTip>{kpi.info}</InfoTip>
            </div>
            <div className="mt-3 flex items-center gap-3 px-5">
              <span className="text-[26px] leading-9 font-semibold tracking-tight tabular-nums">{formatValue(focusValue, kpi.unit)}</span>
              <TrendBadge ahead={countAhead(focusValue, items.map((x) => x.value))} total={items.length} />
            </div>
            <p className="text-muted-foreground mt-1 mb-3 px-5 text-xs">{kpi.detail}</p>
            <div className="px-5">
              <ComparisonRows focusValue={focusValue} items={items} unit={kpi.unit} withAbsolute={kpi.unit === "count"} />
            </div>
          </Card>
        )
      })}
    </div>
  )
}
