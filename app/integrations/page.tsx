import Link from "next/link"; import Shell from "@/components/Shell"; import { Closing } from "@/components/Sections";
export const metadata = { title: "Integrations" };
const live = [["Google Gemini","Powers discovery, prompt checks, briefs and drafts."],["Stripe","Secure card checkout for paid plans."],["CSV export","Take queries, results and page history into any spreadsheet."],["Markdown","Move drafts into your editor or CMS."]];
export default function Page() { return <Shell>
  <section className="wrap pt-16"><h1 className="h1">Connected to your content operation</h1><p className="mt-8 max-w-3xl text-lg leading-8">AI analysis, secure billing and clean exports that drop into the reporting and publishing systems your team runs.</p><Link href="/signup" className="btn btn-dark mt-9">Create account</Link></section>
  <section className="wrap py-20"><h2 className="h2">Integrations</h2><div className="mt-10 grid gap-6 md:grid-cols-2">{live.map(([t,d]) => <div key={t} className="border border-ink p-6"><h3 className="text-lg font-bold">{t}</h3><p className="mt-3 text-sm leading-6 text-mute">{d}</p></div>)}</div></section>
  <Closing /></Shell>; }
