import { supabaseServer } from "./supabase/server";
import { supabaseAdmin } from "./supabase/admin";
import { planById } from "./plans";

export async function requireUserWithCredits(cost: number) {
  const sb = await supabaseServer();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) return { error: "Not signed in", status: 401 as const };
  const admin = supabaseAdmin();
  const { data: p } = await admin.from("profiles").select("*").eq("id", user.id).single();
  if (!p) return { error: "Profile missing", status: 400 as const };
  const monthStart = new Date(); monthStart.setUTCDate(1);
  const startStr = monthStart.toISOString().slice(0, 10);
  let used = p.credits_used;
  if (p.credits_period_start < startStr) { used = 0; await admin.from("profiles").update({ credits_used: 0, credits_period_start: startStr }).eq("id", user.id); }
  const limit = planById(p.plan).credits;
  if (used + cost > limit) return { error: `Not enough credits (${limit - used} left on the ${p.plan} plan). Upgrade to continue.`, status: 402 as const };
  return { user, profile: p, admin, used, async charge() { await admin.from("profiles").update({ credits_used: used + cost }).eq("id", user.id); } };
}
