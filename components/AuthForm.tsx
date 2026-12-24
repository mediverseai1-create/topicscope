"use client";
import Link from "next/link";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { supabaseBrowser } from "@/lib/supabase/client";
import { safePath } from "@/lib/url";
import Logo from "./Logo";

const titles = { login: "Sign in", signup: "Create account", forgot: "Reset your password", reset: "Set a new password" };
const actions = { login: "Sign in", signup: "Create account", forgot: "Send reset link", reset: "Save password" };
const within = <T,>(p: Promise<T>) => Promise.race([p, new Promise<never>((_, no) => setTimeout(() => no(new Error("The request timed out. Check your connection and try again.")), 15000))]);

export default function AuthForm({ mode }: { mode: keyof typeof titles }) {
  const sp = useSearchParams();
  const plan = sp.get("plan");
  const dest = plan ? `/app/billing?plan=${encodeURIComponent(plan)}` : safePath(sp.get("next"));
  const [email, setEmail] = useState(""); const [password, setPassword] = useState(""); const [name, setName] = useState("");
  const [err, setErr] = useState("");
  const [msg, setMsg] = useState(sp.get("notice") === "link" ? "If your email is now confirmed, sign in below. Expired links can be requested again." : "");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault(); setErr(""); setMsg(""); setBusy(true);
    try {
      const sb = supabaseBrowser(); const origin = window.location.origin;
      if (mode === "login") {
        const { error } = await within(sb.auth.signInWithPassword({ email, password })); if (error) throw error;
        window.location.assign(dest); return;
      }
      if (mode === "signup") {
        const { data, error } = await within(sb.auth.signUp({ email, password, options: { data: { full_name: name }, emailRedirectTo: `${origin}/auth/callback?next=${encodeURIComponent(dest)}` } }));
        if (error) throw error;
        if (data.session) { window.location.assign(dest); return; }
        setMsg("Check your inbox and open the confirmation link to activate your account.");
      } else if (mode === "forgot") {
        const { error } = await within(sb.auth.resetPasswordForEmail(email, { redirectTo: `${origin}/auth/callback?next=/reset-password` })); if (error) throw error;
        setMsg("If an account exists for that email, a reset link has been sent.");
      } else {
        const { error } = await within(sb.auth.updateUser({ password })); if (error) throw error;
        window.location.assign("/app"); return;
      }
    } catch (e) { setErr(e instanceof Error ? e.message : "Something went wrong. Try again."); }
    setBusy(false);
  }
  const q = plan ? `?plan=${encodeURIComponent(plan)}` : "";
  return (
    <div className="mx-auto max-w-md px-5 py-20 text-center">
      <Logo className="text-4xl" />
      <h1 className="h-display mt-10 text-xl">{titles[mode]}</h1>
      <form onSubmit={submit} className="mt-8 space-y-4 text-left">
        {mode === "signup" && <input className="field" placeholder="Full name" aria-label="Full name" autoComplete="name" value={name} onChange={e => setName(e.target.value)} required />}
        {mode !== "reset" && <input className="field" type="email" placeholder="Work email" aria-label="Work email" autoComplete="email" value={email} onChange={e => setEmail(e.target.value)} required />}
        {mode !== "forgot" && <input className="field" type="password" minLength={8} placeholder="Password (8+ characters)" aria-label="Password" autoComplete={mode === "login" ? "current-password" : "new-password"} value={password} onChange={e => setPassword(e.target.value)} required />}
        {err && <p className="border border-red-600 bg-red-50 p-3 text-sm text-red-700" role="alert">{err}</p>}
        {msg && <p className="border border-ink bg-white p-3 text-sm" role="status">{msg}</p>}
        <button className="btn btn-dark w-full" disabled={busy}>{busy ? "Please wait" : actions[mode]}</button>
      </form>
      <div className="mt-6 space-y-2 text-sm">
        {mode === "login" && <><p>New to TopicScope? <Link className="underline" href={`/signup${q}`}>Create account</Link></p><p><Link className="underline" href="/forgot-password">Forgot your password?</Link></p></>}
        {mode === "signup" && <p>Already have an account? <Link className="underline" href={`/login${q}`}>Sign in</Link></p>}
        {mode === "forgot" && <p><Link className="underline" href="/login">Back to sign in</Link></p>}
      </div>
    </div>
  );
}
