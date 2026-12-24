import { NextResponse } from "next/server";
import { z } from "zod";
import { supabaseAdmin } from "@/lib/supabase/admin";

// Trusted manual activation: after you confirm a Stripe payment in your Stripe dashboard,
// call this with the shared secret. Redirects back from Stripe are NOT treated as payment.
const Body = z.object({ email: z.string().email(), plan: z.enum(["free","essentials","business"]) });
export async function POST(req: Request) {
  const secret = process.env.ADMIN_ACTIVATION_SECRET;
  if (!secret || req.headers.get("x-admin-secret") !== secret) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  const parsed = Body.safeParse(await req.json().catch(() => ({})));
  if (!parsed.success) return NextResponse.json({ error: "Invalid body" }, { status: 400 });
  const admin = supabaseAdmin();
  const { data: list } = await admin.auth.admin.listUsers({ perPage: 1000 });
  const user = list?.users.find(u => u.email?.toLowerCase() === parsed.data.email.toLowerCase());
  if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 });
  await admin.from("profiles").update({ plan: parsed.data.plan }).eq("id", user.id);
  await admin.from("payment_events").insert({ user_id: user.id, plan: parsed.data.plan, activated_by: "admin-secret" });
  return NextResponse.json({ ok: true });
}
