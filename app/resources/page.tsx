import Shell from "@/components/Shell"; import BlogList from "@/components/BlogList";
export const metadata = { title: "Blog" };
export default function Page() { return <Shell><section className="wrap pt-16"><h1 className="h1">TopicScope blog</h1><BlogList /></section></Shell>; }
