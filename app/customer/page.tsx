import { Suspense } from "react"
import MenuDisplay from "@/components/customer/menu-display"
import CustomerHeader from "@/components/customer/header"

export default function CustomerPage() {
  return (
    <div className="min-h-screen bg-background">
      <CustomerHeader />
      <main className="max-w-2xl mx-auto p-4 pb-20">
        <Suspense fallback={<div className="text-center py-12">Loading menu...</div>}>
          <MenuDisplay />
        </Suspense>
      </main>
    </div>
  )
}
