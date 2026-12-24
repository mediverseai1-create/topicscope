import Link from "next/link";
import Shell from "@/components/Shell";
import Lifecycle from "@/components/Lifecycle";
import { Strip, NextStep, Consolidate, Closing } from "@/components/Sections";
import { art } from "@/components/Illustrations";
import { cases } from "@/lib/cases";

const rows = [
  ["discover","Discover what people want to know","Give Discover a topic and it returns the questions buyers put to search engines and AI assistants, worded the way they say them, with what each asker is after and a priority to start from."],
  ["track","See who gets recommended in your place","Follow the prompts that matter and see whether your brand shows up beside the competitors you name. Every answer is kept, so you can read exactly who was mentioned."],
  ["write","Publish pages worth citing","Begin from the question's intent and your preferred tone. A live coverage grade shows which terms are missing, and one button works them in."],
  ["monitor","Hold on to the ground you win","Record positions and mentions for each page. Views for slipping and nearly-there pages tell you what to reopen, and a click sends it back to the editor."],
] as const;

export default function Home() {
  return (
    <Shell>
      <section className="wrap pb-16 pt-16 md:pt-20">
        <h1 className="h1 max-w-[980px]">Write what Google ranks and AI mentions</h1>
        <p className="mt-10 max-w-[860px] text-lg leading-8 md:text-xl">TopicScope carries your content from first question to live page. Find what buyers ask, check whether AI names you or a competitor, write the page that deserves the mention, and keep watching it after launch.</p>
        <Link href="/signup" className="btn btn-dark mt-10 !px-8 !py-5 text-base">Start for free</Link>
      </section>
      <Strip />
      <Lifecycle />
      {rows.map(([k,t,d], i) => { const Art = art[k]; return (
        <section key={k} className="wrap grid items-center gap-12 py-16 lg:grid-cols-2">
          <div className={i % 2 ? "lg:order-2" : ""}><div className="eyebrow">{k}</div><h2 className="h2 mt-3">{t}</h2><p className="mt-5 max-w-lg leading-7">{d}</p><Link href={`/${k}`} className="mt-6 inline-block underline underline-offset-4">Learn more →</Link></div>
          <Art />
        </section>); })}
      <NextStep />
      <section className="wrap py-24"><h2 className="h2">Built for teams chasing search and AI answers</h2><p className="mt-4">From a single writer to a whole content department.</p>
        <Link href={`/use-cases/${cases[0].slug}`} className="mt-10 grid border border-ink md:grid-cols-[2fr_3fr]">
          <div className="flex min-h-48 items-center justify-center bg-ink p-8 text-2xl font-bold uppercase text-white">{cases[0].team}</div>
          <div className="p-8"><h3 className="text-xl font-bold">{cases[0].title}</h3><p className="mt-4 text-sm leading-7">{cases[0].body}</p><span className="mt-4 inline-block underline">Read more</span></div></Link>
        <div className="mt-6 grid gap-6 md:grid-cols-3">{cases.slice(1).map(c => <Link key={c.slug} href={`/use-cases/${c.slug}`} className="flex flex-col border border-ink p-6 transition hover:bg-white"><div className="eyebrow">{c.team}</div><h3 className="mt-3 font-bold">{c.title}</h3><p className="mt-3 text-sm leading-7 text-mute">{c.body}</p></Link>)}</div>
      </section>
      <Consolidate />
      <Closing />
    </Shell>
  );
}
