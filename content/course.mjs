import fs from 'node:fs';

/* Units are discovered from content/lessons/*.mjs, so a unit appears on the
   site as soon as its file exists. Files are numbered u1, u2, ... */
const dir = new URL('./lessons/', import.meta.url);
const files = fs.readdirSync(dir).filter((f) => /^u\d+\.mjs$/.test(f)).sort();
export const units = [];
for (const f of files) {
  const mod = await import(new URL('./lessons/' + f, import.meta.url).href);
  units.push(mod.default);
}
units.sort((a, b) => a.n - b.n);

export const site = {
  name: 'I Learn Spanish',
  url: 'https://i-learn-spanish.vercel.app',
  level: 'CEFR A1'
};
