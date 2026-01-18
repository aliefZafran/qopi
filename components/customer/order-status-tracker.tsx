"use client"

import { useEffect, useState } from "react"
import type { Order } from "@/lib/types"

interface OrderStatusTrackerProps {
  orderId: string
}

export default function OrderStatusTracker({ orderId }: OrderStatusTrackerProps) {
  const [order, setOrder] = useState<Order | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const res = await fetch(`/api/orders/${orderId}`)
        const data = await res.json()
        setOrder(data)
      } catch (error) {
        console.error("Failed to fetch order:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchOrder()

    const interval = setInterval(fetchOrder, 1000)
    return () => clearInterval(interval)
  }, [orderId])

  if (loading) return <div className="mt-4 text-center text-sm text-muted-foreground">Loading...</div>
  if (!order) return <div className="mt-4 text-center text-sm text-destructive">Order not found</div>

  const statusSteps = ["pending", "preparing", "ready"]
  const currentStep = statusSteps.indexOf(order.status)

  return (
    <div className="mt-6 p-4 bg-secondary rounded-lg">
      <p className="text-sm font-medium text-muted-foreground mb-4">Status</p>
      <div className="space-y-3">
        {statusSteps.map((step, idx) => (
          <div key={step} className="flex items-center gap-3">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold text-sm ${
                idx <= currentStep ? "bg-primary text-primary-foreground" : "bg-border text-muted-foreground"
              }`}
            >
              {idx < currentStep ? "✓" : idx + 1}
            </div>
            <span className={idx <= currentStep ? "font-medium" : "text-muted-foreground"}>
              {step === "pending" && "In Queue"}
              {step === "preparing" && "Being Prepared"}
              {step === "ready" && "Ready for Pickup"}
            </span>
          </div>
        ))}
      </div>
      {order.status === "ready" && (
        <p className="mt-4 text-center font-bold text-primary text-lg">Your coffee is ready!</p>
      )}
    </div>
  )
}
