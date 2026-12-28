import fs from 'node:fs';
const S = JSON.parse(fs.readFileSync('/tmp/audit-strings.json', 'utf8'));
const clean = (s) => s.replace(/<span class="say">[\s\S]*?<\/span>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const seen = new Set();
const out = [];
for (const s of S) {
  const t = clean(s.text);
  if (!/(gusta|gustan|encanta|encantan|también|tampoco)/i.test(t)) continue;
  if (seen.has(t)) continue;
  seen.add(t);
  if (/^(me|te|le|nos|os|les)$/i.test(t)) continue;
  out.push(`${s.slug} ${t}`);
}
console.log('=== GUSTAR / TAMBIEN ===');
console.log(out.join('\n'));
const seen2 = new Set();
const out2 = [];
for (const s of S) {
  const t = clean(s.text);
  if (!/(veinti|dieci|cient|mil|euros|grados|años)/i.test(t)) continue;
  if (seen2.has(t)) continue;
  seen2.add(t);
  out2.push(`${s.slug} ${t}`);
}
console.log('\n=== NUMBERS ===');
console.log(out2.join('\n'));
