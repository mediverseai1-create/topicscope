"use client";
import { useEffect, useState } from "react";
import { supabaseBrowser } from "@/lib/supabase/client";
import { post, toCsv, download } from "@/lib/api";

type Q = { query: string; intent: string; cluster: string; priority: number };
export default function Discover() {
  const sb = supabaseBrowser();
  const [seed, setSeed] = useState(""); const [busy, setBusy] = useState(false); const [err, setErr] = useState("");
  const [runs, setRuns] = useState<any[]>([]); const [active, setActive] = useState<any>(null); const [filter, setFilter] = useState("all"); const [note, setNote] = useState("");
  const load = async () => { const { data } = await sb.from("discovery_runs").select("*").order("created_at", { ascending: false }); setRuns(data ?? []); if (data?.length && !active) setActive(data[0]); };
  useEffect(() => { load(); }, []);
  async function run(e: React.FormEvent) { e.preventDefault(); setBusy(true); setErr("");
    try { const { run } = await post("/api/discover", { seed }); setActive(run); setSeed(""); await load(); } catch (e: any) { setErr(e.message); } finally { setBusy(false); } }
  async function track(q: string) { const { data: { user } } = await sb.auth.getUser(); const { error } = await sb.from("tracked_prompts").insert({ user_id: user!.id, prompt: q }); setNote(error ? error.message : `Added to Track: ${q}`); }
  const rows: Q[] = (active?.results?.queries ?? []).filter((q: Q) => filter === "all" || q.intent === filter);
  return (<div>
    <h1 className="h-display text-3xl">Discover</h1>
    <form onSubmit={run} className="mt-6 flex max-w-2xl gap-3"><input className="field" placeholder="Seed topic, e.g. project management software" value={seed} onChange={e => setSeed(e.target.value)} required /><button className="btn btn-dark" disabled={busy}>{busy ? "Working…" : "Run"}</button></form>
    <p className="mt-2 text-xs text-mute">Each run costs 1 credit. Priorities are AI estimates, not search-engine volume.</p>
    {err && <p className="mt-4 border border-red-600 bg-red-50 p-3 text-sm text-red-700">{err}</p>}{note && <p className="mt-4 text-sm">{note}</p>}
    <div className="mt-8 grid gap-6 lg:grid-cols-[240px_1fr]">
      <ul className="space-y-1 text-sm">{runs.length === 0 && <li className="text-mute">No runs yet.</li>}{runs.map(r => <li key={r.id}><button onClick={() => setActive(r)} className={`w-full px-3 py-2 text-left ${active?.id === r.id ? "bg-ink text-white" : "hover:bg-line"}`}>{r.seed}</button></li>)}</ul>
      {active && <div><div className="mb-3 flex flex-wrap items-center gap-3"><select className="field !w-auto" value={filter} onChange={e => setFilter(e.target.value)}>{["all","informational","commercial","transactional"].map(x => <option key={x}>{x}</option>)}</select>
        <button className="btn btn-light !py-2" onClick={() => download(`${active.seed}.csv`, toCsv(rows as any))}>Export CSV</button></div>
        <div className="overflow-x-auto card"><table className="w-full text-sm"><thead><tr className="border-b border-line text-left"><th className="p-3">Query</th><th>Intent</th><th>Cluster</th><th>Priority</th><th /></tr></thead>
          <tbody>{rows.map(q => <tr key={q.query} className="border-b border-line"><td className="p-3">{q.query}</td><td>{q.intent}</td><td>{q.cluster}</td><td>{q.priority}</td><td><button className="underline" onClick={() => track(q.query)}>Track</button></td></tr>)}</tbody></table></div></div>}
    </div></div>);
}
