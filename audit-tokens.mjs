import fs from 'node:fs';
import path from 'node:path';

const dir = 'content/lessons';
const files = fs.readdirSync(dir).filter((f) => /^u\d+\.mjs$/.test(f)).sort();

const strings = []; // {lesson, kind, text}
for (const f of files) {
  const src = fs.readFileSync(path.join(dir, f), 'utf8');
  // split per lesson by slug
  const parts = src.split(/slug: '/).slice(1);
  for (const p of parts) {
    const slug = p.slice(0, 2);
    // vocab es
    for (const m of p.matchAll(/\{ es: '((?:[^'\\]|\\.)*)'/g)) strings.push({ slug, kind: 'vocab', text: m[1] });
    // examples pairs: [ 'spanish', 'english' ]
    for (const m of p.matchAll(/\[\s*'((?:[^'\\]|\\.)*)'\s*,\s*'/g)) strings.push({ slug, kind: 'example', text: m[1] });
    // dialogue es
    for (const m of p.matchAll(/\{ who: '[^']*', es: '((?:[^'\\]|\\.)*)'/g)) strings.push({ slug, kind: 'dialogue', text: m[1] });
    // table rows: capture whole row arrays, then take cells
    for (const m of p.matchAll(/rows: \[([\s\S]*?)\n\s*\]/g)) {
      for (const c of m[1].matchAll(/'((?:[^'\\]|\\.)*)'/g)) strings.push({ slug, kind: 'table', text: c[1] });
    }
    // exercise q / opts / answers / explanations
    for (const m of p.matchAll(/q: '((?:[^'\\]|\\.)*)'/g)) strings.push({ slug, kind: 'ex-q', text: m[1] });
    for (const m of p.matchAll(/opts: \[([^\]]*)\]/g)) {
      for (const c of m[1].matchAll(/'((?:[^'\\]|\\.)*)'/g)) strings.push({ slug, kind: 'ex-opt', text: c[1] });
    }
    for (const m of p.matchAll(/a: \[([^\]]*)\]/g)) {
      for (const c of m[1].matchAll(/'((?:[^'\\]|\\.)*)'/g)) strings.push({ slug, kind: 'ex-answer', text: c[1] });
    }
    for (const m of p.matchAll(/e: '((?:[^'\\]|\\.)*)'/g)) strings.push({ slug, kind: 'ex-why', text: m[1] });
    for (const m of p.matchAll(/speak: '((?:[^'\\]|\\.)*)'/g)) strings.push({ slug, kind: 'speak', text: m[1] });
  }
}

// strip html tags and say-spans
const clean = (s) => s.replace(/<span class="say">[\s\S]*?<\/span>/g, ' ').replace(/<[^>]+>/g, ' ');

const tokens = new Map(); // token -> Set(slug)
for (const s of strings) {
  const t = clean(s.text);
  for (const w of t.match(/[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+/g) || []) {
    const k = w;
    if (!tokens.has(k)) tokens.set(k, new Set());
    tokens.get(k).add(s.slug);
  }
}

const es = new Set();
const en = new Set();
const load = (url, set) => fetch(url).then((r) => r.text()).then((t) => {
  for (const line of t.split('\n')) {
    const w = line.split(' ')[0].split('\t')[0].trim().toLowerCase();
    if (w) set.add(w);
  }
});

await load('https://raw.githubusercontent.com/hermitdave/FrequencyWords/master/content/2018/es/es_50k.txt', es);
await load('https://raw.githubusercontent.com/dwyl/english-words/master/words_alpha.txt', en);
// crude English inflections that the list may miss
const enExtra = ['does', 'goes', 'is', 'are', 'was', 'were', 'has', 'have', 'had', 'its', "it's", 'do', 'did'];
enExtra.forEach((w) => en.add(w));

const flag = [];
for (const [w, slugs] of tokens) {
  const lw = w.toLowerCase();
  if (es.has(lw) || en.has(lw)) continue;
  // try without accents (English words like café) and plural/s
  const stripped = lw.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  if (en.has(stripped) || es.has(stripped)) continue;
  flag.push({ w, slugs: [...slugs].sort().join(',') });
}
flag.sort((a, b) => a.slugs.localeCompare(b.slugs) || a.w.localeCompare(b.w));
console.log(`strings: ${strings.length}, distinct tokens: ${tokens.size}, flagged: ${flag.length}`);
console.log(flag.map((f) => `${f.slugs}  ${f.w}`).join('\n'));
fs.writeFileSync('/tmp/audit-flagged.txt', flag.map((f) => `${f.slugs}\t${f.w}`).join('\n'));
fs.writeFileSync('/tmp/audit-strings.json', JSON.stringify(strings, null, 1));
