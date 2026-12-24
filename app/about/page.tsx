import Link from "next/link"; import Shell from "@/components/Shell";
export const metadata = { title: "About" };
export default function Page() { return <Shell><section className="mx-auto max-w-3xl px-5 pt-20"><h1 className="h-display text-4xl sm:text-6xl">About TopicScope</h1>
  <p className="mt-8 leading-8">Buyers now ask AI for a shortlist before they visit a website. TopicScope is the AI-native platform that lets B2B teams see those answers, act on the gaps and measure the result, from first question to published page.</p>
  <p className="mt-4 leading-8">Our standard is evidence: mention detection runs on real model responses with transparent matching, and every prediction is labeled as one.</p>
  <Link href="/signup" className="btn btn-dark mt-8">Create account</Link></section></Shell>; }
