"use client"

import { useState } from "react"
import type { MenuItem } from "@/lib/types"

interface MenuItemEditorProps {
  item: MenuItem
  onUpdate: (id: string, updates: Partial<MenuItem>) => void
}

export default function MenuItemEditor({ item, onUpdate }: MenuItemEditorProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [name, setName] = useState(item.name)
  const [description, setDescription] = useState(item.description)
  const [price, setPrice] = useState(item.price.toString())
  const [available, setAvailable] = useState(item.available)

  const handleSave = async () => {
    await onUpdate(item.id, {
      name,
      description,
      price: Number.parseFloat(price),
      available,
    })
    setIsEditing(false)
  }

  if (!isEditing) {
    return (
      <div className="border border-border rounded-lg p-4">
        <div className="flex justify-between items-start gap-4">
          <div className="flex-1">
            <h3 className="font-semibold">{item.name}</h3>
            <p className="text-sm text-muted-foreground">{item.description}</p>
            <div className="flex gap-4 mt-2">
              <span className="font-bold text-primary">${item.price.toFixed(2)}</span>
              <span className={`text-sm font-medium ${item.available ? "text-green-600" : "text-red-600"}`}>
                {item.available ? "Available" : "Unavailable"}
              </span>
            </div>
          </div>
          <button
            onClick={() => setIsEditing(true)}
            className="px-4 py-2 bg-secondary text-secondary-foreground rounded font-medium hover:opacity-90"
          >
            Edit
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="border border-border rounded-lg p-4 bg-secondary/20">
      <div className="space-y-4 mb-4">
        <div>
          <label className="block text-sm font-medium mb-1">Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-3 py-2 border border-input rounded"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Description</label>
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full px-3 py-2 border border-input rounded"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Price</label>
          <input
            type="number"
            step="0.01"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="w-full px-3 py-2 border border-input rounded"
          />
        </div>
        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            id={`available-${item.id}`}
            checked={available}
            onChange={(e) => setAvailable(e.target.checked)}
            className="w-4 h-4"
          />
          <label htmlFor={`available-${item.id}`} className="text-sm font-medium">
            Available
          </label>
        </div>
      </div>

      <div className="flex gap-3">
        <button
          onClick={handleSave}
          className="flex-1 bg-primary text-primary-foreground py-2 rounded font-medium hover:opacity-90"
        >
          Save
        </button>
        <button
          onClick={() => setIsEditing(false)}
          className="flex-1 bg-secondary text-secondary-foreground py-2 rounded font-medium hover:opacity-90"
        >
          Cancel
        </button>
      </div>
    </div>
  )
}
