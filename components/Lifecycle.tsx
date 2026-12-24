"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
const cards = {
  discover: ["Discover","The questions buyers ask, with intent and priority","best help desk for small teams","Commercial · priority 5"],
  track: ["Track","Whether the engine mentions you, and who it names instead","Mentioned in 2 of 4 prompts",""],
  write: ["Write","A draft built from the query, graded before it ships","Coverage grade","A"],
  monitor: ["Monitor","Positions and mentions once live, flagged when they slip","Position over time","Update logged"],
} as const;
const order = ["discover","track","write","monitor"] as const;
export default function Lifecycle() {
  const [on, setOn] = useState(0);
  useEffect(() => { const t = setInterval(() => setOn(v => (v + 1) % 4), 2500); return () => clearInterval(t); }, []);
  const Card = ({ k }: { k: typeof order[number] }) => { const i = order.indexOf(k), [n,d,s,m] = cards[k], active = on === i; return (
    <Link href={`/${k}`} onMouseEnter={() => setOn(i)} className={`flex min-h-[174px] gap-5 border p-5 transition-all duration-500 ${active ? "border-ink bg-white shadow-lg" : "border-line bg-paper opacity-50"}`}>
      <div className="flex-1"><div className={`text-xl font-bold uppercase ${active ? "text-accent" : ""}`}>{n}</div><p className="mt-2 text-sm text-mute">{d}</p></div>
      <div className="hidden w-60 shrink-0 bg-paper p-3 text-xs sm:block" aria-hidden><div>{s}</div>{m && <div className="mt-2 inline-block border border-line px-2 py-1 text-mute">{m}</div>}<div className="mt-3 h-1.5 bg-line"/><div className="mt-2 h-1.5 w-3/4 bg-line"/></div>
    </Link>); };
  const Arrow = ({ i, label, cls = "" }: { i: number; label: string; cls?: string }) => <div className={`hidden items-center justify-center text-xs font-bold uppercase lg:flex ${on === i ? "text-accent" : "text-mute"} ${cls}`}>{label}</div>;
  return (
    <section className="wrap py-24">
      <h2 className="h2">The whole content lifecycle, in one workspace</h2>
      <p className="mt-5 max-w-3xl text-lg leading-8">Teams usually patch this together with a research tool, a tracking sheet, a writing app and a pile of tabs. Here, each stage passes its work to the next in a single click.</p>
      <div className="mt-16 grid gap-4 lg:grid-cols-[1fr_90px_1fr]">
        <Card k="discover" /><Arrow i={0} label="Track →" /><Card k="track" />
        <Arrow i={3} label="↑ Next query" cls="h-16" /><span className="hidden lg:block" /><Arrow i={1} label="Draft ↓" cls="h-16" />
        <Card k="monitor" /><Arrow i={2} label="← Publish" /><Card k="write" />
      </div>
    </section>
  );
}
