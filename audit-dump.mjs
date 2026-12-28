import fs from 'node:fs';
const S = JSON.parse(fs.readFileSync('/tmp/audit-strings.json', 'utf8'));
const clean = (s) => s.replace(/<span class="say">[\s\S]*?<\/span>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const want = process.argv[2];
const seen = new Set();
for (const s of S) {
  if (s.slug !== want) continue;
  const t = clean(s.text);
  if (!t || seen.has(t)) continue;
  seen.add(t);
  console.log(`${s.kind.padEnd(9)} ${t}`);
}
