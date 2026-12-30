import fs from 'node:fs';

/* B2 mirrors B1: units are discovered from content/b2/lessons/u*.mjs, and a
   review lesson closes each unit from content/b2/review/r*.mjs. */
const dir = new URL('./lessons/', import.meta.url);
const files = fs.readdirSync(dir).filter((f) => /^u\d+\.mjs$/.test(f)).sort();
export const b2units = [];
for (const f of files) {
  const mod = await import(new URL('./lessons/' + f, import.meta.url).href);
  b2units.push(mod.default);
}
b2units.sort((a, b) => a.n - b.n);

const rdir = new URL('./review/', import.meta.url);
if (fs.existsSync(rdir)) {
  const rfiles = fs.readdirSync(rdir).filter((f) => /^r\d+\.mjs$/.test(f)).sort();
  const reviews = {};
  for (const f of rfiles) {
    const mod = await import(new URL('./review/' + f, import.meta.url).href);
    reviews[f.replace(/^r/, '').replace(/\.mjs$/, '')] = mod.default;
  }
  for (const u of b2units) if (reviews[u.n]) u.lessons.push(reviews[u.n]);
}
