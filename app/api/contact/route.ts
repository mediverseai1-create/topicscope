import { NextResponse } from "next/server";
import { z } from "zod";
import { supabaseAdmin } from "@/lib/supabase/admin";
const Body = z.object({ name: z.string().max(100).optional(), email: z.string().email(), message: z.string().min(5).max(4000) });
export async function POST(req: Request) {
  const p = Body.safeParse(await req.json().catch(() => ({})));
  if (!p.success) return NextResponse.json({ error: "Enter a valid email and a message." }, { status: 400 });
  const { error } = await supabaseAdmin().from("contact_messages").insert(p.data);
  if (error) return NextResponse.json({ error: "Could not send your message." }, { status: 500 });
  return NextResponse.json({ ok: true });
}
