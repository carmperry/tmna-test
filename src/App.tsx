import { TooltipProvider } from "@/components/ui/tooltip"
import { ComparePage } from "@/pages/compare-page"

export default function App() {
  return (
    <TooltipProvider>
      <ComparePage />
    </TooltipProvider>
  )
}
