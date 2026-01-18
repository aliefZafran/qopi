import { createClient } from "@/lib/supabase/server"

export async function GET() {
  const supabase = await createClient()
  
  const { data, error } = await supabase
    .from("menu_items")
    .select("*")
    .order("created_at", { ascending: true })
  
  if (error) {
    console.log("[v0] Menu fetch error:", error)
    return Response.json({ error: error.message }, { status: 500 })
  }
  
  return Response.json(data)
}

export async function POST(req: Request) {
  const supabase = await createClient()
  const body = await req.json()
  
  const { data, error } = await supabase
    .from("menu_items")
    .insert({
      name: body.name,
      description: body.description || "",
      price: body.price || 0,
      available: body.available ?? true,
    })
    .select()
    .single()
  
  if (error) {
    console.log("[v0] Menu insert error:", error)
    return Response.json({ error: error.message }, { status: 500 })
  }
  
  return Response.json(data, { status: 201 })
}
