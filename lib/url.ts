// Public origin of the site. Behind a hosting proxy, request.url can show localhost, so prefer
// NEXT_PUBLIC_SITE_URL, then the forwarded host headers.
export function publicOrigin(req: { url: string; headers: Headers }) {
  const env = process.env.NEXT_PUBLIC_SITE_URL;
  if (env && !/localhost|127\.0\.0\.1|your-domain/.test(env)) return env.replace(/\/$/, "");
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  if (!host) return new URL(req.url).origin;
  const proto = req.headers.get("x-forwarded-proto") ?? (/^(localhost|127\.)/.test(host) ? "http" : "https");
  return `${proto.split(",")[0]}://${host.split(",")[0]}`;
}
// Only same-site paths may be used as a post-login destination.
export const safePath = (p: string | null | undefined, fallback = "/app") => (p && /^\/(?![\/\\])/.test(p) ? p : fallback);
