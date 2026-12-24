import Shell from "@/components/Shell"; import Link from "next/link";
export default function NotFound() { return <Shell><section className="wrap py-24"><h1 className="h1">Page not found</h1><p className="mt-6">The address does not match any page on TopicScope. <Link href="/" className="underline">Return to the homepage</Link>.</p></section></Shell>; }
