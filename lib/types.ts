export interface MenuItem {
  id: string
  name: string
  description: string
  price: number
  available: boolean
  created_at?: string
}

export interface OrderItem {
  id: string
  name: string
  quantity: number
  price: number
}

export interface Order {
  id: string
  order_number: string
  customer_name: string
  status: "pending" | "preparing" | "ready"
  items: OrderItem[]
  created_at: string
}
