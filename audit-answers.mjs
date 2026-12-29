#!/usr/bin/env node
/* Where is the right answer?

   Reads the built site in dist/ and counts, for every multiple-choice item, the
   position of the correct option (1 = A, 4 = D). Run it after `node build.mjs`:

     node audit-answers.mjs            every page
     node audit-answers.mjs --quiet    only the totals and the warnings

   It also reports two other tells: the option that is obviously longest, and
   any item whose option text talks about another option's position ("both a
   and b"), which answer-order.mjs deliberately leaves where it was written. */

import fs from 'node:fs';
import path from 'node:path';

const ROOT = 'dist';
const quiet = process.argv.includes('--quiet');
const plain = (s) => String(s).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

function pages(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) pages(p, out);
    else if (e.name.endsWith('.html')) out.push(p);
  }
  return out;
}

const OPT_WORDS = /(\bboth [a-d] and [a-d]\b)|(\ball of the above\b)|(\bnone of the above\b)|(\boption [a-d]\b)|(\bthe (first|second|third|fourth|last) (option|one)\b)/i;

const items = [];
for (const file of pages(ROOT).sort()) {
  const html = fs.readFileSync(file, 'utf8');
  const rel = path.relative(ROOT, file);
  let last = '';
  const marks = [];
  const re = /<h2[^>]*>([\s\S]*?)<\/h2>|<div class="opts">([\s\S]*?)<\/div>/g;
  let m;
  while ((m = re.exec(html))) {
    if (m[1] !== undefined) { last = plain(m[1]); continue; }
    const buttons = [...m[2].matchAll(/<button class="opt" data-correct="([01])"><span class="mark-letter">([A-Z])<\/span><span>([\s\S]*?)<\/span><\/button>/g)];
    marks.push({ section: last, buttons });
  }
  for (const { section, buttons } of marks) {
    if (buttons.length < 2) continue;
    const right = buttons.filter((b) => b[1] === '1');
    const opts = buttons.map((b) => plain(b[3]));
    const lens = opts.map((o) => o.length);
    const longest = Math.max(...lens);
    items.push({
      page: rel,
      section,
      n: buttons.length,
      pos: right.length === 1 ? buttons.findIndex((b) => b[1] === '1') + 1 : 0,
      right: right.length === 1 ? opts[buttons.findIndex((b) => b[1] === '1')] : null,
      opts,
      longestTie: lens.filter((l) => l === longest).length > 1,
      longestRight: right.length === 1 && lens[buttons.findIndex((b) => b[1] === '1')] === longest && lens.filter((l) => l === longest).length === 1,
      positional: opts.some((o) => OPT_WORDS.test(o)),
    });
  }
}

const broken = items.filter((i) => i.pos === 0);
const good = items.filter((i) => i.pos > 0);
const counts = [0, 0, 0, 0, 0, 0];
for (const i of good) counts[i.pos - 1]++;
const pct = (n) => `${((100 * n) / (good.length || 1)).toFixed(0)}%`;
const line = (label, c, n) =>
  `  ${label.padEnd(34)} n=${String(n).padEnd(5)} A=${String(c[0]).padEnd(4)}(${((100 * c[0]) / (n || 1)).toFixed(0)}%)`.padEnd(58) +
  `B=${String(c[1]).padEnd(4)}(${((100 * c[1]) / (n || 1)).toFixed(0)}%)`.padEnd(14) +
  `C=${String(c[2]).padEnd(4)}(${((100 * c[2]) / (n || 1)).toFixed(0)}%)`.padEnd(14) +
  `D=${String(c[3]).padEnd(4)}(${((100 * c[3]) / (n || 1)).toFixed(0)}%)`;

console.log(`\nright-answer position, from ${ROOT}/`);
console.log(line('ALL', counts, good.length));

const byPage = new Map();
for (const i of good) {
  if (!byPage.has(i.page)) byPage.set(i.page, []);
  byPage.get(i.page).push(i);
}
if (!quiet) {
  for (const [page, rows] of [...byPage].sort()) {
    const c = [0, 0, 0, 0, 0, 0];
    for (const r of rows) c[r.pos - 1]++;
    console.log(line(page, c, rows.length));
  }
}

const longestRight = good.filter((i) => i.longestRight).length;
const tie = good.filter((i) => i.longestTie).length;
console.log(`\nlongest option is the right one: ${longestRight}/${good.length} (${pct(longestRight)}); tied for longest: ${tie}`);
const positional = good.filter((i) => i.positional);
console.log(`items whose option text names a position (left as written): ${positional.length}`);
for (const i of positional) console.log(`  ${i.page} · ${i.section || '-'} · ${i.opts.find((o) => OPT_WORDS.test(o))}`);
if (broken.length) {
  console.log(`\n!! ${broken.length} items do not have exactly one correct option:`);
  for (const b of broken) console.log(`  ${b.page} · ${b.section || '-'} · ${b.n} options`);
}
console.log('');
process.exit(broken.length ? 1 : 0);
