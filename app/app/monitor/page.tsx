"use client";
import { useEffect, useState } from "react";
import { supabaseBrowser } from "@/lib/supabase/client";
import { toCsv, download } from "@/lib/api";

export default function Monitor() {
  const sb = supabaseBrowser();
  const [pages, setPages] = useState<any[]>([]); const [events, setEvents] = useState<any[]>([]); const [active, setActive] = useState<any>(null);
  const [url, setUrl] = useState(""); const [tq, setTq] = useState(""); const [pos, setPos] = useState(""); const [men, setMen] = useState(false); const [note, setNote] = useState("");
  const load = async () => { const { data: p } = await sb.from("monitored_pages").select("*").order("created_at", { ascending: false }); setPages(p ?? []);
    const { data: e } = await sb.from("page_events").select("*").order("created_at"); setEvents(e ?? []); };
  useEffect(() => { load(); }, []);
  async function add(e: React.FormEvent) { e.preventDefault(); const { data: { user } } = await sb.auth.getUser(); await sb.from("monitored_pages").insert({ user_id: user!.id, url, target_query: tq }); setUrl(""); setTq(""); load(); }
  async function log(kind: "check"|"update") { const { data: { user } } = await sb.auth.getUser();
    await sb.from("page_events").insert({ user_id: user!.id, page_id: active.id, kind, position: kind === "check" && pos ? Number(pos) : null, mentioned: kind === "check" ? men : null, note }); setPos(""); setNote(""); load(); }
  const ev = events.filter(e => e.page_id === active?.id);
  const pts = ev.filter(e => e.kind === "check" && e.position);
  const max = Math.max(10, ...pts.map(p => p.position));
  return (<div>
    <h1 className="h-display text-3xl">Monitor</h1>
    <form onSubmit={add} className="mt-6 grid max-w-3xl gap-3 sm:grid-cols-[2fr_2fr_auto]"><input className="field" type="url" placeholder="https://yoursite.com/page" value={url} onChange={e => setUrl(e.target.value)} required /><input className="field" placeholder="Target query" value={tq} onChange={e => setTq(e.target.value)} /><button className="btn btn-dark">Add page</button></form>
    <div className="mt-8 grid gap-6 lg:grid-cols-[300px_1fr]">
      <ul className="space-y-1 text-sm">{pages.length === 0 && <li className="text-mute">No pages yet.</li>}{pages.map(p => <li key={p.id}><button onClick={() => setActive(p)} className={`w-full px-3 py-2 text-left ${active?.id === p.id ? "bg-ink text-white" : "hover:bg-line"}`}><div className="truncate">{p.url}</div><div className="truncate text-xs opacity-70">{p.target_query}</div></button></li>)}</ul>
      {active && <div className="space-y-5">
        <div className="card p-4"><div className="mb-3 text-sm font-bold">Log an entry</div><div className="flex flex-wrap items-center gap-3"><input className="field !w-28" type="number" min={1} placeholder="Position" value={pos} onChange={e => setPos(e.target.value)} />
          <label className="text-sm"><input type="checkbox" checked={men} onChange={e => setMen(e.target.checked)} /> mentioned by AI</label><input className="field !w-64" placeholder="Note" value={note} onChange={e => setNote(e.target.value)} />
          <button className="btn btn-dark !py-2" onClick={() => log("check")}>Log check</button><button className="btn btn-light !py-2" onClick={() => log("update")}>Mark update</button></div></div>
        {pts.length > 1 && <svg viewBox="0 0 400 120" className="card w-full p-2"><polyline fill="none" stroke="#4A6FD0" strokeWidth="2" points={pts.map((p, i) => `${10 + i * (380 / (pts.length - 1))},${10 + (p.position / max) * 100}`).join(" ")} /></svg>}
        <ul className="card divide-y divide-line text-sm">{ev.length === 0 && <li className="p-3 text-mute">No entries yet.</li>}{[...ev].reverse().map(e => <li key={e.id} className="p-3"><b className="uppercase">{e.kind}</b> · {new Date(e.created_at).toLocaleDateString()} {e.position ? `· position ${e.position}` : ""} {e.mentioned ? "· mentioned" : ""} {e.note && `— ${e.note}`}</li>)}</ul>
        <button className="btn btn-light" onClick={() => download("monitor.csv", toCsv(ev.map(({ kind, position, mentioned, note, created_at }) => ({ kind, position, mentioned, note, created_at }))))}>Export CSV</button></div>}
    </div></div>);
}
