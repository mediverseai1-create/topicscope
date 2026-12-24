"use client";
import { useState } from "react";
import { post } from "@/lib/api";
export default function ContactForm({ email }: { email: string }) {
  const [message, setMessage] = useState(""); const [state, setState] = useState(""); const [busy, setBusy] = useState(false);
  async function go(e: React.FormEvent) { e.preventDefault(); setBusy(true); try { await post("/api/contact", { email, message }); setState("ok"); } catch (e) { setState(e instanceof Error ? e.message : "Could not send."); } setBusy(false); }
  if (state === "ok") return <p className="card p-6">Your message has been received.</p>;
  return <form onSubmit={go} className="space-y-4"><textarea className="field h-40" aria-label="Message" placeholder="Describe the question or issue" required minLength={5} value={message} onChange={e => setMessage(e.target.value)} />
    {state && <p className="text-sm text-red-700">{state}</p>}<button className="btn btn-dark" disabled={busy}>{busy ? "Sending" : "Send message"}</button></form>;
}
