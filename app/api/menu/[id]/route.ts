import { createClient } from "@/lib/supabase/server"

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = await createClient()
  const body = await req.json()
  
  const { data, error } = await supabase
    .from("menu_items")
    .update({
      ...body,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id)
    .select()
    .single()
  
  if (error) {
    console.log("[v0] Menu update error:", error)
    return Response.json({ error: error.message }, { status: 500 })
  }
  
  if (!data) {
    return Response.json({ error: "Not found" }, { status: 404 })
  }
  
  return Response.json(data)
}

export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = await createClient()
  
  const { error } = await supabase
    .from("menu_items")
    .delete()
    .eq("id", id)
  
  if (error) {
    console.log("[v0] Menu delete error:", error)
    return Response.json({ error: error.message }, { status: 500 })
  }
  
  return Response.json({ success: true })
}
