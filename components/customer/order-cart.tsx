"use client"

import type React from "react"

import { useState } from "react"
import OrderConfirmation from "./order-confirmation"

interface OrderItem {
  id: string
  quantity: number
  name: string
  price: number
}

interface OrderCartProps {
  items: OrderItem[]
  onRemove: (id: string) => void
  onUpdateQuantity: (id: string, quantity: number) => void
}

export default function OrderCart({ items, onRemove, onUpdateQuantity }: OrderCartProps) {
  const [customerName, setCustomerName] = useState("")
  const [submitting, setSubmitting] = useState(false)
  const [confirmation, setConfirmation] = useState<{ orderNumber: string; orderId: string } | null>(null)

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((item) => ({
            id: item.id,
            quantity: item.quantity,
            name: item.name,
            price: item.price,
          })),
          customerName: customerName || "Guest",
        }),
      })

      const order = await res.json()
      setConfirmation({ orderNumber: String(order.order_number), orderId: order.id })
    } catch (error) {
      console.error("Failed to create order:", error)
      alert("Failed to place order. Please try again.")
    } finally {
      setSubmitting(false)
    }
  }

  if (confirmation) {
    return <OrderConfirmation orderNumber={confirmation.orderNumber} orderId={confirmation.orderId} />
  }

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center justify-center p-4">
      <div className="bg-card rounded-t-2xl sm:rounded-lg w-full sm:max-w-md p-6 max-h-[90vh] overflow-y-auto">
        <h2 className="text-xl font-bold mb-4">Your Order</h2>

        <div className="space-y-3 mb-6 max-h-48 overflow-y-auto">
          {items.map((item) => (
            <div key={item.id} className="flex justify-between items-center pb-3 border-b border-border">
              <div className="flex-1">
                <p className="font-medium">{item.name}</p>
                <p className="text-sm text-muted-foreground">${item.price.toFixed(2)} each</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                  className="w-8 h-8 rounded border border-border hover:bg-secondary text-sm"
                >
                  -
                </button>
                <span className="w-8 text-center font-medium">{item.quantity}</span>
                <button
                  onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                  className="w-8 h-8 rounded border border-border hover:bg-secondary text-sm"
                >
                  +
                </button>
              </div>
              <button
                onClick={() => onRemove(item.id)}
                className="ml-3 text-destructive text-sm font-medium hover:opacity-75"
              >
                Remove
              </button>
            </div>
          ))}
        </div>

        <div className="border-t-2 border-border pt-4 mb-6">
          <div className="flex justify-between items-center mb-4">
            <span className="font-semibold">Total:</span>
            <span className="text-2xl font-bold text-primary">${total.toFixed(2)}</span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Name (optional)</label>
            <input
              type="text"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="Your name"
              className="w-full px-4 py-3 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-primary text-primary-foreground py-4 rounded-lg font-bold text-lg hover:opacity-90 disabled:opacity-50"
          >
            {submitting ? "Placing Order..." : "Place Order"}
          </button>
        </form>
      </div>
    </div>
  )
}
