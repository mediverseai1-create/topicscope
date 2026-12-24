// Decorative product illustrations. Values shown are examples, labelled as such.
const Label = () => <div className="mt-3 text-right text-[10px] uppercase text-mute">Illustrative example</div>;
export function DiscoverArt() {
  const rows = [["best help desk software for small teams","Commercial"],["how to reduce support response time","Informational"],["help desk vs shared inbox","Commercial"],["start a free help desk trial","Transactional"]];
  return (<div className="panel" aria-hidden>
    <div className="mock flex items-center justify-between p-3 text-sm"><span>help desk software</span><span className="rounded bg-accent px-3 py-1 text-xs text-white">Discover</span></div>
    <div className="mt-3 grid gap-3 sm:grid-cols-[1.4fr_1fr]">
      <div className="mock divide-y divide-line">{rows.map(([q,i],n) => <div key={q} className={`p-3 text-xs ${n===0?"border-l-4 border-accent":""}`}><div className="font-semibold">{q}</div><div className="text-mute">{i} · priority {5-n}</div></div>)}</div>
      <div className="mock p-3 text-xs"><div className="font-bold uppercase text-mute">Cluster</div>{["Tool comparisons","Response time","Getting started"].map(x => <div key={x} className="mt-2 rounded bg-paper p-2">{x}</div>)}<div className="mt-3 rounded border border-ink p-2 text-center font-semibold">+ Track this query</div></div>
    </div><Label /></div>);
}
export function TrackArt() {
  return (<div className="panel" aria-hidden><div className="mock p-4">
    <div className="text-sm font-bold">Is your brand mentioned?</div>
    {["best help desk for startups","shared inbox alternatives","support tool with AI replies","how to triage tickets"].map((q,i) => <div key={q} className="mt-3 flex items-center justify-between gap-3 text-xs"><span>{q}</span>
      <span className="flex gap-1">{Array.from({length:8}).map((_,d) => <i key={d} className={`h-3 w-3 rounded-full ${d > 6 - i*2 ? "bg-accent" : "border border-line"}`} />)}</span></div>)}
    <div className="mt-4 border-t border-line pt-3 text-xs text-mute">Weekly checks, newest on the right</div></div><Label /></div>);
}
export function WriteArt() {
  return (<div className="panel" aria-hidden><div className="grid gap-3 sm:grid-cols-[1.6fr_1fr]">
    <div className="mock p-4"><div className="flex justify-between"><span className="text-[10px] font-bold uppercase text-mute">Coverage grade</span><span className="flex h-9 w-9 items-center justify-center rounded-full bg-green-600 text-sm font-bold text-white">A</span></div>
      <div className="mt-1 text-sm font-bold">Choosing a help desk for a five-person team</div>
      {[90,70,95,60,80,50,85].map((w,i) => <div key={i} className={`mt-2 h-2 rounded ${i===3?"bg-accent":"bg-[#dde3f2]"}`} style={{width:`${w}%`}} />)}</div>
    <div className="space-y-2 text-xs"><div className="font-bold uppercase text-mute">Terms to use</div>{["shared inbox","response time","ticket routing","onboarding"].map(t => <div key={t} className="mock p-2">✓ {t}</div>)}<div className="mock p-2 font-semibold text-accent">+ Boost coverage</div></div>
  </div><Label /></div>);
}
export function MonitorArt() {
  return (<div className="panel space-y-3" aria-hidden>{[["Help desk buying guide","A","0,30 30,28 60,32 90,20 120,16 150,10"],["Ticket triage checklist","B","0,12 30,14 60,12 90,22 120,26 150,30"]].map(([t,g,pts]) => <div key={t} className="mock flex items-center justify-between gap-3 p-4">
    <div><div className="text-sm font-bold">{t}</div><div className="text-xs text-mute">Position over time</div></div><svg viewBox="0 0 150 40" className="w-36"><polyline points={pts} fill="none" stroke="#4A6FD0" strokeWidth="2" /></svg><span className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold text-white ${g==="A"?"bg-green-600":"bg-amber-500"}`}>{g}</span></div>)}<Label /></div>);
}
export const art = { discover: DiscoverArt, track: TrackArt, write: WriteArt, monitor: MonitorArt };
