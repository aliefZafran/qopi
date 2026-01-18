"use client"

import type { Order } from "@/lib/types"

interface OrderCardProps {
  order: Order
  onStatusChange: (orderId: string, status: "pending" | "preparing" | "ready") => void
  nextStatus: "pending" | "preparing" | "ready"
}

export default function OrderCard({ order, onStatusChange, nextStatus }: OrderCardProps) {
  const statusColor = {
    pending: "bg-yellow-50 border-yellow-200",
    preparing: "bg-blue-50 border-blue-200",
    ready: "bg-green-50 border-green-200",
  }

  const statusLabel = {
    pending: "Pending",
    preparing: "Preparing",
    ready: "Ready",
  }

  const nextLabel = {
    pending: "Mark Pending",
    preparing: "Start Preparing",
    ready: "Mark Ready",
  }

  return (
    <div className={`border-2 rounded-lg p-4 ${statusColor[order.status]}`}>
      <div className="flex justify-between items-start mb-3">
        <div>
          <p className="text-2xl font-bold text-primary">{order.order_number}</p>
          <p className="text-xs text-muted-foreground">{order.customer_name}</p>
        </div>
        <span className="text-xs font-semibold px-2 py-1 rounded bg-foreground/10 text-foreground">
          {statusLabel[order.status]}
        </span>
      </div>

      <div className="space-y-1 mb-4">
        {order.items.map((item, idx) => (
          <div key={idx} className="text-sm">
            <span className="font-medium">{item.quantity}x</span> {item.name}
          </div>
        ))}
      </div>

      <button
        onClick={() => onStatusChange(order.id, nextStatus)}
        className="w-full bg-primary text-primary-foreground py-2 rounded font-medium text-sm hover:opacity-90"
      >
        {nextLabel[nextStatus]}
      </button>
    </div>
  )
}
