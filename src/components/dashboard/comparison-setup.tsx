import { Plus, X } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { comparisons as allComparisons, focusEntity, type Comparison, type ComparisonId } from "@/data/compare"

import { SeriesMarker } from "./primitives"

export type CompareMode = "entities" | "period"

/** "Show [focus] compared with [mode] during [date]" plus comparison chips. */
export function ComparisonSetup({
  mode,
  onModeChange,
  active,
  onRemove,
  onAdd,
}: {
  mode: CompareMode
  onModeChange: (mode: CompareMode) => void
  active: Comparison[]
  onRemove: (id: ComparisonId) => void
  onAdd: () => void
}) {
  const canAdd = active.length < allComparisons.length

  return (
    <Card className="gap-4 py-5">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-3 px-5">
        <span className="text-muted-foreground text-[13px]">Show</span>
        <Select defaultValue="st-charles">
          <SelectTrigger className="bg-background h-9 gap-2 pl-1.5" aria-label="Focus">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectLabel>Focus</SelectLabel>
              <SelectItem value="st-charles">
                <Badge className="h-[18px] rounded-sm px-1.5 text-[10px] tracking-wide">FOCUS</Badge>
                <span className="font-semibold">{focusEntity.name}</span>
                <span className="text-muted-foreground text-xs">{focusEntity.detail}</span>
              </SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>

        <span className="text-muted-foreground text-[13px]">compared with</span>
        <Tabs value={mode} onValueChange={(v) => onModeChange(v as CompareMode)}>
          <TabsList>
            <TabsTrigger value="entities" className="px-3 text-xs">Other entities</TabsTrigger>
            <TabsTrigger value="period" className="px-3 text-xs">Another period</TabsTrigger>
          </TabsList>
        </Tabs>

        <div className="ml-auto flex items-center gap-3">
          <span className="text-muted-foreground text-[13px]">during</span>
          <Select defaultValue="dec-1-7">
            <SelectTrigger className="bg-background font-medium" aria-label="Date range">
              <SelectValue />
            </SelectTrigger>
            <SelectContent align="end">
              <SelectItem value="dec-1-7">Dec 1 – 7, 2026</SelectItem>
              <SelectItem value="nov-24-30">Nov 24 – 30, 2026</SelectItem>
              <SelectItem value="last-30">Last 30 days</SelectItem>
              <SelectItem value="qtd">Quarter to date</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 pr-5 pl-[66px]">
        {active.map((c) => (
          <Badge
            key={c.id}
            variant="outline"
            className="bg-background h-9 gap-2 rounded-md py-0 pr-1 pl-1.5 text-[13px] font-medium shadow-xs"
          >
            <SeriesMarker n={c.series} />
            {c.name}
            <span className="text-muted-foreground text-xs font-normal">
              {c.kind ? `${c.kind} · ` : ""}
              {c.live}
            </span>
            <Button variant="ghost" size="icon-xs" className="text-muted-foreground" onClick={() => onRemove(c.id)} aria-label={`Remove ${c.name}`}>
              <X />
            </Button>
          </Badge>
        ))}
        <Button variant="outline" onClick={onAdd} aria-disabled={!canAdd} title={canAdd ? undefined : "All sample comparisons are already added"}>
          <Plus />
          Add comparison
        </Button>

        <div className="ml-auto flex items-center gap-2">
          <Select defaultValue="unsaved">
            <SelectTrigger className="bg-background" aria-label="View">
              <span className="text-muted-foreground">View</span>
              <SelectValue />
            </SelectTrigger>
            <SelectContent align="end">
              <SelectItem value="unsaved">Unsaved view</SelectItem>
              <SelectItem value="district-2">District 2 weekly</SelectItem>
            </SelectContent>
          </Select>
          <Button>Save view</Button>
        </div>
      </div>

      <p className="text-muted-foreground px-5 text-xs">
        {mode === "entities"
          ? `Every change below shows how ${focusEntity.name} is doing against each comparison. ▲ means St. Charles is ahead.`
          : "Period comparison isn't in this prototype yet. Switch back to Other entities."}
      </p>
    </Card>
  )
}
