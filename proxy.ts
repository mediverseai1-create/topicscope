import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";
import { publicOrigin } from "@/lib/url";

export async function proxy(req: NextRequest) {
  let res = NextResponse.next({ request: req });
  const path = req.nextUrl.pathname;
  const go = (to: string) => NextResponse.redirect(`${publicOrigin(req)}${to}`);
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL, key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return path.startsWith("/app") ? go("/login") : res;
  const supabase = createServerClient(url, key, {
    cookies: {
      getAll: () => req.cookies.getAll(),
      setAll: (list) => {
        list.forEach(({ name, value }) => req.cookies.set(name, value));
        res = NextResponse.next({ request: req });
        list.forEach(({ name, value, options }) => res.cookies.set(name, value, options));
      },
    },
  });
  const { data: { user } } = await supabase.auth.getUser();
  if (path.startsWith("/app") && !user) return go(`/login?next=${encodeURIComponent(path + req.nextUrl.search)}`);
  if ((path === "/login" || path === "/signup") && user) {
    const plan = req.nextUrl.searchParams.get("plan");
    return go(plan ? `/app/billing?plan=${encodeURIComponent(plan)}` : "/app");
  }
  return res;
}
export const config = { matcher: ["/app/:path*", "/login", "/signup"] };
