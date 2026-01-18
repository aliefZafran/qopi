import { Suspense } from "react"
import BaristaHeader from "@/components/barista/header"
import BaristaLayout from "@/components/barista/layout"

export default function BaristaPage() {
  return (
    <div className="min-h-screen bg-background">
      <BaristaHeader />
      <main className="flex">
        <Suspense fallback={<div className="p-8">Loading dashboard...</div>}>
          <BaristaLayout />
        </Suspense>
      </main>
    </div>
  )
}
