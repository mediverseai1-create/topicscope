"use client";
import Link from "next/link"; import { useState } from "react"; import { posts } from "@/lib/content";
export default function BlogList() {
  const [t, setT] = useState(""); const topics = [...new Set(posts.map(p => p.topic))];
  const list = posts.filter(p => !t || p.topic === t).sort((a,b) => b.date.localeCompare(a.date));
  return (<><div className="mt-10 flex flex-wrap gap-3 border-y border-ink py-4">{topics.map(x => <button key={x} className={`chip ${t===x?"chip-on":""}`} onClick={() => setT(t===x?"":x)}>{x}</button>)}</div>
    {list.map(p => <article key={p.slug} className="grid gap-4 border-b border-line py-10 md:grid-cols-[3fr_1fr]"><div><Link href={`/resources/${p.slug}`} className="serif text-3xl hover:underline">{p.title}</Link><p className="serif mt-4 text-lg">{p.body[0]}</p></div>
      <div className="space-y-2 text-xs"><div><b>Published:</b> {p.date}</div><div><b>Written by:</b> TopicScope</div><div><b>Topic:</b> {p.topic}</div></div></article>)}</>);
}
