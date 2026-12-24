// Tries the configured model, then a lighter fallback when the first is rate limited or unavailable.
export async function gemini(prompt: string, json = false): Promise<string> {
  const key = process.env.GEMINI_API_KEY;
  if (!key) { console.error("GEMINI_API_KEY is missing"); throw new Error("AI analysis is temporarily unavailable. You were not charged."); }
  const models = [...new Set([process.env.GEMINI_MODEL || "gemini-3.5-flash", process.env.GEMINI_FALLBACK_MODEL || "gemini-3.5-flash-lite"])];
  const text = json ? prompt : `${prompt}\n\nStyle: do not use emojis or em dashes.`;
  let status = 0;
  // The last model gets a second attempt, which covers brief overloads (503).
  for (const [i, model] of [...models, models[models.length - 1]].entries()) {
    if (i === models.length) { if (status !== 503) break; await new Promise(r => setTimeout(r, 3000)); }
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: "POST", headers: { "Content-Type": "application/json", "x-goog-api-key": key }, signal: AbortSignal.timeout(60000),
      body: JSON.stringify({ contents: [{ parts: [{ text }] }], generationConfig: json ? { responseMimeType: "application/json" } : {} }),
    }).catch(() => null);
    status = res?.status ?? 0;
    if (!res?.ok) { console.error(`Gemini ${model} returned ${status}`); continue; }
    const out = (await res.json())?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (out) return (out as string).replace(/\s*\u2014\s*/g, ", ").replace(/\p{Extended_Pictographic}/gu, "");
  }
  throw new Error(status === 429 ? "AI capacity is fully used right now. Try again shortly. You were not charged." : "The AI service did not respond. Try again. You were not charged.");
}
