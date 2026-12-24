// End-to-end check against the configured Supabase project and a running app.
// Usage: node --env-file=.env.local scripts/smoke.mjs http://localhost:3417
// Creates throwaway users and removes them (and their data) when finished.
import { createClient } from "@supabase/supabase-js";
import { createServerClient } from "@supabase/ssr";
import { randomBytes } from "node:crypto";

const BASE = process.argv[2] ?? "http://localhost:3417";
const { NEXT_PUBLIC_SUPABASE_URL: URL_, NEXT_PUBLIC_SUPABASE_ANON_KEY: ANON, SUPABASE_SERVICE_ROLE_KEY: SVC, ADMIN_ACTIVATION_SECRET: SECRET } = process.env;
const admin = createClient(URL_, SVC, { auth: { persistSession: false } });
const users = []; let failed = 0;
const check = (name, ok, extra = "") => { if (!ok) failed++; console.log(`${ok ? "PASS" : "FAIL"} ${name}${!ok && extra ? " :: " + extra : ""}`); };

async function makeUser() {
  const email = `smoke-${randomBytes(5).toString("hex")}@example.com`, password = randomBytes(18).toString("base64url");
  const { data, error } = await admin.auth.admin.createUser({ email, password, email_confirm: true, user_metadata: { full_name: "Smoke Test" } });
  if (error) throw error;
  users.push(data.user.id);
  const jar = new Map();
  const sb = createServerClient(URL_, ANON, { cookies: { getAll: () => [...jar].map(([name, value]) => ({ name, value })), setAll: (l) => l.forEach((c) => jar.set(c.name, c.value)) } });
  const s = await sb.auth.signInWithPassword({ email, password });
  if (s.error) throw s.error;
  const cookie = () => [...jar].map(([n, v]) => `${n}=${v}`).join("; ");
  return { id: data.user.id, email, sb, cookie };
}
const call = async (path, user, body, headers = {}) => {
  const r = await fetch(BASE + path, { method: body ? "POST" : "GET", redirect: "manual", headers: { "Content-Type": "application/json", ...(user ? { cookie: user.cookie() } : {}), ...headers }, body: body ? JSON.stringify(body) : undefined });
  const text = await r.text(); let json = {}; try { json = JSON.parse(text); } catch {}
  return { status: r.status, json, text, location: r.headers.get("location") };
};

