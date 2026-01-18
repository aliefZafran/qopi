"use client"

import { useState } from "react"
import OrderStatusTracker from "./order-status-tracker"

interface OrderConfirmationProps {
  orderNumber: string
  orderId: string
}

export default function OrderConfirmation({ orderNumber, orderId }: OrderConfirmationProps) {
  const [showTracker, setShowTracker] = useState(false)

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-card rounded-lg w-full max-w-sm p-8 text-center">
        <div className="mb-6">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold mb-2">Order Confirmed</h2>
          <p className="text-muted-foreground">Your coffee is being prepared</p>
        </div>

        <div className="bg-secondary rounded-lg p-4 mb-6">
          <p className="text-4xl font-bold text-primary">{orderNumber}</p>
          <p className="text-sm text-muted-foreground mt-2">Order Number</p>
        </div>

        <button
          onClick={() => setShowTracker(!showTracker)}
          className="w-full bg-primary text-primary-foreground py-3 rounded-lg font-medium mb-3 hover:opacity-90"
        >
          Track Order
        </button>

        <button
          onClick={() => window.location.reload()}
          className="w-full border border-border text-foreground py-3 rounded-lg font-medium hover:bg-secondary"
        >
          Place Another Order
        </button>

        {showTracker && <OrderStatusTracker orderId={orderId} />}
      </div>
    </div>
  )
}
