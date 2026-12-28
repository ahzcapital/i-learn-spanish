import fs from 'node:fs';
const s = fs.readFileSync('dist/index.html', 'utf8');
const i = s.indexOf('The present tense');
const seg = s.slice(i, i + 3000);
const re = /class="ln">(\d+)<\/span>\s*<span class="lt">([^<]+)/g;
let m;
while ((m = re.exec(seg))) console.log(m[1], m[2].trim());
