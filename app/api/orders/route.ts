import { createClient } from "@/lib/supabase/server"

export async function POST(req: Request) {
  const supabase = await createClient()
  const body = await req.json()
  
  // Get the next order number
  const { data: lastOrders } = await supabase
    .from("orders")
    .select("order_number")
    .order("order_number", { ascending: false })
    .limit(1)
  
  const lastOrderNumber = lastOrders && lastOrders.length > 0 ? lastOrders[0].order_number : 1000
  const nextOrderNumber = lastOrderNumber + 1
  
  // Create the order
  const { data: order, error: orderError } = await supabase
    .from("orders")
    .insert({
      order_number: nextOrderNumber,
      customer_name: body.customerName || "Guest",
      status: "pending",
    })
    .select()
    .single()
  
  if (orderError) {
    console.log("[v0] Order create error:", orderError)
    return Response.json({ error: orderError.message }, { status: 500 })
  }
  
  // Create order items
  const orderItems = body.items.map((item: { id: string; name: string; quantity: number; price: number }) => ({
    order_id: order.id,
    menu_item_id: item.id,
    menu_item_name: item.name,
    quantity: item.quantity,
    price: item.price,
  }))
  
  const { error: itemsError } = await supabase
    .from("order_items")
    .insert(orderItems)
  
  if (itemsError) {
    console.log("[v0] Order items create error:", itemsError)
    return Response.json({ error: itemsError.message }, { status: 500 })
  }
  
  // Fetch the complete order with items
  const { data: completeOrder } = await supabase
    .from("orders")
    .select(`
      *,
      order_items (*)
    `)
    .eq("id", order.id)
    .single()
  
  return Response.json(completeOrder, { status: 201 })
}

export async function GET() {
  const supabase = await createClient()
  
  const { data, error } = await supabase
    .from("orders")
    .select(`
      *,
      order_items (*)
    `)
    .order("created_at", { ascending: false })
  
  if (error) {
    console.log("[v0] Orders fetch error:", error)
    return Response.json({ error: error.message }, { status: 500 })
  }
  
  // Transform data to match expected format
  const orders = data.map(order => ({
    ...order,
    items: order.order_items.map((item: { menu_item_name: string; quantity: number; price: number }) => ({
      name: item.menu_item_name,
      quantity: item.quantity,
      price: item.price,
    })),
  }))
  
  return Response.json(orders)
}
