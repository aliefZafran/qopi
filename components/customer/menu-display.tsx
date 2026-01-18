"use client"

import { useState, useEffect } from "react"
import type { MenuItem } from "@/lib/types"
import MenuItemCard from "./menu-item-card"
import OrderCart from "./order-cart"

export default function MenuDisplay() {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedItems, setSelectedItems] = useState<{ id: string; quantity: number; name: string; price: number }[]>(
    [],
  )
  const [showCart, setShowCart] = useState(false)

  useEffect(() => {
    const fetchMenu = async () => {
      try {
        const res = await fetch("/api/menu")
        const data = await res.json()
        setMenuItems(data)
      } catch (error) {
        console.error("Failed to fetch menu:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchMenu()
  }, [])

  const addToCart = (item: MenuItem) => {
    setSelectedItems((prev) => {
      const existing = prev.find((i) => i.id === item.id)
      if (existing) {
        return prev.map((i) => (i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i))
      }
      return [
        ...prev,
        {
          id: item.id,
          quantity: 1,
          name: item.name,
          price: item.price,
        },
      ]
    })
  }

  const removeFromCart = (itemId: string) => {
    setSelectedItems((prev) => prev.filter((i) => i.id !== itemId))
  }

  const updateQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(itemId)
    } else {
      setSelectedItems((prev) => prev.map((i) => (i.id === itemId ? { ...i, quantity } : i)))
    }
  }

  if (loading) {
    return <div className="text-center py-12">Loading menu...</div>
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-3">
        {menuItems.map((item) => (
          <MenuItemCard key={item.id} item={item} onAdd={() => addToCart(item)} disabled={!item.available} />
        ))}
      </div>

      {selectedItems.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-border p-4">
          <div className="max-w-2xl mx-auto flex gap-3">
            <button
              onClick={() => setShowCart(!showCart)}
              className="flex-1 bg-secondary text-secondary-foreground py-3 rounded-lg font-medium text-lg"
            >
              View Cart ({selectedItems.length})
            </button>
            {showCart && (
              <OrderCart items={selectedItems} onRemove={removeFromCart} onUpdateQuantity={updateQuantity} />
            )}
          </div>
        </div>
      )}

      {showCart && selectedItems.length > 0 && (
        <OrderCart items={selectedItems} onRemove={removeFromCart} onUpdateQuantity={updateQuantity} />
      )}
    </div>
  )
}
