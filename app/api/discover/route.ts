import { NextResponse } from "next/server";
import { z } from "zod";
import { gemini } from "@/lib/gemini";
import { requireUserWithCredits } from "@/lib/credits";

const Body = z.object({ seed: z.string().trim().min(2).max(200) });
export async function POST(req: Request) {
  const parsed = Body.safeParse(await req.json().catch(() => ({})));
  if (!parsed.success) return NextResponse.json({ error: "Enter a topic (2 to 200 characters)." }, { status: 400 });
  const ctx = await requireUserWithCredits(1);
  if ("error" in ctx) return NextResponse.json({ error: ctx.error }, { status: ctx.status });
  try {
    const raw = await gemini(`You are an SEO researcher. For the seed topic "${parsed.data.seed}", return JSON: {"queries":[{"query":string,"intent":"informational"|"commercial"|"transactional","cluster":string,"priority":1-5}]} with 25 realistic buyer questions and searches. Do not include search volumes.`, true);
    const results = JSON.parse(raw);
    if (!Array.isArray(results.queries)) throw new Error("Unexpected AI output");
    const { data, error } = await ctx.admin.from("discovery_runs").insert({ user_id: ctx.user.id, seed: parsed.data.seed, results }).select().single();
    if (error) throw error;
    await ctx.charge();
    return NextResponse.json({ run: data });
  } catch (e: any) { return NextResponse.json({ error: e.message ?? "Discovery failed" }, { status: 502 }); }
}
