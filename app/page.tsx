import Link from "next/link";
import Shell from "@/components/Shell";
import Lifecycle from "@/components/Lifecycle";
import { Strip, NextStep, Consolidate, Closing } from "@/components/Sections";
import { art } from "@/components/Illustrations";
import { cases } from "@/lib/cases";

const rows = [
  ["discover","Target demand before competitors do","AI analyzes a market topic and returns the questions buyers put to search engines and assistants, clustered, labeled by intent and scored by predicted priority, so budget goes to the pages most likely to matter."],
  ["track","See where revenue conversations skip your brand","Models answer your priority prompts and TopicScope checks every response for your brand and named competitors, turning invisible lost shortlists into a measurable mention rate."],
  ["write","Cut content production from days to minutes","AI builds the brief and the first draft from each query, grades term coverage as your team edits and closes the gaps automatically, so experts spend time on judgment, not blank pages."],
  ["monitor","Protect the rankings you have earned","Position and mention history shows which pages are slipping or close to page one, so your team decides what to refresh before traffic is lost."],
] as const;

export default function Home() {
  return (
    <Shell>
      <section className="wrap pb-16 pt-16 md:pt-20">
        <h1 className="h1 max-w-[1100px]">Win the answers that drive B2B pipeline</h1>
        <p className="mt-10 max-w-[860px] text-lg leading-8 md:text-xl">TopicScope is the AI-native platform for search and AI visibility. It analyzes what buyers ask, predicts which questions matter most, shows when AI recommends a competitor, and automates the page that closes the gap.</p>
        <Link href="/signup" className="btn btn-dark mt-10 !px-8 !py-5 text-base">Create account</Link>
      </section>
      <Strip />
      <Lifecycle />
      {rows.map(([k,t,d], i) => { const Art = art[k]; return (
        <section key={k} className="wrap grid items-center gap-12 py-16 lg:grid-cols-2">
          <div className={i % 2 ? "lg:order-2" : ""}><div className="eyebrow">{k}</div><h2 className="h2 mt-3">{t}</h2><p className="mt-5 max-w-lg leading-7">{d}</p><Link href={`/${k}`} className="mt-6 inline-block underline underline-offset-4">How {k[0].toUpperCase() + k.slice(1)} works</Link></div>
          <Art />
        </section>); })}
      <NextStep />
      <section className="wrap py-24"><h2 className="h2">Built for revenue-driven content operations</h2><p className="mt-4">SaaS, agency, publishing and product marketing teams.</p>
        <Link href={`/use-cases/${cases[0].slug}`} className="mt-10 grid border border-ink md:grid-cols-[2fr_3fr]">
          <div className="flex min-h-48 items-center justify-center bg-ink p-8 text-2xl font-bold uppercase text-white">{cases[0].team}</div>
          <div className="p-8"><h3 className="text-xl font-bold">{cases[0].title}</h3><p className="mt-4 text-sm leading-7">{cases[0].body}</p><span className="mt-4 inline-block underline">View the playbook</span></div></Link>
        <div className="mt-6 grid gap-6 md:grid-cols-3">{cases.slice(1).map(c => <Link key={c.slug} href={`/use-cases/${c.slug}`} className="flex flex-col border border-ink p-6 transition hover:bg-white"><div className="eyebrow">{c.team}</div><h3 className="mt-3 font-bold">{c.title}</h3><p className="mt-3 text-sm leading-7 text-mute">{c.body}</p></Link>)}</div>
      </section>
      <Consolidate />
      <Closing />
    </Shell>
  );
}
