import Link from "next/link";
import Shell from "./Shell";
import Lifecycle from "./Lifecycle";
import { Strip, NextStep, Closing } from "./Sections";
import { art } from "./Illustrations";
import { products } from "@/lib/content";
export default function ProductPage({ slug }: { slug: string }) {
  const p = products.find(x => x.slug === slug)!; const Art = art[p.slug];
  return (
    <Shell>
      <section className="wrap pb-14 pt-16"><h1 className="h1">{p.headline}</h1><p className="mt-8 max-w-3xl text-lg leading-8">{p.intro}</p><Link href="/signup" className="btn btn-dark mt-9 !px-8 !py-5">Start for free</Link></section>
      <Strip />
      <section className="wrap py-20"><h2 className="h2">When teams reach for {p.name}</h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{p.when.map(([t,d]) => <div key={t} className="border border-ink p-5"><h3 className="font-bold">{t}</h3><p className="mt-3 text-sm leading-6 text-mute">{d}</p></div>)}</div></section>
      {p.features.map(([e,t,d], i) => <section key={e} className="wrap grid items-center gap-12 py-14 lg:grid-cols-2">
        <div className={i%2 ? "lg:order-2" : ""}><div className="eyebrow">{e}</div><h2 className="h2 mt-3">{t}</h2><p className="mt-5 max-w-lg leading-7">{d}</p></div>
        {i === 0 ? <Art /> : <div className="panel" aria-hidden><div className="mock divide-y divide-line">{p.all.slice((i-1)*4, i*4).map(([a,b]) => <div key={a} className="p-4 text-sm"><div className="font-semibold">✓ {a}</div><div className="text-mute">{b}</div></div>)}</div></div>}
      </section>)}
      <section className="wrap py-20"><h2 className="h2">Everything in {p.name}</h2>
        <div className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">{p.all.map(([t,d]) => <div key={t} className="border-t border-ink pt-4"><h3 className="font-bold">{t}</h3><p className="mt-2 text-sm leading-6 text-mute">{d}</p></div>)}</div></section>
      <section className="wrap pt-12"><h2 className="h2">Where it fits</h2><p className="mt-4">{p.fit}</p><Link href={`/${p.next}`} className="mt-4 inline-block font-bold uppercase underline">Next: {p.next} →</Link></section>
      <Lifecycle />
      <section className="wrap"><h2 className="h2">Questions</h2>{p.faq.map(([q,a]) => <details key={q} className="mt-4 max-w-3xl border-b border-line pb-4"><summary className="cursor-pointer font-bold">{q}</summary><p className="mt-3 text-mute">{a}</p></details>)}</section>
      <NextStep />
      <Closing />
    </Shell>
  );
}
