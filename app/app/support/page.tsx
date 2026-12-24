import ContactForm from "@/components/ContactForm";
import { supabaseServer } from "@/lib/supabase/server";
export const metadata = { title: "Support" };
export default async function Page() {
  const sb = await supabaseServer(); const { data: { user } } = await sb.auth.getUser();
  return <div className="max-w-xl"><h1 className="h-display text-3xl">Support</h1><p className="mb-6 mt-4 text-sm">Billing, data and product questions. Replies are sent to your account email.</p><ContactForm email={user?.email ?? ""} /></div>;
}
