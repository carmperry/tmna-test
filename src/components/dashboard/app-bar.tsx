import { ChevronDown, Store } from "lucide-react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"

/** BDC Console host bar (placeholder logo mark, region and user). */
export function AppBar() {
  return (
    <header className="bg-nav text-nav-foreground flex h-14 items-center justify-between px-8">
      <div className="flex items-center gap-3">
        <span className="bg-brand text-nav-foreground flex size-7 items-center justify-center rounded-md text-sm font-semibold">
          B
        </span>
        <span className="text-sm font-semibold">BDC Console</span>
        <span className="bg-nav-accent h-4 w-px" aria-hidden />
        <span className="text-nav-muted-foreground text-[13px]">Internal dashboard</span>
      </div>
      <div className="flex items-center gap-3">
        <button
          type="button"
          className="border-nav-accent hover:bg-nav-accent flex h-8 items-center gap-2 rounded-md border px-2.5 text-[13px] font-medium transition-colors"
        >
          <Store className="text-nav-muted-foreground size-[15px]" aria-hidden />
          Central Region
          <ChevronDown className="text-nav-muted-foreground size-3.5" aria-hidden />
        </button>
        <Avatar>
          <AvatarFallback className="bg-nav-accent text-nav-foreground text-xs font-medium">MR</AvatarFallback>
        </Avatar>
      </div>
    </header>
  )
}
