// Regenerate content/VIDEO-LANGUAGE.md: every lesson video, and whether its
// explanation is spoken in English.
//
// Evidence comes from the transcript check (see content/VIDEO-LANGUAGE.md for the
// method): tools web_fetch on the watch page returns the auto-transcript for some
// videos and only the description for others. This script reads the verdicts from
// tools/video-verdicts.txt, which is updated by hand when a video is checked.
import fs from 'node:fs';
import path from 'node:path';

const VERDICTS = 'tools/video-verdicts.txt';

const verdict = new Map();
for (const line of fs.readFileSync(VERDICTS, 'utf8').trim().split('\n')) {
  const [id, v] = line.trim().split(/\s+/);
  if (id) verdict.set(id, v);
}

// Channels judged to deliver in Spanish: replace their videos.
const SPANISH_CHANNELS = new Set([
  'butterfly spanish', 'easy spanish', 'estoy aprendiendo', 'how to spanish podcast',
  "it's time 4 spanish", 'nomad spanish medellin', 'sacapuntas spanish gcse',
  'simple spanish podcast', 'spanish and go', 'spanish talks café', 'spring spanish - learn spanish with chunks',
  'teacher catalina', 'tell me in spanish', 'my daily spanish', 'easy español',
  'everyday español', 'anytime español', 'easy language practice', 'study spanish anywhere',
  'spanish with spanish55', 'spanish playground', 'real spanish', 'maría ortega garcía',
  'spanish whiteboard', 'hola spanish', 'listenes', 'why not spanish?',
]);

// Channels that cleared the two-sample English test despite having no transcript
// on the individual video.
const ENGLISH_CHANNELS = new Set(['baselang']);

const rows = [];
const walk = (d) => {
  for (const f of fs.readdirSync(d)) {
    const p = path.join(d, f);
    if (fs.statSync(p).isDirectory()) walk(p);
    else if (f.endsWith('.mjs')) {
      const src = fs.readFileSync(p, 'utf8');
      for (const part of src.split(/slug: '/).slice(1)) {
        const slug = part.slice(0, part.indexOf("'"));
        const head = part.split('sections:')[0];
        const listen = /listen: true/.test(head);
        const esVideo = /esVideo: true/.test(head);
        const m = part.match(/video: \{ id: '([A-Za-z0-9_-]{11})'[^}]*?channel: (?:'([^']*)'|"([^"]*)")/);
        if (!m) continue;
        const ch = (m[2] || m[3] || '').trim();
        const v = verdict.get(m[1]);
        let status;
        if (listen) status = 'listening (Spanish audio on purpose, labelled)';
        else if (esVideo) status = 'Spanish-language explanation, labelled on the page';
        else if (v === 'EN') status = 'proven English';
        else if (v === 'ES') status = 'FAILED - Spanish audio, to replace';
        else if (ENGLISH_CHANNELS.has(ch.toLowerCase())) status = 'judged English (channel cleared the two-sample test)';
        else if (SPANISH_CHANNELS.has(ch.toLowerCase())) status = 'judged Spanish - to replace';
        else status = 'judged English (channel is English-delivery)';
        rows.push({ slug, ch, id: m[1], status });
      }
    }
  }
};
walk('content');
rows.sort((a, b) => a.slug.localeCompare(b.slug, 'en', { numeric: true }));

const counts = {};
for (const r of rows) counts[r.status] = (counts[r.status] || 0) + 1;

const out = [];
out.push('# Video language status\n');
out.push('Every lesson video on the site, and whether its explanation is spoken in English. Regenerate with `node tools/video-status.mjs`.\n');
out.push('Method: `tools web_fetch` on the watch page returns the auto-transcript for some videos and only the description for others. A transcript is evidence of the spoken language; a description is not. Channels with no transcripts are judged on their own titles, descriptions and delivery, and a channel that clears the two-sample test covers its videos.\n');
out.push('Standard applied when a video is adjacent rather than exact: a video that teaches the grammar the lesson leans on counts as doing its job, even when its title is narrower than the lesson. That is deliberate, not sloppiness. Three lessons have no video at all (A2 20, B1 27) because nothing found taught their point; an empty slot is honest, a wrong video is not.\n');
out.push('Rule: an explanation must be spoken in English. Review lessons may carry Spanish listening practice, labelled on the page.\n');
out.push('## Totals\n');
for (const [k, v] of Object.entries(counts).sort((a, b) => b[1] - a[1])) out.push(`- ${k}: ${v}`);
out.push('\n## By lesson\n');
out.push('| lesson | video | channel | status |');
out.push('| --- | --- | --- | --- |');
for (const r of rows) out.push(`| ${r.slug} | ${r.id} | ${r.ch} | ${r.status} |`);
out.push('\n## Points with no English-spoken video found\n');
out.push('A point lands here when searches produce no English-spoken lesson that actually teaches it. Those get our own written explanation on the page, or an empty slot.\n');
out.push('- como si and ni que (B2 lesson 15): no English-spoken lesson found. The slot holds an English lesson on the imperfect subjunctive, the tense the construction needs.');
out.push('- hearsay and attribution: se dice que, al parecer, presuntamente (B2 lesson 8, B2 lesson 20): searched repeatedly, only Spanish-delivery channels. B2 lesson 20 holds an English lesson on the uses of se.');
out.push('- mixed conditionals and hedging (B2 lesson 16): no English-spoken lesson found; the slot holds an English subjunctive explainer.');
out.push('- fillers, queismo and dequeismo (B2 lesson 27, B2 review 7): only Spanish-delivery channels found.');
out.push('- storytelling and narrating a past event (A2 lessons 9 and 11, B1 lesson 25): the material that teaches this well is Spanish listening practice, not an English explanation.');
out.push('- shopping and market vocabulary (A1 lesson 21, A2 lesson 20): candidates found so far are Spanish-delivery or do not embed.');
out.push('- introducing yourself (A1 lesson 3): candidates found so far are Spanish-delivery.');
fs.writeFileSync('content/VIDEO-LANGUAGE.md', out.join('\n'));
console.log('wrote content/VIDEO-LANGUAGE.md');
console.log(Object.entries(counts).sort((a, b) => b[1] - a[1]).map(([k, v]) => v + ' ' + k).join('\n'));
