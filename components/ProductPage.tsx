import Link from "next/link";
import Shell from "./Shell";
import { products } from "@/lib/content";
export default function ProductPage({ slug }: { slug: string }) {
  const p = products.find(x => x.slug === slug)!;
  return (
    <Shell>
      <section className="mx-auto max-w-[1400px] px-5 pt-20 md:px-10">
        <div className="text-sm font-bold uppercase text-accent">{p.name}</div>
        <h1 className="h-display mt-4 text-4xl sm:text-6xl lg:text-8xl">{p.tagline}</h1>
        <p className="mt-10 max-w-3xl text-lg leading-8">{p.intro}</p>
        <div className="mt-10 flex gap-4"><Link href="/signup" className="btn btn-dark">Start for free</Link><Link href="/login" className="btn btn-light">Sign in</Link></div>
      </section>
      <section className="mx-auto mt-24 max-w-[1400px] px-5 md:px-10">
        <h2 className="text-2xl font-bold md:text-4xl">How it works</h2>
        <ol className="mt-8 grid gap-6 md:grid-cols-4">{p.steps.map(([t,d],i) => <li key={t} className="card p-6"><div className="text-sm text-accent">0{i+1}</div><div className="mt-2 font-bold">{t}</div><p className="mt-2 text-sm text-mute">{d}</p></li>)}</ol>
      </section>
      <section className="mx-auto mt-24 max-w-[1400px] px-5 md:px-10">
        <h2 className="text-2xl font-bold md:text-4xl">What you get</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2">{p.points.map(([t,d]) => <div key={t} className="border-t-2 border-ink pt-4"><div className="font-bold">{t}</div><p className="mt-2 text-mute">{d}</p></div>)}</div>
      </section>
      <section className="mx-auto mt-24 max-w-3xl px-5">
        <h2 className="text-2xl font-bold md:text-4xl">Questions</h2>
        {p.faq.map(([q,a]) => <details key={q} className="mt-4 border-b border-line pb-4"><summary className="cursor-pointer font-bold">{q}</summary><p className="mt-3 text-mute">{a}</p></details>)}
      </section>
    </Shell>
  );
}
