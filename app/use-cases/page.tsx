import Link from "next/link"; import Shell from "@/components/Shell"; import { Closing } from "@/components/Sections"; import { cases } from "@/lib/cases";
export const metadata = { title: "Use cases" };
export default function Page() { return <Shell><section className="wrap pt-16"><h1 className="h1">Use cases</h1><p className="mt-8 max-w-2xl text-lg">How different teams can put the workflow to use.</p>
  <div className="mt-14 grid gap-6 md:grid-cols-3">{cases.map(c => <Link key={c.slug} href={`/use-cases/${c.slug}`} className="border border-ink p-6 hover:bg-white"><div className="eyebrow">{c.team}</div><h2 className="mt-3 text-lg font-bold">{c.title}</h2><p className="mt-3 text-sm leading-6 text-mute">{c.body}</p></Link>)}</div></section><Closing /></Shell>; }
