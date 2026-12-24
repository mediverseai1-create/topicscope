import Link from "next/link";
import Logo from "./Logo";
const cols = [
  ["Platform", [["Discover","/discover"],["Track","/track"],["Write","/write"],["Monitor","/monitor"],["Pricing","/pricing"]]],
  ["Resources", [["Blog","/resources"],["Use cases","/use-cases"],["Walkthroughs","/walkthroughs"],["Support","/support"],["Integrations","/integrations"]]],
  ["Company", [["About","/about"],["Terms of service","/legal/terms"],["Privacy","/legal/privacy"]]],
] as const;
export default function SiteFooter() {
  return (
    <footer className="bg-ink text-white">
      <div className="wrap py-16">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-[2fr_1fr_1fr_1fr]">
          <div className="col-span-2 md:col-span-1"><Logo className="text-4xl" /></div>
          {cols.map(([t, links]) => <div key={t}><div className="mb-5 text-xs uppercase text-white/70">{t}</div><ul className="space-y-3 text-sm">{links.map(([l,h]) => <li key={l}><Link href={h} className="hover:underline">{l}</Link></li>)}</ul></div>)}
        </div>
        <div className="mt-14 border-t border-white/40 pt-6 text-center text-xs">© {new Date().getFullYear()} TopicScope. All rights reserved.</div>
      </div>
    </footer>
  );
}
