"use client"

import type { MenuItem } from "@/lib/types"

interface MenuItemCardProps {
  item: MenuItem
  onAdd: () => void
  disabled: boolean
}

export default function MenuItemCard({ item, onAdd, disabled }: MenuItemCardProps) {
  return (
    <div
      className={`border border-border rounded-lg p-4 flex justify-between items-start gap-4 ${
        disabled ? "opacity-50 bg-muted" : "bg-card"
      }`}
    >
      <div className="flex-1 min-w-0">
        <h3 className="font-semibold text-base text-card-foreground">{item.name}</h3>
        <p className="text-sm text-muted-foreground line-clamp-1">{item.description}</p>
        <p className="text-lg font-bold text-primary mt-2">${item.price.toFixed(2)}</p>
      </div>
      <button
        onClick={onAdd}
        disabled={disabled}
        className="bg-primary text-primary-foreground py-2 px-4 rounded-lg font-medium whitespace-nowrap hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Order
      </button>
    </div>
  )
}