const marker = `smoke ${randomBytes(4).toString("hex")}`;
try {
  for (const p of ["/", "/pricing", "/discover", "/track", "/write", "/monitor", "/about", "/resources", "/resources/write-for-ai-mentions", "/legal/privacy", "/legal/terms", "/integrations", "/support", "/walkthroughs", "/use-cases", "/use-cases/saas", "/login", "/signup", "/forgot-password"]) {
    const r = await call(p); check(`page ${p}`, r.status === 200, r.status);
  }
  const anonApp = await call("/app"); check("signed-out /app redirects to login", anonApp.status === 307 && anonApp.location?.includes("/login"), anonApp.status);
  check("signed-out API is rejected", (await call("/api/discover", null, { seed: "crm" })).status === 401);

  const a = await makeUser(), b = await makeUser();
  const prof = await a.sb.from("profiles").select("*").eq("id", a.id).single();
  check("signup trigger creates free profile", prof.data?.plan === "free", prof.error?.message);
  for (const p of ["/app", "/app/discover", "/app/track", "/app/write", "/app/monitor", "/app/billing", "/app/settings"]) {
    const r = await call(p, a); check(`signed-in ${p}`, r.status === 200, r.status);
  }
  const upd = await a.sb.from("profiles").update({ brand_name: "Asana", competitors: ["Trello", "Monday"] }).eq("id", a.id);
  check("save brand settings", !upd.error, upd.error?.message);
  await a.sb.from("profiles").update({ plan: "business", credits_used: 0 }).eq("id", a.id);
  const after = await a.sb.from("profiles").select("plan").eq("id", a.id).single();
  check("user cannot change own plan", after.data?.plan === "free");

  const d = await call("/api/discover", a, { seed: "project management software" });
  check("Discover (Gemini)", d.status === 200 && d.json.run?.results?.queries?.length > 5, d.json.error);
  const pr = await a.sb.from("tracked_prompts").insert({ user_id: a.id, prompt: "What are the best project management tools?" }).select().single();
  check("add tracked prompt", !pr.error, pr.error?.message);
  const t = await call("/api/track", a, { promptId: pr.data?.id });
  check("Track (Gemini)", t.status === 200 && typeof t.json.check?.brand_mentioned === "boolean", t.json.error);
  check("other user cannot run my prompt", (await call("/api/track", b, { promptId: pr.data?.id })).status === 404);
  const w = await call("/api/write", a, { query: "how to plan a product launch" });
  check("Write (Gemini)", w.status === 200 && w.json.draft?.body?.length > 500, w.json.error);
  const sv = await a.sb.from("drafts").update({ body: "edited" }).eq("id", w.json.draft?.id).select();
  check("edit draft", sv.data?.[0]?.body === "edited", sv.error?.message);
  const bo = await call("/api/boost", a, { draftId: w.json.draft?.id, body: "short text" });
  check("Boost coverage (Gemini)", bo.status === 200 && bo.json.draft?.body?.length > 100, bo.json.error);
  const pg = await a.sb.from("monitored_pages").insert({ user_id: a.id, url: "https://example.com/launch", target_query: "launch plan" }).select().single();
  const ev = await a.sb.from("page_events").insert({ user_id: a.id, page_id: pg.data?.id, kind: "check", position: 7, mentioned: true });
  check("Monitor add page and log check", !pg.error && !ev.error, pg.error?.message ?? ev.error?.message);

  const leak = await b.sb.from("drafts").select("*");
  check("other user sees none of my drafts", !leak.error && leak.data.length === 0, leak.error?.message);
  const used = await a.sb.from("profiles").select("credits_used").eq("id", a.id).single();
  check("credits charged (1+1+5+2)", used.data?.credits_used === 9, used.data?.credits_used);
  await admin.from("profiles").update({ credits_used: 20 }).eq("id", a.id);
  check("credit limit enforced", (await call("/api/discover", a, { seed: "crm tools" })).status === 402);

  check("activation rejects bad secret", (await call("/api/admin/activate", null, { email: a.email, plan: "essentials" }, { "x-admin-secret": "wrong" })).status === 403);
  const act = await call("/api/admin/activate", null, { email: a.email, plan: "essentials" }, { "x-admin-secret": SECRET });
  const plan = await a.sb.from("profiles").select("plan").eq("id", a.id).single();
  check("admin activation upgrades plan", act.status === 200 && plan.data?.plan === "essentials", act.json.error);
  const out = await fetch(BASE + "/auth/signout", { method: "POST", redirect: "manual", headers: { cookie: a.cookie() } });
  check("sign out redirects home and clears session", out.status === 303 && !/localhost/.test(BASE.includes("localhost") ? "" : out.headers.get("location") ?? "") && /auth-token[^;]*=;/.test(out.headers.get("set-cookie") ?? ""), `${out.status} ${out.headers.get("location")}`);
  const c = await call("/api/contact", null, { name: marker, email: "smoke@example.com", message: "automated smoke test" });
  check("contact form saves", c.status === 200, c.json.error);
} catch (e) { check("unexpected error", false, e.message); }
finally {
  await admin.from("contact_messages").delete().eq("name", marker);
  for (const id of users) {
    await admin.from("payment_events").delete().eq("user_id", id);
    const { error } = await admin.auth.admin.deleteUser(id);
    check("cleanup test user", !error, error?.message);
  }
  console.log(failed ? `\n${failed} FAILED` : "\nALL PASSED");
  process.exitCode = failed ? 1 : 0;
}
