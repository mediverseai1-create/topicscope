import Link from "next/link";
import { supabaseServer } from "@/lib/supabase/server";
export const metadata = { title: "Overview" };
export default async function Overview() {
  const sb = await supabaseServer();
  const count = async (t: string) => (await sb.from(t).select("*", { count: "exact", head: true })).count ?? 0;
  const [runs, prompts, drafts, pages] = await Promise.all([count("discovery_runs"), count("tracked_prompts"), count("drafts"), count("monitored_pages")]);
  const { data: checks } = await sb.from("prompt_checks").select("brand_mentioned").order("created_at", { ascending: false }).limit(50);
  const rate = checks?.length ? Math.round(100 * checks.filter(c => c.brand_mentioned).length / checks.length) : null;
  const tiles: [string, number, string][] = [["Discovery runs", runs, "/app/discover"], ["Tracked prompts", prompts, "/app/track"], ["Drafts", drafts, "/app/write"], ["Monitored pages", pages, "/app/monitor"]];
  return (<div>
    <h1 className="h-display text-3xl">Overview</h1>
    <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{tiles.map(([l,n,h]) => <Link key={l} href={h} className="card p-5 hover:border-ink"><div className="text-sm text-mute">{l}</div><div className="mt-2 text-4xl font-bold">{n}</div></Link>)}</div>
    <div className="card mt-6 p-6"><div className="text-sm text-mute">Mention rate (last {checks?.length ?? 0} checks)</div><div className="mt-2 text-4xl font-bold">{rate === null ? "No checks yet" : `${rate}%`}</div></div>
    {runs + prompts + drafts + pages === 0 && <p className="mt-8">New workspace. Start by <Link className="underline" href="/app/settings">setting your brand</Link>, then <Link className="underline" href="/app/discover">discover topics</Link>.</p>}
  </div>);
}
