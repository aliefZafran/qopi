"use client"

import { useState } from "react"
import OrderDashboard from "./order-dashboard"
import MenuManager from "./menu-manager"
import QRCodeDisplay from "./qr-code-display"

export default function BaristaLayout() {
  const [activeTab, setActiveTab] = useState<"orders" | "menu" | "qr">("orders")

  return (
    <div className="w-full">
      <div className="border-b border-border bg-white">
        <div className="flex gap-0">
          <button
            onClick={() => setActiveTab("orders")}
            className={`flex-1 py-4 px-6 font-medium border-b-2 transition-colors ${
              activeTab === "orders"
                ? "border-primary text-primary bg-secondary/30"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
          >
            Orders
          </button>
          <button
            onClick={() => setActiveTab("menu")}
            className={`flex-1 py-4 px-6 font-medium border-b-2 transition-colors ${
              activeTab === "menu"
                ? "border-primary text-primary bg-secondary/30"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
          >
            Menu
          </button>
          <button
            onClick={() => setActiveTab("qr")}
            className={`flex-1 py-4 px-6 font-medium border-b-2 transition-colors ${
              activeTab === "qr"
                ? "border-primary text-primary bg-secondary/30"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
          >
            QR Code
          </button>
        </div>
      </div>

      <div className="p-6">
        {activeTab === "orders" && <OrderDashboard />}
        {activeTab === "menu" && <MenuManager />}
        {activeTab === "qr" && <QRCodeDisplay />}
      </div>
    </div>
  )
}
