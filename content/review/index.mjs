import fs from 'node:fs';
const dir = new URL('./', import.meta.url);
const files = fs.readdirSync(dir).filter((f) => /^r\d+\.mjs$/.test(f)).sort();
export const reviews = {};
for (const f of files) {
  const mod = await import(new URL(f, dir).href);
  reviews[f.replace(/^r/, '').replace(/\.mjs$/, '')] = mod.default;
}
