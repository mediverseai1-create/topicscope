// Copy and link audit. Usage: node scripts/audit.mjs http://localhost:3417
const BASE = process.argv[2] ?? "http://localhost:3417";
const seen = new Set(), queue = ["/", "/signup", "/login", "/forgot-password"], problems = [], buttons = new Set();
const banned = /\p{Extended_Pictographic}|\u2014|\u2013|✓|revolutioni|game.chang|cutting.edge|lorem|coming soon|TODO|not configured|request (a )?demo|contact sales|learn more|for you\b|your life|personal\b|easy way|a simple/giu;
while (queue.length) {
  const path = queue.shift(); if (seen.has(path)) continue; seen.add(path);
  const r = await fetch(BASE + path, { redirect: "follow" });
  if (!r.ok) { problems.push(`${r.status} ${path}`); continue; }
  const html = (await r.text()).replace(/<script[\s\S]*?<\/script>/g, "");
  for (const m of html.replace(/<style[\s\S]*?<\/style>/g, "").matchAll(banned)) if (m[0] !== "©") problems.push(`${path}: "${m[0]}"`);
  for (const m of html.matchAll(/<(a|button)\b[^>]*class="[^"]*\bbtn\b[^"]*"[^>]*>([\s\S]*?)<\/\1>/g)) buttons.add(m[2].replace(/<[^>]*>/g, "").trim());
  for (const m of html.matchAll(/<a\b[^>]*href="(\/[^"#?]*)/g)) if (!m[1].startsWith("/_next")) queue.push(m[1]);
}
console.log("pages:", seen.size, [...seen].join(" "));
console.log("button labels:", [...buttons].join(" | "));
console.log(problems.length ? [...new Set(problems)].join("\n") : "no problems");
