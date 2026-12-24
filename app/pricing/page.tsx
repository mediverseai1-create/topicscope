import Link from "next/link";
import Shell from "@/components/Shell";
import { plans } from "@/lib/plans";
export const metadata = { title: "Plans & pricing" };
export default function Pricing() {
  return (
    <Shell>
      <section className="mx-auto max-w-[1400px] px-5 pt-20 md:px-10">
        <h1 className="h-display text-5xl sm:text-7xl">Plans &amp; pricing</h1>
        <p className="mt-8 max-w-2xl text-lg">Simple, transparent pricing for search and AI visibility. No contracts, no hidden costs. Start free and upgrade when you need more capacity.</p>
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {plans.map(p => (
            <div key={p.id} className="flex flex-col border border-ink bg-paper p-6">
              <div className="font-bold uppercase">{p.name}</div>
              <p className="mt-3 min-h-14">{p.blurb}</p>
              <div className="mt-6 text-5xl font-bold">{p.price}<span className="text-base font-normal">{p.period}</span></div>
              <Link href={p.id==="free" ? "/signup" : `/signup?plan=${p.id}`} className="btn btn-dark mt-8">{p.id==="free" ? "Start for free" : `Get ${p.name}`}</Link>
              <ul className="mt-8 space-y-3 text-sm">{p.features.map(f => <li key={f}>✓ {f}</li>)}</ul>
            </div>
          ))}
        </div>
      </section>
    </Shell>
  );
}
