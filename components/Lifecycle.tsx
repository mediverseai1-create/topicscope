import Link from "next/link";
const cards = [
  ["Discover","/discover","The questions buyers ask, with volume and intent","best AI SEO tool for content teams"],
  ["Track","/track","Which engines mention you, and who they name instead","Mentioned by 1 of 4"],
  ["Monitor","/monitor","Clicks and grades once it's live","Core update"],
  ["Write","/write","A draft from the query, ready to edit","Brief → draft"],
] as const;
export default function Lifecycle() {
  return (
    <section className="mx-auto max-w-[1400px] px-5 py-24 md:px-10">
      <h2 className="text-3xl font-bold md:text-5xl">The whole content lifecycle, in one workspace</h2>
      <p className="mt-6 max-w-2xl text-lg">Most teams stitch this together from a keyword tool, a prompt tracker, a writing tool and a spreadsheet. In TopicScope each step hands off to the next with one click.</p>
      <div className="mt-16 grid gap-6 md:grid-cols-2">
        {cards.map(([n,h,d,s],i) => (
          <Link key={n} href={h} className={`group card p-8 transition hover:-translate-y-1 hover:border-ink ${n==="Monitor"?"border-t-4 border-t-accent":""}`}>
            <div className="flex justify-between gap-6">
              <div><div className={`text-2xl font-bold uppercase ${n==="Monitor"?"text-accent":""}`}>{n}</div><p className="mt-3 text-mute">{d}</p></div>
              <div className="hidden w-48 shrink-0 bg-paper p-3 text-xs text-mute sm:block">{s}<div className="mt-3 h-2 bg-line"/><div className="mt-2 h-2 w-2/3 bg-line"/></div>
            </div>
            <div className="mt-6 text-xs font-bold uppercase tracking-wide text-accent opacity-0 transition group-hover:opacity-100">Explore {n} →</div>
          </Link>
        ))}
      </div>
    </section>
  );
}
