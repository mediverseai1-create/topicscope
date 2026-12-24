"use client";
import { useState } from "react";
import { post } from "@/lib/api";
export default function ContactForm() {
  const [f, setF] = useState({ name: "", email: "", message: "" }); const [s, setS] = useState<"idle"|"ok"|string>("idle");
  async function go(e: React.FormEvent) { e.preventDefault(); try { await post("/api/contact", f); setS("ok"); } catch (e: any) { setS(e.message); } }
  if (s === "ok") return <p className="card p-6">Thanks. Your message has been received.</p>;
  return (<form onSubmit={go} className="space-y-4"><input className="field" placeholder="Name" value={f.name} onChange={e => setF({ ...f, name: e.target.value })} />
    <input className="field" type="email" placeholder="Email" required value={f.email} onChange={e => setF({ ...f, email: e.target.value })} />
    <textarea className="field h-40" placeholder="How can we help?" required value={f.message} onChange={e => setF({ ...f, message: e.target.value })} />
    {s !== "idle" && <p className="text-sm text-red-700">{s}</p>}<button className="btn btn-dark">Send message</button></form>);
}
