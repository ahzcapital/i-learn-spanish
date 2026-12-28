import fs from 'node:fs';
const dir = new URL('./', import.meta.url);
const files = fs.readdirSync(dir).filter((f) => /^u\d+\.mjs$/.test(f)).sort();
export const practice = {};
for (const f of files) {
  const mod = await import(new URL(f, dir).href);
  for (const [slug, ex] of Object.entries(mod.default)) practice[slug] = ex;
}
