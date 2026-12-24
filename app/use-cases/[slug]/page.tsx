import { notFound } from "next/navigation"; import Shell from "@/components/Shell"; import { Closing } from "@/components/Sections"; import { cases } from "@/lib/cases";
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const c = cases.find(x => x.slug === slug); if (!c) notFound();
  return <Shell><article className="wrap pt-16"><div className="eyebrow">{c.team}</div><h1 className="h2 mt-4 max-w-3xl">{c.title}</h1><p className="mt-6 max-w-2xl text-lg leading-8">{c.body}</p><h2 className="mt-12 text-xl font-bold">How to run it</h2><ol className="mt-4 list-decimal space-y-3 pl-5">{c.steps.map(s => <li key={s}>{s}</li>)}</ol></article><Closing /></Shell>;
}
