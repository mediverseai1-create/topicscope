import Link from "next/link";
import Logo from "@/components/Logo";
import { redirect } from "next/navigation";
import { supabaseServer } from "@/lib/supabase/server";
import { planById } from "@/lib/plans";

const items = [["Overview","/app"],["Discover","/app/discover"],["Track","/app/track"],["Write","/app/write"],["Monitor","/app/monitor"],["Billing","/app/billing"],["Settings","/app/settings"],["Support","/app/support"]];
export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const sb = await supabaseServer();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) redirect("/login");
  const { data: p } = await sb.from("profiles").select("*").eq("id", user.id).single();
  const plan = planById(p?.plan ?? "free");
  return (
    <div className="min-h-screen md:flex">
      <aside className="border-b border-ink md:min-h-screen md:w-60 md:border-b-0 md:border-r">
        <div className="p-5"><Logo className="text-xl" /></div>
        <nav className="flex flex-wrap gap-1 px-3 md:block">{items.map(([l,h]) => <Link key={h} href={h} className="block px-3 py-2 font-medium hover:bg-ink hover:text-white">{l}</Link>)}</nav>
        <form action="/auth/signout" method="post" className="px-6 py-3 md:hidden"><button className="text-sm underline">Sign out</button></form>
        <div className="hidden p-5 text-xs text-mute md:block">
          <div className="font-bold uppercase text-ink">{plan.name} plan</div>
          <div>{p?.credits_used ?? 0} / {plan.credits} credits</div>
          <div className="mt-1 truncate">{user.email}</div>
          <form action="/auth/signout" method="post"><button className="mt-3 underline">Sign out</button></form>
        </div>
      </aside>
      <div className="flex-1 p-5 md:p-10">{children}</div>
    </div>
  );
}
