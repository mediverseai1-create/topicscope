import { NextResponse, type NextRequest } from "next/server";
import { supabaseServer } from "@/lib/supabase/server";
import { publicOrigin } from "@/lib/url";
export async function POST(req: NextRequest) {
  const sb = await supabaseServer(); await sb.auth.signOut();
  return NextResponse.redirect(`${publicOrigin(req)}/`, { status: 303 });
}
