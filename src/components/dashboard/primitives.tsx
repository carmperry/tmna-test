import { CalendarCheck, Info, Layers, MessageSquare, Phone, TrendingDown, TrendingUp, Wrench } from "lucide-react"
import type * as React from "react"

import { Badge } from "@/components/ui/badge"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import type { Direction } from "@/lib/delta"
import { cn } from "@/lib/utils"

/** Numbered circle that identifies a comparison (1, 2, 3). */
export function SeriesMarker({ n, className }: { n: number; className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "bg-background text-foreground inline-flex size-5 shrink-0 items-center justify-center rounded-full border text-[11px] font-semibold tabular-nums",
        className
      )}
    >
      {n}
    </span>
  )
}

/** Small change badge: green when the focus is ahead, red when behind. */
export function DeltaBadge({ direction, label, className }: { direction: Direction; label: string; className?: string }) {
  const variant = direction === "up" ? "success" : direction === "down" ? "danger" : "secondary"
  const glyph = direction === "up" ? "▲" : direction === "down" ? "▼" : "–"
  return (
    <Badge
      variant={variant}
      className={cn("h-[18px] gap-0.5 rounded-sm px-1.5 py-0 text-[11px] tabular-nums", className)}
      aria-label={`${direction === "up" ? "Ahead by" : direction === "down" ? "Behind by" : "Level"} ${label}`}
    >
      <span aria-hidden className="text-[9px]">{glyph}</span>
      {label}
    </Badge>
  )
}

/** Summary badge next to a headline number: "Ahead of all 3", "Ahead of 2 of 3". */
export function TrendBadge({ ahead, total }: { ahead: number; total: number }) {
  if (total === 0) return null
  if (ahead === total)
    return (
      <Badge variant="success" className="[&>svg]:size-3.5">
        <TrendingUp />
        {total === 1 ? "Ahead" : `Ahead of all ${total}`}
      </Badge>
    )
  if (ahead === 0)
    return (
      <Badge variant="danger" className="[&>svg]:size-3.5">
        <TrendingDown />
        {total === 1 ? "Behind" : `Behind all ${total}`}
      </Badge>
    )
  return <Badge variant="secondary">{`Ahead of ${ahead} of ${total}`}</Badge>
}

const icons = {
  wrench: Wrench,
  calendar: CalendarCheck,
  message: MessageSquare,
  phone: Phone,
  layers: Layers,
}

/** Neutral icon tile used in card titles. */
export function IconTile({ icon, size = "md" }: { icon: keyof typeof icons; size?: "sm" | "md" }) {
  const Icon = icons[icon]
  return (
    <span
      className={cn(
        "bg-muted text-foreground inline-flex shrink-0 items-center justify-center rounded-md",
        size === "md" ? "size-9 [&>svg]:size-[18px]" : "size-7 [&>svg]:size-[15px]"
      )}
    >
      <Icon aria-hidden />
    </span>
  )
}

/** Info icon with a tooltip. */
export function InfoTip({ children, label, className }: { children: React.ReactNode; label?: string; className?: string }) {
  return (
    <Tooltip>
      <TooltipTrigger
        className={cn(
          "text-muted-foreground hover:text-foreground inline-flex items-center gap-1.5 rounded-sm text-xs outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50",
          className
        )}
      >
        <Info className="size-[15px]" aria-hidden />
        {label ?? <span className="sr-only">More info</span>}
      </TooltipTrigger>
      <TooltipContent className="max-w-64">{children}</TooltipContent>
    </Tooltip>
  )
}
