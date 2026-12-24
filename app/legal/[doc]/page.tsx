import { notFound } from "next/navigation"; import Shell from "@/components/Shell";
const docs: Record<string, [string, string[]]> = {
  privacy: ["Privacy policy", ["We store your account details and the workspace data you create so the product can work. We do not sell personal data.", "Prompts and topics you submit are sent to our AI provider to produce results. Do not submit confidential information you would not share with a processor.", "You may request deletion of your account and data by contacting us."]],
  terms: ["Terms of service", ["TopicScope is provided as is. AI outputs may contain errors and must be reviewed before publication.", "Paid plans are billed through our payment provider and activated after payment is confirmed.", "You are responsible for the content you publish."]],
};
export default async function Page({ params }: { params: Promise<{ doc: string }> }) {
  const { doc } = await params; const d = docs[doc]; if (!d) notFound();
  return <Shell><article className="mx-auto max-w-2xl px-5 pt-20"><h1 className="h-display text-4xl">{d[0]}</h1>{d[1].map((t, i) => <p key={i} className="mt-6 leading-8">{t}</p>)}<p className="mt-10 text-xs text-mute">Draft text: have counsel review before launch.</p></article></Shell>;
}
