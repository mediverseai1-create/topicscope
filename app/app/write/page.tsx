"use client";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { supabaseBrowser } from "@/lib/supabase/client";
import { post } from "@/lib/api";
import { coverage } from "@/lib/grade";

function Inner() {
  const sb = supabaseBrowser(); const sp = useSearchParams();
  const [q, setQ] = useState(sp.get("q") ?? ""); const [busy, setBusy] = useState(false); const [err, setErr] = useState("");
  const [tone, setTone] = useState(""); const [direction, setDirection] = useState("");
  const [drafts, setDrafts] = useState<any[]>([]); const [active, setActive] = useState<any>(null);
  const load = async () => { const { data } = await sb.from("drafts").select("*").order("created_at", { ascending: false }); setDrafts(data ?? []); };
  useEffect(() => { load(); }, []);
  async function gen(e: React.FormEvent) { e.preventDefault(); setBusy(true); setErr(""); try { const { draft } = await post("/api/write", { query: q, tone, direction }); setActive(draft); await load(); } catch (e: any) { setErr(e.message); } finally { setBusy(false); } }
  async function save() { await sb.from("drafts").update({ body: active.body }).eq("id", active.id); load(); }
  async function boost() { setBusy(true); setErr(""); try { const { draft } = await post("/api/boost", { draftId: active.id, body: active.body }); setActive(draft); await load(); } catch (e: any) { setErr(e.message); } finally { setBusy(false); } }
  const cov = active ? coverage(active.body ?? "", active.brief) : null;
  return (<div>
    <h1 className="h-display text-3xl">Write</h1>
    <form onSubmit={gen} className="mt-6 flex max-w-2xl gap-3"><input className="field" placeholder="Target query" value={q} onChange={e => setQ(e.target.value)} required /><button className="btn btn-dark" disabled={busy}>{busy ? "Drafting…" : "Generate"}</button></form>
    <div className="mt-3 grid max-w-2xl gap-3 sm:grid-cols-[1fr_2fr]"><input className="field" placeholder="Tone (optional)" value={tone} onChange={e => setTone(e.target.value)} /><input className="field" placeholder="Direction for the draft (optional)" value={direction} onChange={e => setDirection(e.target.value)} /></div>
    <p className="mt-2 text-xs text-mute">Brief + draft costs 5 credits. Boost costs 2. Review facts before publishing.</p>
    {err && <p className="mt-4 border border-red-600 bg-red-50 p-3 text-sm text-red-700">{err}</p>}
    <div className="mt-8 grid gap-6 lg:grid-cols-[240px_1fr]">
      <ul className="space-y-1 text-sm">{drafts.length === 0 && <li className="text-mute">No drafts yet.</li>}{drafts.map(d => <li key={d.id}><button onClick={() => setActive(d)} className={`w-full px-3 py-2 text-left ${active?.id === d.id ? "bg-ink text-white" : "hover:bg-line"}`}>{d.target_query}</button></li>)}</ul>
      {active && <div className="space-y-4">
        {active.brief && <div className="card p-4 text-sm"><div className="font-bold">{active.brief.title}</div><div className="mt-1 text-mute">{active.brief.audience} · {active.brief.angle}</div>
          <div className="mt-2">Headings: {active.brief.headings?.join(" / ")}</div><div className="mt-1">Entities: {active.brief.entities?.join(", ")}</div></div>}
        {cov && <div className="card flex items-start gap-4 p-4 text-sm"><span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-ink font-bold text-white">{cov.grade}</span><div><div className="font-bold">Coverage {cov.score}%</div><div className="text-mute">{cov.missing.length ? `Missing: ${cov.missing.join(", ")}` : "All brief terms are covered."}</div>{cov.missing.length > 0 && <button className="btn btn-light mt-3 !py-2" onClick={boost} disabled={busy}>Boost coverage</button>}</div></div>}
        <textarea className="field h-[480px]" value={active.body ?? ""} onChange={e => setActive({ ...active, body: e.target.value })} />
        <div className="flex gap-3"><button className="btn btn-dark" onClick={save}>Save</button><button className="btn btn-light" onClick={() => navigator.clipboard.writeText(active.body ?? "")}>Copy Markdown</button><a className="btn btn-light" download="draft.md" href={`data:text/markdown;charset=utf-8,${encodeURIComponent(active.body ?? "")}`}>Download</a></div></div>}
    </div></div>);
}
export default function Write() { return <Suspense><Inner /></Suspense>; }
