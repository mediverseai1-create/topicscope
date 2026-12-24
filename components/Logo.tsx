import Link from "next/link";
export default function Logo({ className = "text-2xl" }: { className?: string }) {
  return (
    <Link href="/" className={`inline-flex items-center gap-2 font-bold tracking-tighter ${className}`}>
      <svg viewBox="0 0 32 32" className="h-[1em] w-[1em]" aria-hidden><rect width="32" height="32" fill="#0B0B0A" /><circle cx="14" cy="14" r="7" fill="none" stroke="#FAFAF8" strokeWidth="3" /><path d="M19 19l7 7" stroke="#4A6FD0" strokeWidth="4" /></svg>
      topicscope
    </Link>
  );
}
