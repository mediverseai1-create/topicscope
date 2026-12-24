import Link from "next/link";
const cols = [
  ["Product", [["Discover","/discover"],["Track","/track"],["Write","/write"],["Monitor","/monitor"],["Integrations","/integrations"]]],
  ["Site", [["Pricing","/pricing"],["Use cases","/use-cases"],["About","/about"]]],
  ["Resources", [["Blog","/resources"],["Walkthroughs","/walkthroughs"],["Support","/support"]]],
  ["Company", [["Careers","/careers"],["Terms of service","/legal/terms"],["Privacy","/legal/privacy"],["Contact us","/contact"]]],
] as const;
export default function SiteFooter() {
  return (
    <footer className="bg-ink text-white">
      <div className="wrap py-20">
        <div className="grid grid-cols-2 gap-10 lg:grid-cols-[3fr_1fr_1fr_1fr_1fr]">
          <div className="col-span-2 self-center text-5xl font-bold tracking-tighter lg:col-span-1">topicscope</div>
          {cols.map(([t, links]) => <div key={t}><div className="mb-5 text-xs uppercase text-white/70">{t}</div><ul className="space-y-4 text-sm">{links.map(([l,h]) => <li key={l}><Link href={h} className="hover:underline">{l}</Link></li>)}</ul></div>)}
        </div>
        <div className="mt-16 border-t border-white/40 pt-6 text-center text-xs">© {new Date().getFullYear()} TopicScope. All rights reserved.</div>
      </div>
    </footer>
  );
}
