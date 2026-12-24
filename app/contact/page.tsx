import Shell from "@/components/Shell"; import ContactForm from "@/components/ContactForm";
export const metadata = { title: "Contact" };
export default function Page() { return <Shell><section className="mx-auto max-w-2xl px-5 pt-20"><h1 className="h-display text-4xl sm:text-6xl">Contact</h1><p className="mb-10 mt-6">Questions about plans, billing or the product? Send a message and we will reply by email.</p><ContactForm /></section></Shell>; }
