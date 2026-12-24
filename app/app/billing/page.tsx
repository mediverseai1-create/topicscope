import { redirect } from "next/navigation";
import { supabaseServer } from "@/lib/supabase/server";
import { plans, planById } from "@/lib/plans";
export const metadata = { title: "Billing" };
export default async function Billing({ searchParams }: { searchParams: Promise<{ plan?: string }> }) {
  const wanted = (await searchParams).plan;
  const sb = await supabaseServer();
  const { data: { user } } = await sb.auth.getUser();
  const { data: p } = await sb.from("profiles").select("*").eq("id", user!.id).single();
  const { data: pays } = await sb.from("payment_events").select("*").order("created_at", { ascending: false });
  const cur = planById(p?.plan ?? "free");
  const target = plans.find(x => x.id === wanted && x.link && x.id !== cur.id);
  if (target) redirect(`${target.link}?prefilled_email=${encodeURIComponent(user!.email ?? "")}`);
  return (<div>
    <h1 className="h-display text-3xl">Billing</h1>
    <div className="card mt-6 max-w-xl p-6"><div className="text-sm text-mute">Current plan</div><div className="text-3xl font-bold">{cur.name}</div>
      <div className="mt-2 text-sm">{p?.credits_used ?? 0} of {cur.credits} credits used this month</div>
      <div className="mt-3 h-2 bg-line"><div className="h-2 bg-accent" style={{ width: `${Math.min(100, 100 * (p?.credits_used ?? 0) / cur.credits)}%` }} /></div></div>
    <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">{plans.filter(x => x.link).map(x => (
      <div key={x.id} className="card p-5"><div className="font-bold uppercase">{x.name}</div><div className="mt-2 text-3xl font-bold">{x.price}</div>
        {cur.id === x.id ? <div className="mt-4 text-sm font-bold">Your current plan</div> :
          <a className="btn btn-dark mt-4" href={`${x.link}?prefilled_email=${encodeURIComponent(user!.email ?? "")}`} target="_blank" rel="noreferrer">Upgrade to {x.name}</a>}</div>))}</div>
    <p className="mt-6 max-w-xl text-sm text-mute">After you pay, your plan is activated once the payment is confirmed on our side. Returning from checkout alone does not unlock a plan. Activation normally follows within one business day.</p>
    {pays && pays.length > 0 && <ul className="mt-6 text-sm">{pays.map(x => <li key={x.id}>{new Date(x.created_at).toLocaleDateString()} — activated {x.plan}</li>)}</ul>}
  </div>);
}
