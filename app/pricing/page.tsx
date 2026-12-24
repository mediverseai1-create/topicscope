import Link from "next/link";
import Shell from "@/components/Shell";
import { Closing } from "@/components/Sections";
import { plans } from "@/lib/plans";
export const metadata = { title: "Plans & pricing" };
const table: [string, string, string, string][] = [["Monthly AI credits","20","300","1,500"],["Topic discovery (1 credit)","Included","Included","Included"],["Prompt checks (1 credit)","Included","Included","Included"],["AI drafts (5 credits)","Included","Included","Included"],["Coverage grade","Included","Included","Included"],["Page monitoring","Included","Included","Included"],["CSV export","Included","Included","Included"]];
const included: [string,string][] = [["Prompt tracking","Follow specific questions and see whether you are named."],["Full answers","Read every response behind a result."],["Intent labels","Know what each asker wants."],["Coverage grade","See missing terms before publishing."],["Private data","Row-level security keeps workspaces separate."],["Exports","Your lists and history travel with you."],["Monthly billing","No long contract."],["Change plans","Move up or down as needs change."]];
const faq: [string,string][] = [["Can I cancel at any time?","Yes. Monthly plans have no minimum term."],["How do I pay?","By card through Stripe checkout."],["When is my plan activated?","Once we confirm the payment, normally within one business day."],["What happens when credits run out?","AI actions pause until the next month or an upgrade. Your data stays available."]];
export default function Pricing() {
  return (
    <Shell>
      <section className="wrap pt-16">
        <h1 className="h1">Plans &amp; pricing</h1>
        <p className="mt-8 max-w-2xl text-lg leading-8">Put AI to work on search and answer-engine visibility at a predictable monthly cost. No contracts and no hidden fees.</p>
        <div className="mt-16 grid gap-10 md:grid-cols-3">{plans.map(p => (
          <div key={p.id} className="flex flex-col border border-ink p-6"><h2 className="font-bold uppercase">{p.name}</h2><p className="mt-3 min-h-14 leading-6">{p.blurb}</p>
            <div className="mt-8 text-6xl font-bold">{p.price}<span className="text-base font-normal">{p.period}</span></div>
            <Link href={p.link ? `/signup?plan=${p.id}` : "/signup"} className="btn btn-dark mt-8 !py-4">Sign up</Link>
            <ul className="mt-8 space-y-3 text-sm">{p.features.map(f => <li key={f}>{f}</li>)}</ul></div>))}</div>
      </section>
      <section className="wrap py-24"><h2 className="h2">Compare plans</h2><div className="mt-8 overflow-x-auto"><table className="w-full min-w-[560px] text-sm"><thead><tr className="border-b border-ink text-left uppercase"><th className="py-3"></th>{plans.map(p => <th key={p.id}>{p.name}</th>)}</tr></thead><tbody>{table.map(r => <tr key={r[0]} className="border-b border-line">{r.map((c,i) => <td key={i} className="py-3 pr-4">{c}</td>)}</tr>)}</tbody></table></div></section>
      <section className="wrap"><h2 className="h2">Every plan includes</h2><p className="mt-4">The essentials are not sold as extras.</p><div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">{included.map(([t,d]) => <div key={t} className="border-t border-ink pt-4"><h3 className="font-bold">{t}</h3><p className="mt-2 text-sm leading-6 text-mute">{d}</p></div>)}</div></section>
      <section className="wrap pt-24"><h2 className="h2">Common questions</h2><div className="mt-6 max-w-3xl">{faq.map(([q,a]) => <details key={q} className="border-b border-line py-4"><summary className="cursor-pointer font-bold">{q}</summary><p className="mt-3 text-mute">{a}</p></details>)}</div></section>
      <Closing />
    </Shell>
  );
}
