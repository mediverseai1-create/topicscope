"use client";
import Link from "next/link";
import Logo from "./Logo";
import { useState } from "react";

const nav = [["Discover","/discover"],["Track","/track"],["Write","/write"],["Monitor","/monitor"]] as const;
const resources = [["Blog","/resources"],["Use cases","/use-cases"],["Walkthroughs","/walkthroughs"],["Support","/support"],["Integrations","/integrations"]] as const;

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [res, setRes] = useState(false);
  return (
    <header className="sticky top-0 z-40 bg-paper/95 backdrop-blur">
      <div className="wrap">
        <div className="flex h-[82px] items-center justify-between border-b border-ink">
          <div className="flex items-center gap-8">
            <Logo />
            <nav className="hidden items-center gap-5 xl:gap-7 xl:flex">
              {nav.map(([l,h]) => <Link key={h} href={h} className="font-medium hover:underline underline-offset-4">{l}</Link>)}
              <span className="text-line">|</span>
              <Link href="/pricing" className="font-medium hover:underline underline-offset-4">Pricing</Link>
              <div className="relative" onMouseEnter={() => setRes(true)} onMouseLeave={() => setRes(false)}>
                <button className="flex items-center gap-1 font-medium" aria-haspopup="true" aria-expanded={res}>Resources <svg viewBox="0 0 10 6" className="h-1.5 w-2.5" aria-hidden><path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg></button>
                {res && (
                  <div className="absolute left-0 top-full w-48 border border-ink bg-paper py-2 shadow-lg">
                    {resources.map(([l,h]) => <Link key={l} href={h} className="block px-4 py-2 hover:bg-ink hover:text-white">{l}</Link>)}
                  </div>
                )}
              </div>
            </nav>
          </div>
          <div className="hidden items-center gap-4 xl:flex">
            <Link href="/login" className="btn btn-light">Sign in</Link>
            <Link href="/signup" className="btn btn-dark">Sign up</Link>
          </div>
          <button className="xl:hidden border border-ink px-3 py-2 text-sm font-bold" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}><svg viewBox="0 0 20 14" className="h-4 w-5" aria-hidden><path d={open ? "M3 1l14 12M17 1L3 13" : "M0 1h20M0 7h20M0 13h20"} stroke="currentColor" strokeWidth="2" /></svg></button>
        </div>
        {open && (
          <div className="flex flex-col gap-1 border-b border-ink py-4 xl:hidden">
            {[...nav, ["Pricing","/pricing"], ...resources].map(([l,h]) => <Link key={l} href={h} onClick={() => setOpen(false)} className="py-2 font-medium">{l}</Link>)}
            <div className="mt-3 flex gap-3"><Link href="/login" className="btn btn-light flex-1">Sign in</Link><Link href="/signup" className="btn btn-dark flex-1">Sign up</Link></div>
          </div>
        )}
      </div>
    </header>
  );
}
