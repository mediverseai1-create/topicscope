export async function gemini(prompt: string, json = false): Promise<string> {
  const key = process.env.GEMINI_API_KEY;
  if (!key) throw new Error("GEMINI_API_KEY is not configured on the server.");
  const model = process.env.GEMINI_MODEL || "gemini-3.5-flash";
  let res!: Response;
  for (let attempt = 0; attempt < 3; attempt++) {
    res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: "POST", headers: { "Content-Type": "application/json", "x-goog-api-key": key },
      body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: json ? { responseMimeType: "application/json" } : {} }),
    });
    if (res.status !== 429 && res.status !== 503) break;
    if (attempt < 2) await new Promise(r => setTimeout(r, 4000 * (attempt + 1)));
  }
  if (res.status === 429) throw new Error("The AI service is at its rate limit. Wait a minute and try again. You were not charged.");
  if (!res.ok) throw new Error(`AI provider error (${res.status})`);
  const data = await res.json();
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) throw new Error("AI provider returned no content.");
  return text;
}
