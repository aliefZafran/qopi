"use client"

import { useEffect, useState } from "react"
import type { MenuItem } from "@/lib/types"
import MenuItemEditor from "./menu-item-editor"

export default function MenuManager() {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([])
  const [loading, setLoading] = useState(true)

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

  const handleUpdate = async (id: string, updates: Partial<MenuItem>) => {
    try {
      const res = await fetch(`/api/menu/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updates),
      })

      const updated = await res.json()
      setMenuItems((prev) => prev.map((item) => (item.id === id ? updated : item)))
    } catch (error) {
      console.error("Failed to update menu item:", error)
    }
  }

  if (loading) {
    return <div className="text-center py-12 text-muted-foreground">Loading menu...</div>
  }

  return (
    <div className="max-w-2xl">
      <h2 className="text-xl font-bold mb-6">Manage Menu Items</h2>
      <div className="space-y-4">
        {menuItems.map((item) => (
          <MenuItemEditor key={item.id} item={item} onUpdate={handleUpdate} />
        ))}
      </div>
    </div>
  )
}
