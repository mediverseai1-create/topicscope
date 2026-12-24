import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";

export async function proxy(req: NextRequest) {
  let res = NextResponse.next({ request: req });
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL, key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) {
    if (req.nextUrl.pathname.startsWith("/app")) return NextResponse.redirect(new URL("/login?error=config", req.url));
    return res;
  }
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
  const path = req.nextUrl.pathname;
  if (path.startsWith("/app") && !user) return NextResponse.redirect(new URL(`/login?next=${encodeURIComponent(path)}`, req.url));
  if ((path === "/login" || path === "/signup") && user) return NextResponse.redirect(new URL("/app", req.url));
  return res;
}
export const config = { matcher: ["/app/:path*", "/login", "/signup"] };
