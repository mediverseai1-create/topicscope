import { notFound } from "next/navigation"; import Shell from "@/components/Shell"; import { posts } from "@/lib/content";
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const p = posts.find(x => x.slug === slug); if (!p) notFound();
  return <Shell><article className="mx-auto max-w-2xl px-5 pt-20"><div className="text-xs text-mute">{p.date}</div><h1 className="mt-2 text-3xl font-bold sm:text-5xl">{p.title}</h1>{p.body.map((t, i) => <p key={i} className="mt-6 leading-8">{t}</p>)}</article></Shell>;
}
