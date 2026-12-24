import { NextResponse, type NextRequest } from "next/server";
import { supabaseServer } from "@/lib/supabase/server";
import { publicOrigin, safePath } from "@/lib/url";

export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams;
  const origin = publicOrigin(req);
  const next = safePath(q.get("next"));
  const code = q.get("code"), tokenHash = q.get("token_hash"), type = q.get("type");
  const sb = await supabaseServer();
  let ok = false;
  if (code) ok = !(await sb.auth.exchangeCodeForSession(code)).error;
  else if (tokenHash && (type === "signup" || type === "recovery" || type === "email"))
    ok = !(await sb.auth.verifyOtp({ token_hash: tokenHash, type })).error;
  // A link opened in another browser confirms the email but cannot start a session there.
  return NextResponse.redirect(`${origin}${ok ? next : "/login?notice=link"}`);
}
