import Link from "next/link";
const cols = [
  ["Product", [["Discover","/discover"],["Track","/track"],["Write","/write"],["Monitor","/monitor"],["Pricing","/pricing"]]],
  ["Resources", [["Blog","/resources"],["Guides","/resources#guides"],["Contact","/contact"]]],
  ["Company", [["About","/about"],["Privacy","/legal/privacy"],["Terms","/legal/terms"]]],
  ["Account", [["Sign in","/login"],["Start for free","/signup"],["Reset password","/forgot-password"]]],
] as const;
export default function SiteFooter() {
  return (
    <footer className="mt-32 border-t border-ink">
      <div className="mx-auto grid max-w-[1400px] gap-10 px-5 py-16 md:grid-cols-5 md:px-10">
        <div className="md:col-span-1"><div className="text-2xl font-bold">topicscope</div><p className="mt-3 text-sm text-mute">One workspace for finding the questions, tracking the answers and writing the pages that win them.</p></div>
        {cols.map(([t, links]) => (
          <div key={t}><div className="mb-4 text-sm font-bold uppercase">{t}</div>
            <ul className="space-y-2 text-sm">{links.map(([l,h]) => <li key={l}><Link href={h} className="hover:underline">{l}</Link></li>)}</ul></div>
        ))}
      </div>
      <div className="border-t border-line py-6 text-center text-xs text-mute">© {new Date().getFullYear()} TopicScope. All rights reserved.</div>
    </footer>
  );
}
