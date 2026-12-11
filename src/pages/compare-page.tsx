import { Info } from "lucide-react"
import { useMemo, useState } from "react"

import { AppBar } from "@/components/dashboard/app-bar"
import { BreakdownCard } from "@/components/dashboard/breakdown-card"
import { ComparisonSetup, type CompareMode } from "@/components/dashboard/comparison-setup"
import { KpiCards, RoConversionCard } from "@/components/dashboard/metric-cards"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { comparisons, type ComparisonId } from "@/data/compare"

export function ComparePage() {
  const [tab, setTab] = useState("compare")
  const [mode, setMode] = useState<CompareMode>("entities")
  const [activeIds, setActiveIds] = useState<ComparisonId[]>(comparisons.map((c) => c.id))
  const [changeAgainst, setChangeAgainst] = useState<ComparisonId>("chicago")
  const [showNotice, setShowNotice] = useState(true)

  const active = useMemo(() => comparisons.filter((c) => activeIds.includes(c.id)), [activeIds])
  const changeAgainstId = active.some((c) => c.id === changeAgainst) ? changeAgainst : active[0]?.id ?? "chicago"

  const remove = (id: ComparisonId) => setActiveIds((ids) => ids.filter((x) => x !== id))
  const addBack = () => {
    const next = comparisons.find((c) => !activeIds.includes(c.id))
    if (next) setActiveIds((ids) => comparisons.filter((c) => ids.includes(c.id) || c.id === next.id).map((c) => c.id))
  }

  return (
    <div className="bg-muted/50 min-h-svh">
      <AppBar />

      <Tabs value={tab} onValueChange={setTab} className="gap-0">
        <div className="bg-background border-b px-8 pt-6">
          <h1 className="text-[22px] leading-tight font-semibold">Internal Dashboard</h1>
          <p className="text-muted-foreground mt-1 text-[13px]">BDC Console performance across regions, districts and dealers</p>
          <TabsList variant="line" className="mt-5">
            <TabsTrigger value="compare" className="data-[state=active]:after:!bg-brand">Compare</TabsTrigger>
            <TabsTrigger value="leaderboard" className="data-[state=active]:after:!bg-brand">Leaderboard</TabsTrigger>
            <TabsTrigger value="usage" className="data-[state=active]:after:!bg-brand">Usage</TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="compare">
          <main className="flex flex-col gap-6 px-8 py-8">
            {showNotice && (
              <Alert variant="notice" className="items-center has-[>svg]:grid-cols-[calc(var(--spacing)*4)_1fr_auto]">
                <Info />
                <AlertTitle>Averages Only Include Dealers Live on BDC Console</AlertTitle>
                <AlertDescription className="text-xs">
                  The Chicago average is based on 5 of 114 in-market stores, not the whole region. It will get closer to the true average as
                  more dealers go live.
                </AlertDescription>
                <Button variant="outline" className="col-start-3 row-span-2 row-start-1 self-center" onClick={() => setShowNotice(false)}>
                  Got it
                </Button>
              </Alert>
            )}

            <ComparisonSetup mode={mode} onModeChange={setMode} active={active} onRemove={remove} onAdd={addBack} />
            <RoConversionCard active={active} />
            <KpiCards active={active} />
            <BreakdownCard active={active} changeAgainst={changeAgainstId} onChangeAgainst={setChangeAgainst} />
          </main>
        </TabsContent>

        {["leaderboard", "usage"].map((t) => (
          <TabsContent key={t} value={t}>
            <main className="text-muted-foreground px-8 py-16 text-center text-sm">
              The {t === "leaderboard" ? "Leaderboard" : "Usage"} tab isn't in this prototype yet.
            </main>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  )
}
