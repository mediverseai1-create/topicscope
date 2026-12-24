import Link from "next/link"; import Shell from "@/components/Shell";
export const metadata = { title: "Careers" };
export default function Page() { return <Shell><section className="wrap py-16"><h1 className="h1">Careers</h1><p className="mt-8 max-w-2xl text-lg leading-8">We have no open roles listed at the moment. If you care about clear writing and honest measurement, you are welcome to introduce yourself.</p><Link href="/contact" className="btn btn-dark mt-9">Get in touch</Link></section></Shell>; }
