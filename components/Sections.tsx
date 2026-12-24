import Link from "next/link";
export function Strip() {
  const items = ["Content teams","SEO teams","Agencies","B2B SaaS","Demand generation","Publishers","Product marketing","Revenue teams"];
  return (<div className="wrap"><div className="overflow-hidden border-y border-ink py-5"><div className="marquee">{[...items,...items].map((x,i) => <span key={i} aria-hidden={i>=items.length} className="px-8 text-lg font-bold uppercase text-mute">{x}</span>)}</div></div></div>);
}
export function NextStep() {
  const s = [["discover","Rank the demand worth owning","AI expands a market topic into scored, clustered buyer questions."],["track","Measure who AI recommends","Live model answers are checked for your brand and named competitors."],["write","Automate the first draft","AI turns each visibility gap into a brief and a draft graded for coverage."],["monitor","Decide what to refresh","Position history flags the pages losing ground before pipeline feels it."]];
  return (<section className="wrap py-24"><h2 className="h2">AI sets the next move</h2>
    <p className="mt-4 max-w-2xl leading-7">Every stage feeds the next: models rank the opportunity, measure the answer, produce the draft and hand your team a clear decision.</p>
    <ol className="mt-12 grid gap-4 md:grid-cols-4">{s.map(([k,t,d],i) => <li key={k} className="group">
      <div className="border border-line bg-white p-4 transition group-hover:border-ink"><div className="eyebrow">{k}</div><div className="mt-1 text-sm">{t}</div></div>
      <div className="mx-auto h-8 w-px border-l border-dashed border-accent" />
      <div className="border border-line bg-paper p-4 text-sm"><div className="font-bold">Step {i+1}</div><p className="mt-2 text-mute">{d}</p></div></li>)}</ol></section>);
}
export function Consolidate() {
  return (<section className="wrap py-24"><h2 className="h2">Cut four tools to one platform</h2><p className="mt-4 max-w-xl leading-7">Lower tooling cost and shorten the path from insight to published page. Research, tracking, drafting and measurement run on one AI core, from $47 a month.</p>
    <div className="mt-10 bg-[#f1f1ee] p-3 md:p-5"><div className="mock overflow-hidden" aria-hidden>
      <div className="flex items-center gap-2 overflow-x-auto bg-[#dfe4ee] px-3 pt-3 text-xs">{["bg-red-400","bg-amber-400","bg-green-400"].map(c => <i key={c} className={`h-3 w-3 shrink-0 rounded-full ${c}`} />)}{["Keyword tool","Prompt sheet","Doc editor","Rank report"].map((t,i) => <span key={t} className={`whitespace-nowrap rounded-t-lg px-4 py-2 ${i===0?"bg-white":"opacity-70"}`}>{t}</span>)}</div>
      <div className="px-4 py-20 text-center"><div className="font-mono text-lg uppercase">4 tabs · 4 logins · 1 spreadsheet</div><div className="mt-2 text-xs text-mute">with manual handoffs at every step</div></div></div></div></section>);
}
export function Closing() {
  return (<section className="wrap py-28 text-center"><h2 className="h2">Discover. Track. Write. Monitor.</h2>
    <Link href="/signup" className="btn btn-dark mt-8 !px-8 !py-5">Create account</Link>
    <p className="mt-5 text-xs uppercase text-mute">Free plan available. Paid plans from $47 per month. <Link href="/pricing" className="underline">See pricing</Link></p></section>);
}
