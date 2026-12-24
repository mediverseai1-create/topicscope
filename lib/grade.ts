// Coverage = share of brief terms that appear in the text. Measures coverage only.
export function coverage(body: string, brief: { entities?: string[]; headings?: string[] } | null) {
  const terms = [...new Set([...(brief?.entities ?? []), ...(brief?.headings ?? [])].map(t => String(t).trim()).filter(Boolean))];
  const text = body.toLowerCase();
  const missing = terms.filter(t => !text.includes(t.toLowerCase()));
  const score = terms.length ? Math.round(100 * (terms.length - missing.length) / terms.length) : 0;
  const grade = score >= 95 ? "A++" : score >= 88 ? "A+" : score >= 80 ? "A" : score >= 65 ? "B" : score >= 50 ? "C" : score >= 35 ? "D" : "F";
  return { score, grade, missing };
}
