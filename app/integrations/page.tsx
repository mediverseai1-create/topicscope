import Link from "next/link"; import Shell from "@/components/Shell"; import { Closing } from "@/components/Sections";
export const metadata = { title: "Integrations" };
const live = [["Google Gemini","Powers discovery, prompt checks, briefs and drafts."],["Stripe","Secure card checkout for paid plans."],["CSV export","Take queries, results and page history into any spreadsheet."],["Markdown","Move drafts into your editor or CMS."]];
const planned = ["ChatGPT tracking","Claude tracking","Google Search Console","Google Docs","Microsoft Word","WordPress"];
export default function Page() { return <Shell>
  <section className="wrap pt-16"><h1 className="h1">Fits into the way you already work</h1><p className="mt-8 max-w-3xl text-lg leading-8">What is connected today, and what is not yet. We would rather list an integration as planned than pretend.</p><Link href="/signup" className="btn btn-dark mt-9">Start for free</Link></section>
  <section className="wrap py-20"><h2 className="h2">Available now</h2><div className="mt-10 grid gap-6 md:grid-cols-2">{live.map(([t,d]) => <div key={t} className="border border-ink p-6"><h3 className="text-lg font-bold">{t}</h3><p className="mt-3 text-sm leading-6 text-mute">{d}</p></div>)}</div></section>
  <section className="wrap"><h2 className="h2">Planned, not available yet</h2><div className="mt-8 grid gap-4 sm:grid-cols-3">{planned.map(t => <div key={t} className="border border-dashed border-mute p-5 text-mute">{t}</div>)}</div><Link href="/contact" className="mt-8 inline-block underline">Tell us which one you need →</Link></section>
  <Closing /></Shell>; }
