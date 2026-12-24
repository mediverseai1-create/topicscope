import { NextResponse } from "next/server";
import { z } from "zod";
import { gemini } from "@/lib/gemini";
import { requireUserWithCredits } from "@/lib/credits";
import { coverage } from "@/lib/grade";

const Body = z.object({ draftId: z.string().uuid(), body: z.string().min(1).max(40000) });
export async function POST(req: Request) {
  const parsed = Body.safeParse(await req.json().catch(() => ({})));
  if (!parsed.success) return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  const ctx = await requireUserWithCredits(2);
  if ("error" in ctx) return NextResponse.json({ error: ctx.error }, { status: ctx.status });
  const { data: draft } = await ctx.admin.from("drafts").select("*").eq("id", parsed.data.draftId).eq("user_id", ctx.user.id).single();
  if (!draft) return NextResponse.json({ error: "Draft not found" }, { status: 404 });
  const { missing } = coverage(parsed.data.body, draft.brief);
  if (!missing.length) return NextResponse.json({ error: "Nothing is missing from this draft." }, { status: 400 });
  try {
    const body = await gemini(`Revise this Markdown draft so it naturally covers each of these phrases verbatim: ${JSON.stringify(missing)}. Do not pad, do not invent statistics, mark claims needing verification with [verify]. Return only the Markdown.\n\n${parsed.data.body}`);
    const { data, error } = await ctx.admin.from("drafts").update({ body }).eq("id", draft.id).select().single();
    if (error) throw error;
    await ctx.charge();
    return NextResponse.json({ draft: data });
  } catch (e: any) { return NextResponse.json({ error: e.message ?? "Boost failed" }, { status: 502 }); }
}
