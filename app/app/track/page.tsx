"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { supabaseBrowser } from "@/lib/supabase/client";
import { post, toCsv, download } from "@/lib/api";

export default function Track() {
  const sb = supabaseBrowser();
  const [all, setAll] = useState<any[]>([]);
  const [prompts, setPrompts] = useState<any[]>([]); const [checks, setChecks] = useState<Record<string, any>>({});
  const [text, setText] = useState(""); const [busyId, setBusyId] = useState(""); const [err, setErr] = useState("");
  const load = async () => {
    const { data: p } = await sb.from("tracked_prompts").select("*").order("created_at", { ascending: false }); setPrompts(p ?? []);
    const { data: c } = await sb.from("prompt_checks").select("*").order("created_at", { ascending: false });
    const latest: Record<string, any> = {}; (c ?? []).forEach(x => { if (!latest[x.prompt_id]) latest[x.prompt_id] = x; }); setChecks(latest); setAll(c ?? []);
  };
  useEffect(() => { load(); }, []);
  async function add(e: React.FormEvent) { e.preventDefault(); const { data: { user } } = await sb.auth.getUser(); await sb.from("tracked_prompts").insert({ user_id: user!.id, prompt: text }); setText(""); load(); }
  async function run(id: string) { setBusyId(id); setErr(""); try { await post("/api/track", { promptId: id }); await load(); } catch (e: any) { setErr(e.message); } finally { setBusyId(""); } }
  async function del(id: string) { await sb.from("tracked_prompts").delete().eq("id", id); load(); }
  const rate = (list: any[]) => list.length ? `${Math.round(100 * list.filter(c => c.brand_mentioned).length / list.length)}%` : "–";
  return (<div>
    <h1 className="h-display text-3xl">Track</h1>
    <form onSubmit={add} className="mt-6 flex max-w-2xl gap-3"><input className="field" placeholder="A prompt your buyers type" value={text} onChange={e => setText(e.target.value)} required /><button className="btn btn-dark">Add</button></form>
    <p className="mt-2 text-xs text-mute">Engine: Gemini. Each check costs 1 credit. Set your brand and competitors in <Link className="underline" href="/app/settings">Settings</Link>.</p>
    {err && <p className="mt-4 border border-red-600 bg-red-50 p-3 text-sm text-red-700">{err}</p>}
    <div className="card mt-6 flex flex-wrap items-center justify-between gap-4 p-4"><div><div className="text-sm text-mute">Mention rate across {all.length} checks</div><div className="text-3xl font-bold">{rate(all)}</div></div>
      <button className="btn btn-light !py-2" disabled={!all.length} onClick={() => download("mentions.csv", toCsv(all.map(c => ({ prompt: prompts.find(p => p.id === c.prompt_id)?.prompt, date: c.created_at, mentioned: c.brand_mentioned, competitors: (c.competitors_mentioned ?? []).join("; ") }))))}>Export CSV</button></div>
    <div className="mt-6 space-y-3">{prompts.length === 0 && <p className="text-mute">No prompts yet.</p>}{prompts.map(p => { const c = checks[p.id]; return (
      <div key={p.id} className="card p-4"><div className="flex flex-wrap items-center justify-between gap-3"><div><div className="font-bold">{p.prompt}</div><div className="text-xs text-mute">Mention rate {rate(all.filter(x => x.prompt_id === p.id))}</div></div>
        <div className="flex gap-3 text-sm"><button className="btn btn-light !py-2" onClick={() => run(p.id)} disabled={busyId === p.id}>{busyId === p.id ? "Checking…" : c ? "Re-run" : "Run check"}</button><button className="underline" onClick={() => del(p.id)}>Delete</button></div></div>
        {c && <div className="mt-3 text-sm"><span className={`px-2 py-1 font-bold ${c.brand_mentioned ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}>{c.brand_mentioned ? "Mentioned" : "Not mentioned"}</span>
          {c.competitors_mentioned?.length > 0 && <span className="ml-3">Competitors named: {c.competitors_mentioned.join(", ")}</span>}
          <details className="mt-2"><summary className="cursor-pointer text-mute">Answer ({new Date(c.created_at).toLocaleString()})</summary><p className="mt-2 whitespace-pre-wrap">{c.answer}</p></details>
          {!c.brand_mentioned && <Link className="mt-2 inline-block underline" href={`/app/write?q=${encodeURIComponent(p.prompt)}`}>Write a page for this gap →</Link>}</div>}
      </div>); })}</div></div>);
}
