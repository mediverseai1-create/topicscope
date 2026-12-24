import Link from "next/link";
import Shell from "@/components/Shell";
import Lifecycle from "@/components/Lifecycle";
import { products } from "@/lib/content";
import { plans } from "@/lib/plans";

export default function Home() {
  return (
    <Shell>
      <section className="mx-auto max-w-[1400px] px-5 pb-8 pt-20 md:px-10 md:pt-28">
        <h1 className="h-display text-5xl sm:text-7xl lg:text-[104px]">Write what Google ranks and AI mentions</h1>
        <p className="mt-12 max-w-3xl text-lg leading-8">TopicScope handles your whole content lifecycle in one place. Find the questions buyers ask, see whether Google, ChatGPT, Gemini and Claude name you or a rival, write the page that earns the mention, and follow it once it ships.</p>
        <div className="mt-12 flex flex-wrap gap-4"><Link href="/signup" className="btn btn-dark !px-8 !py-5 text-base">Start for free</Link><Link href="/login" className="btn btn-light !px-8 !py-5 text-base">Sign in</Link></div>
      </section>
      <Lifecycle />
      {products.map((p, i) => (
        <section key={p.slug} className={`border-t border-line py-24 ${i%2 ? "bg-white" : ""}`}>
          <div className="mx-auto grid max-w-[1400px] gap-12 px-5 md:grid-cols-2 md:px-10">
            <div className={i%2 ? "md:order-2" : ""}>
              <div className="text-sm font-bold uppercase text-accent">0{i+1} / {p.name}</div>
              <h3 className="mt-4 text-3xl font-bold md:text-4xl">{p.tagline}</h3>
              <p className="mt-6 leading-8">{p.intro}</p>
              <Link href={`/${p.slug}`} className="btn btn-light mt-8">Explore {p.name}</Link>
            </div>
            <ul className="grid gap-4 sm:grid-cols-2">{p.points.map(([t,d]) => <li key={t} className="card p-5"><div className="font-bold">{t}</div><p className="mt-2 text-sm text-mute">{d}</p></li>)}</ul>
          </div>
        </section>
      ))}
      <section className="border-t border-line py-24">
        <div className="mx-auto max-w-[1400px] px-5 md:px-10">
          <h2 className="text-3xl font-bold md:text-5xl">How it fits together</h2>
          <ol className="mt-12 grid gap-6 md:grid-cols-4">{["Seed a topic","Pick the gaps","Draft the page","Watch it perform"].map((s,i) => <li key={s} className="border-t-2 border-ink pt-4"><div className="text-sm text-mute">Step {i+1}</div><div className="mt-2 text-xl font-bold">{s}</div></li>)}</ol>
        </div>
      </section>
      <section className="border-t border-line py-24">
        <div className="mx-auto max-w-[1400px] px-5 md:px-10">
          <h2 className="text-3xl font-bold md:text-5xl">Plans</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">{plans.map(p => <div key={p.id} className="card p-6"><div className="font-bold uppercase">{p.name}</div><div className="mt-4 text-4xl font-bold">{p.price}<span className="text-sm font-normal">{p.period}</span></div><p className="mt-3 text-sm text-mute">{p.blurb}</p></div>)}</div>
          <Link href="/pricing" className="btn btn-light mt-8">Compare plans</Link>
        </div>
      </section>
      <section className="bg-ink py-24 text-white">
        <div className="mx-auto max-w-[1400px] px-5 md:px-10"><h2 className="h-display text-4xl md:text-6xl">Start with your first topic today</h2>
          <div className="mt-10 flex gap-4"><Link href="/signup" className="btn !border-white bg-white text-ink">Start for free</Link><Link href="/login" className="btn !border-white text-white hover:bg-white hover:text-ink">Sign in</Link></div></div>
      </section>
    </Shell>
  );
}
