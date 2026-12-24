"use client";
import Link from "next/link"; import { useState } from "react"; import { help } from "@/lib/content";
export default function SupportCenter() {
  const [q, setQ] = useState(""); const [cat, setCat] = useState("");
  const cats = [...new Set(help.map(h => h.cat))];
  const list = help.filter(h => (!cat || h.cat === cat) && (h.q + h.a).toLowerCase().includes(q.toLowerCase()));
  return (<><input className="field mt-10 max-w-lg" placeholder="Search for answers" value={q} onChange={e => setQ(e.target.value)} aria-label="Search help" />
    <div className="mt-10 flex flex-wrap gap-3 border-y border-ink py-4">{cats.map(c => <button key={c} className={`chip ${cat===c?"chip-on":""}`} onClick={() => setCat(cat===c?"":c)}>{c}</button>)}</div>
    <div className="mt-10 grid gap-12 lg:grid-cols-[2fr_1fr]"><div>{list.length === 0 && <p>No answers match. Try another word.</p>}{list.map(h => <article key={h.q} className="border-b border-line py-7"><h2 className="serif text-2xl">{h.q}</h2><p className="serif mt-3 text-lg">{h.a}</p></article>)}</div>
      <aside className="text-sm"><div className="font-bold">Account or billing question?</div><p className="mt-3 leading-6">Sign in and open Support in your workspace. Replies go to your account email.</p><Link href="/login?next=/app/support" className="btn btn-light mt-4">Sign in</Link></aside></div></>);
}
