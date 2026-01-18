"use client"

import { useEffect, useState } from "react"
import type { Order } from "@/lib/types"
import OrderCard from "./order-card"

export default function OrderDashboard() {
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await fetch("/api/orders")
        const data = await res.json()
        setOrders(data)
      } catch (error) {
        console.error("Failed to fetch orders:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchOrders()

    const interval = setInterval(fetchOrders, 1000)
    return () => clearInterval(interval)
  }, [])

  const handleStatusUpdate = async (orderId: string, newStatus: "pending" | "preparing" | "ready") => {
    try {
      const res = await fetch(`/api/orders/${orderId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      })

      const updated = await res.json()
      setOrders((prev) => prev.map((o) => (o.id === orderId ? updated : o)))
    } catch (error) {
      console.error("Failed to update order:", error)
    }
  }

  if (loading) {
    return <div className="text-center py-12 text-muted-foreground">Loading orders...</div>
  }

  const pendingOrders = orders.filter((o) => o.status === "pending")
  const preparingOrders = orders.filter((o) => o.status === "preparing")
  const readyOrders = orders.filter((o) => o.status === "ready")

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Pending Column */}
      <div>
        <div className="mb-4">
          <h2 className="text-lg font-bold">Incoming</h2>
          <p className="text-sm text-muted-foreground">{pendingOrders.length} orders</p>
        </div>
        <div className="space-y-3">
          {pendingOrders.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">No pending orders</div>
          ) : (
            pendingOrders.map((order) => (
              <OrderCard key={order.id} order={order} onStatusChange={handleStatusUpdate} nextStatus="preparing" />
            ))
          )}
        </div>
      </div>

      {/* Preparing Column */}
      <div>
        <div className="mb-4">
          <h2 className="text-lg font-bold">Preparing</h2>
          <p className="text-sm text-muted-foreground">{preparingOrders.length} orders</p>
        </div>
        <div className="space-y-3">
          {preparingOrders.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">No orders in progress</div>
          ) : (
            preparingOrders.map((order) => (
              <OrderCard key={order.id} order={order} onStatusChange={handleStatusUpdate} nextStatus="ready" />
            ))
          )}
        </div>
      </div>

      {/* Ready Column */}
      <div>
        <div className="mb-4">
          <h2 className="text-lg font-bold">Ready</h2>
          <p className="text-sm text-muted-foreground">{readyOrders.length} orders</p>
        </div>
        <div className="space-y-3">
          {readyOrders.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">No orders ready</div>
          ) : (
            readyOrders.map((order) => (
              <OrderCard key={order.id} order={order} onStatusChange={handleStatusUpdate} nextStatus="pending" />
            ))
          )}
        </div>
      </div>
    </div>
  )
}
