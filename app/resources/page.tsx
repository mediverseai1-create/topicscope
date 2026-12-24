import Link from "next/link"; import Shell from "@/components/Shell"; import { posts } from "@/lib/content";
export const metadata = { title: "Resources" };
export default function Page() { return <Shell><section className="mx-auto max-w-4xl px-5 pt-20"><h1 className="h-display text-4xl sm:text-6xl">Resources</h1>
  <div id="guides" className="mt-12 divide-y divide-line border-y border-line">{posts.map(p => <Link key={p.slug} href={`/resources/${p.slug}`} className="block py-6 hover:bg-white"><div className="text-xs text-mute">{p.date}</div><div className="mt-1 text-xl font-bold">{p.title}</div></Link>)}</div></section></Shell>; }
