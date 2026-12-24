import { NextResponse } from "next/server";
import { z } from "zod";
import { gemini } from "@/lib/gemini";
import { requireUserWithCredits } from "@/lib/credits";

const Body = z.object({ promptId: z.string().uuid() });
export async function POST(req: Request) {
  const parsed = Body.safeParse(await req.json().catch(() => ({})));
  if (!parsed.success) return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  const ctx = await requireUserWithCredits(1);
  if ("error" in ctx) return NextResponse.json({ error: ctx.error }, { status: ctx.status });
  const { data: prompt } = await ctx.admin.from("tracked_prompts").select("*").eq("id", parsed.data.promptId).eq("user_id", ctx.user.id).single();
  if (!prompt) return NextResponse.json({ error: "Prompt not found" }, { status: 404 });
  const brand: string = ctx.profile.brand_name?.trim();
  if (!brand) return NextResponse.json({ error: "Set your brand name in Settings first." }, { status: 400 });
  try {
    const answer = await gemini(prompt.prompt);
    const has = (n: string) => answer.toLowerCase().includes(n.toLowerCase());
    const comps = ((ctx.profile.competitors ?? []) as string[]).filter(c => c && has(c));
    const { data, error } = await ctx.admin.from("prompt_checks").insert({
      user_id: ctx.user.id, prompt_id: prompt.id, engine: "gemini", answer, brand_mentioned: has(brand), competitors_mentioned: comps }).select().single();
    if (error) throw error;
    await ctx.charge();
    return NextResponse.json({ check: data });
  } catch (e: any) { return NextResponse.json({ error: e.message ?? "Check failed" }, { status: 502 }); }
}
