// Mechanical audit of the A2 Spanish: flags the defect classes a reader would
// catch, so the reading pass can start from the suspects rather than the whole.
import { a2units } from './content/a2/course.mjs';
import { a2TestSections } from './content/a2/test.mjs';

const strip = (s) => String(s || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const norm = (s) => strip(s).toLowerCase().trim();

const lessons = [];
for (const u of a2units) for (const l of u.lessons) lessons.push(l);

const bad = [];
const add = (where, what, detail) => bad.push({ where, what, detail });

const ACCENT_ERRORS = [/\btuvé\b/i, /\bhicí\b/i, /\bdió\b/i, /\bvió\b/i, /\bfuí\b/i, /\bhacido\b/i, /\bmuy mucho\b/i];
const TYPOS = [/\s{2,}/, /,,/, /\.\./];

for (const l of lessons) {
  const where = l.slug;
  for (const v of (l.vocab || [])) {
    if (!v.es || !v.en) add(where, 'vocab missing side', JSON.stringify(v));
  }
  for (const s of (l.sections || [])) {
    for (const [, es] of (s.examples || [])) {
      for (const re of ACCENT_ERRORS) if (re.test(strip(es))) add(where, 'suspect form in example', strip(es));
    }
    for (const row of (s.table && s.table.rows ? s.table.rows : [])) {
      for (const cell of row) {
        for (const re of ACCENT_ERRORS) if (re.test(strip(cell))) add(where, 'suspect form in table', strip(cell).slice(0, 80));
      }
    }
  }
  (l.ex || []).forEach((q, i) => {
    const n = 'ex' + (i + 1);
    if (q.opts) {
      const seen = new Map();
      q.opts.forEach((o, j) => {
        const k = norm(o);
        if (seen.has(k)) add(where, n + ' duplicate option', strip(o));
        else seen.set(k, j);
        if (!strip(o)) add(where, n + ' empty option', '');
        for (const re of TYPOS) if (re.test(o)) add(where, n + ' typo in option', strip(o));
      });
      if (typeof q.a !== 'number' || q.a < 0 || q.a >= q.opts.length) add(where, n + ' bad answer index', String(q.a));
      if (q.opts.length < 3 || q.opts.length > 4) add(where, n + ' unusual option count', String(q.opts.length));
    } else {
      const answers = Array.isArray(q.a) ? q.a : [q.a];
      if (!answers.length || answers.some((a) => !String(a).trim())) add(where, n + ' empty typed answer', '');
      answers.forEach((a) => { for (const re of TYPOS) if (re.test(a)) add(where, n + ' typo in typed answer', a); });
    }
    for (const re of ACCENT_ERRORS) {
      if (re.test(strip(q.q))) add(where, n + ' suspect form in question', strip(q.q));
      if (q.opts) q.opts.forEach((o) => { if (re.test(strip(o))) add(where, n + ' suspect form in option', strip(o)); });
    }
  });
}

for (const s of a2TestSections) {
  (s.questions || []).forEach((q, i) => {
    const where = 'test:' + s.title;
    if (q.opts) {
      const seen = new Map();
      q.opts.forEach((o, j) => { const k = norm(o); if (seen.has(k)) add(where, 'q' + (i + 1) + ' duplicate option', strip(o)); else seen.set(k, j); });
      if (typeof q.a !== 'number' || q.a < 0 || q.a >= q.opts.length) add(where, 'q' + (i + 1) + ' bad answer index', String(q.a));
    }
  });
}

console.log(bad.length + ' flags across ' + lessons.length + ' lessons');
for (const b of bad) console.log(b.where + ' | ' + b.what + ' | ' + b.detail);
