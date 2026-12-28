import fs from 'node:fs';

/* A2 mirrors A1: units are discovered from content/a2/lessons/u*.mjs, and a
   review lesson closes each unit from content/a2/review/r*.mjs. */
const dir = new URL('./lessons/', import.meta.url);
const files = fs.readdirSync(dir).filter((f) => /^u\d+\.mjs$/.test(f)).sort();
export const a2units = [];
for (const f of files) {
  const mod = await import(new URL('./lessons/' + f, import.meta.url).href);
  a2units.push(mod.default);
}
a2units.sort((a, b) => a.n - b.n);

const rdir = new URL('./review/', import.meta.url);
if (fs.existsSync(rdir)) {
  const rfiles = fs.readdirSync(rdir).filter((f) => /^r\d+\.mjs$/.test(f)).sort();
  const reviews = {};
  for (const f of rfiles) {
    const mod = await import(new URL('./review/' + f, import.meta.url).href);
    reviews[f.replace(/^r/, '').replace(/\.mjs$/, '')] = mod.default;
  }
  for (const u of a2units) if (reviews[u.n]) u.lessons.push(reviews[u.n]);
}
