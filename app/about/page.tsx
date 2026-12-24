import Link from "next/link"; import Shell from "@/components/Shell";
export const metadata = { title: "About" };
export default function Page() { return <Shell><section className="mx-auto max-w-3xl px-5 pt-20"><h1 className="h-display text-4xl sm:text-6xl">About TopicScope</h1>
  <p className="mt-8 leading-8">Content teams juggle a keyword tool, a prompt tracker, a writing tool and a spreadsheet. We built TopicScope so the path from a buyer's question to a published, monitored page lives in one workspace.</p>
  <p className="mt-4 leading-8">We believe visibility is earned by answering real questions well, and that you should be able to check whether it worked. That is why mention detection is deterministic and every AI output is labelled as such.</p>
  <Link href="/signup" className="btn btn-dark mt-8">Start for free</Link></section></Shell>; }
