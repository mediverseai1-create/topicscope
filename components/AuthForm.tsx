"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { supabaseBrowser } from "@/lib/supabase/client";

export default function AuthForm({ mode }: { mode: "login"|"signup"|"forgot"|"reset" }) {
  const router = useRouter(); const sp = useSearchParams();
  const [email, setEmail] = useState(""); const [password, setPassword] = useState(""); const [name, setName] = useState("");
  const [err, setErr] = useState<string|null>(sp.get("error")==="config" ? "Supabase is not configured on this server yet." : null);
  const [msg, setMsg] = useState<string|null>(null); const [busy, setBusy] = useState(false);
  const titles = { login: "Sign in", signup: "Create your account", forgot: "Reset your password", reset: "Choose a new password" };

  async function submit(e: React.FormEvent) {
    e.preventDefault(); setErr(null); setMsg(null); setBusy(true);
    try {
      const sb = supabaseBrowser(); const origin = window.location.origin;
      if (mode === "login") {
        const { error } = await sb.auth.signInWithPassword({ email, password }); if (error) throw error;
        router.push(sp.get("next") || "/app"); router.refresh();
      } else if (mode === "signup") {
        const { data, error } = await sb.auth.signUp({ email, password, options: { data: { full_name: name }, emailRedirectTo: `${origin}/auth/callback` } });
        if (error) throw error;
        if (data.session) { router.push("/app"); router.refresh(); } else setMsg("Check your inbox to confirm your email, then sign in.");
      } else if (mode === "forgot") {
        const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: `${origin}/auth/callback?next=/reset-password` }); if (error) throw error;
        setMsg("If that email has an account, a reset link is on its way.");
      } else {
        const { error } = await sb.auth.updateUser({ password }); if (error) throw error;
        router.push("/app");
      }
    } catch (e: any) { setErr(e.message ?? "Something went wrong"); } finally { setBusy(false); }
  }
  return (
    <div className="mx-auto max-w-md px-5 py-24 text-center">
      <Link href="/" className="text-4xl font-bold tracking-tighter">topicscope</Link>
      <h1 className="h-display mt-10 text-xl">{titles[mode]}</h1>
      <form onSubmit={submit} className="mt-8 space-y-4 text-left">
        {mode === "signup" && <input className="field" placeholder="Full name" value={name} onChange={e => setName(e.target.value)} required />}
        {mode !== "reset" && <input className="field" type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required />}
        {mode !== "forgot" && <input className="field" type="password" minLength={8} placeholder="Password (8+ characters)" value={password} onChange={e => setPassword(e.target.value)} required />}
        {err && <p className="border border-red-600 bg-red-50 p-3 text-sm text-red-700" role="alert">{err}</p>}
        {msg && <p className="border border-ink bg-white p-3 text-sm">{msg}</p>}
        <button className="btn btn-dark w-full" disabled={busy}>{busy ? "Please wait…" : titles[mode]}</button>
      </form>
      <div className="mt-6 space-y-2 text-sm">
        {mode === "login" && <><p>New here? <Link className="underline" href="/signup">Start for free</Link></p><p><Link className="underline" href="/forgot-password">Forgot your password?</Link></p></>}
        {mode === "signup" && <p>Already have an account? <Link className="underline" href="/login">Sign in</Link></p>}
        {mode === "forgot" && <p><Link className="underline" href="/login">Back to sign in</Link></p>}
      </div>
    </div>
  );
}
