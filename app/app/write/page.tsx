"use client";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { supabaseBrowser } from "@/lib/supabase/client";
import { post } from "@/lib/api";

function Inner() {
  const sb = supabaseBrowser(); const sp = useSearchParams();
  const [q, setQ] = useState(sp.get("q") ?? ""); const [busy, setBusy] = useState(false); const [err, setErr] = useState("");
  const [drafts, setDrafts] = useState<any[]>([]); const [active, setActive] = useState<any>(null);
  const load = async () => { const { data } = await sb.from("drafts").select("*").order("created_at", { ascending: false }); setDrafts(data ?? []); };
  useEffect(() => { load(); }, []);
  async function gen(e: React.FormEvent) { e.preventDefault(); setBusy(true); setErr(""); try { const { draft } = await post("/api/write", { query: q }); setActive(draft); await load(); } catch (e: any) { setErr(e.message); } finally { setBusy(false); } }
  async function save() { await sb.from("drafts").update({ body: active.body }).eq("id", active.id); load(); }
  return (<div>
    <h1 className="h-display text-3xl">Write</h1>
    <form onSubmit={gen} className="mt-6 flex max-w-2xl gap-3"><input className="field" placeholder="Target query" value={q} onChange={e => setQ(e.target.value)} required /><button className="btn btn-dark" disabled={busy}>{busy ? "Drafting…" : "Generate"}</button></form>
    <p className="mt-2 text-xs text-mute">Brief + draft costs 5 credits. Review facts before publishing.</p>
    {err && <p className="mt-4 border border-red-600 bg-red-50 p-3 text-sm text-red-700">{err}</p>}
    <div className="mt-8 grid gap-6 lg:grid-cols-[240px_1fr]">
      <ul className="space-y-1 text-sm">{drafts.length === 0 && <li className="text-mute">No drafts yet.</li>}{drafts.map(d => <li key={d.id}><button onClick={() => setActive(d)} className={`w-full px-3 py-2 text-left ${active?.id === d.id ? "bg-ink text-white" : "hover:bg-line"}`}>{d.target_query}</button></li>)}</ul>
      {active && <div className="space-y-4">
        {active.brief && <div className="card p-4 text-sm"><div className="font-bold">{active.brief.title}</div><div className="mt-1 text-mute">{active.brief.audience} · {active.brief.angle}</div>
          <div className="mt-2">Headings: {active.brief.headings?.join(" / ")}</div><div className="mt-1">Entities: {active.brief.entities?.join(", ")}</div></div>}
        <textarea className="field h-[480px]" value={active.body ?? ""} onChange={e => setActive({ ...active, body: e.target.value })} />
        <div className="flex gap-3"><button className="btn btn-dark" onClick={save}>Save</button><button className="btn btn-light" onClick={() => navigator.clipboard.writeText(active.body ?? "")}>Copy Markdown</button></div></div>}
    </div></div>);
}
export default function Write() { return <Suspense><Inner /></Suspense>; }
