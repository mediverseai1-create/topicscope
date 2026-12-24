"use client";
import { useEffect, useState } from "react";
import { supabaseBrowser } from "@/lib/supabase/client";
export default function Settings() {
  const sb = supabaseBrowser();
  const [name, setName] = useState(""); const [brand, setBrand] = useState(""); const [comps, setComps] = useState(""); const [msg, setMsg] = useState("");
  useEffect(() => { (async () => { const { data: { user } } = await sb.auth.getUser(); const { data } = await sb.from("profiles").select("*").eq("id", user!.id).single();
    if (data) { setName(data.full_name ?? ""); setBrand(data.brand_name ?? ""); setComps((data.competitors ?? []).join(", ")); } })(); }, []);
  async function save(e: React.FormEvent) { e.preventDefault(); const { data: { user } } = await sb.auth.getUser();
    const { error } = await sb.from("profiles").update({ full_name: name, brand_name: brand, competitors: comps.split(",").map(s => s.trim()).filter(Boolean) }).eq("id", user!.id);
    setMsg(error ? error.message : "Saved."); }
  return (<div><h1 className="h-display text-3xl">Settings</h1>
    <form onSubmit={save} className="mt-6 max-w-lg space-y-4"><input className="field" placeholder="Your name" value={name} onChange={e => setName(e.target.value)} />
      <input className="field" placeholder="Your brand name (used for mention detection)" value={brand} onChange={e => setBrand(e.target.value)} />
      <input className="field" placeholder="Competitors, comma-separated" value={comps} onChange={e => setComps(e.target.value)} />
      <button className="btn btn-dark">Save</button>{msg && <p className="text-sm">{msg}</p>}</form></div>);
}
