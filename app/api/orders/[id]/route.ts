import { createClient } from "@/lib/supabase/server"

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = await createClient()
  
  const { data, error } = await supabase
    .from("orders")
    .select(`
      *,
      order_items (*)
    `)
    .eq("id", id)
    .single()
  
  if (error || !data) {
    return Response.json({ error: "Not found" }, { status: 404 })
  }
  
  // Transform to expected format
  const order = {
    ...data,
    items: data.order_items.map((item: { menu_item_name: string; quantity: number; price: number }) => ({
      name: item.menu_item_name,
      quantity: item.quantity,
      price: item.price,
    })),
  }
  
  return Response.json(order)
}

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = await createClient()
  const body = await req.json()
  
  const { data, error } = await supabase
    .from("orders")
    .update({
      status: body.status,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id)
    .select(`
      *,
      order_items (*)
    `)
    .single()
  
  if (error) {
    console.log("[v0] Order update error:", error)
    return Response.json({ error: error.message }, { status: 500 })
  }
  
  if (!data) {
    return Response.json({ error: "Not found" }, { status: 404 })
  }
  
  // Transform to expected format
  const order = {
    ...data,
    items: data.order_items.map((item: { menu_item_name: string; quantity: number; price: number }) => ({
      name: item.menu_item_name,
      quantity: item.quantity,
      price: item.price,
    })),
  }
  
  return Response.json(order)
}
