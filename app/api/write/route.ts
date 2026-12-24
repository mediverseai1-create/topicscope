import { NextResponse } from "next/server";
import { z } from "zod";
import { gemini } from "@/lib/gemini";
import { requireUserWithCredits } from "@/lib/credits";

const Body = z.object({ query: z.string().trim().min(3).max(300), tone: z.string().max(100).optional(), direction: z.string().max(500).optional() });
export async function POST(req: Request) {
  const parsed = Body.safeParse(await req.json().catch(() => ({})));
  if (!parsed.success) return NextResponse.json({ error: "Enter a target query." }, { status: 400 });
  const ctx = await requireUserWithCredits(5);
  if ("error" in ctx) return NextResponse.json({ error: ctx.error }, { status: ctx.status });
  try {
    const brand = ctx.profile.brand_name || "our product";
    const brief = JSON.parse(await gemini(`Create a content brief as JSON {"title":string,"audience":string,"angle":string,"headings":string[],"entities":string[],"questions":string[]} for a page targeting: "${parsed.data.query}". Brand: ${brand}. Tone: ${parsed.data.tone || "clear and direct"}. Direction from the writer: ${parsed.data.direction || "none"}. Keep entities to short phrases.`, true));
    const body = await gemini(`Write a first draft in Markdown (about 900 words) following this brief. Use a ${parsed.data.tone || "clear and direct"} tone. Be specific, avoid invented statistics, and mark any claim needing verification with [verify].\n${JSON.stringify(brief)}`);
    const { data, error } = await ctx.admin.from("drafts").insert({ user_id: ctx.user.id, target_query: parsed.data.query, brief, body }).select().single();
    if (error) throw error;
    await ctx.charge();
    return NextResponse.json({ draft: data });
  } catch (e: any) { return NextResponse.json({ error: e.message ?? "Draft failed" }, { status: 502 }); }
}
