import fs from 'node:fs';
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36';
const dirs = ['content/lessons', 'content/review', 'content/a2/lessons', 'content/a2/review', 'content/b1/lessons', 'content/b1/review', 'content/b2/lessons', 'content/b2/review'];
const found = [];
for (const dir of dirs) for (const f of fs.readdirSync(dir).sort()) {
  const src = fs.readFileSync(dir + '/' + f, 'utf8');
  const lessonBlocks = dir.includes('review') ? [src] : src.split(/slug: '/).slice(1);
  for (const b of lessonBlocks) {
    const slug = dir.includes('review') ? f.replace('.mjs', '') : (dir.includes('a2') ? 'a2-' + b.slice(0, 2) : dir.includes('b1') ? 'b1-' + b.slice(0, 2) : dir.includes('b2') ? 'b2-' + b.slice(0, 2) : b.slice(0, 2));
    const re = /video2?: \{ id: '([^']+)', title: (?:'([^']*)'|"([^"]*)"), channel: (?:'([^']*)'|"([^"]*)")/g;
    let m;
    while ((m = re.exec(b))) found.push({ slug, id: m[1], title: m[2] || m[3], channel: m[4] || m[5] });
  }
}
const dirty = found.filter((v) => /#|\uFFFD|[\u{1F300}-\u{1FAFF}]/u.test(v.title || ''));
if (dirty.length) {
  console.log('title hygiene: ' + dirty.length + ' titles carry hashtags or emoji, which render badly on the page:');
  for (const d of dirty) console.log('  ' + d.slug + ' ' + d.id + ' :: ' + d.title);
}
const rows = [];
for (const v of found) {
  let status = 'ERR', title = '', author = '';
  try {
    const r = await fetch(`https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${v.id}&format=json`, { headers: { 'User-Agent': UA } });
    status = r.status;
    if (r.ok) { const j = await r.json(); title = j.title; author = j.author_name; }
  } catch (e) {}
  const ok = status === 200 && author.trim().toLowerCase().indexOf(v.channel.trim().toLowerCase().slice(0,14)) === 0;
  rows.push({ ...v, status, liveTitle: title, liveAuthor: author, ok });
  await new Promise((r) => setTimeout(r, 120));
}
const bad = rows.filter((r) => !r.ok);
console.log(`checked ${rows.length} videos: ${rows.length - bad.length} embeddable and channel-matched, ${bad.length} problems`);
for (const b of bad) console.log('PROBLEM', b.slug, b.id, b.status, b.channel, '->', b.liveAuthor || '(no data)');
console.log('\nall:');
for (const r of rows) console.log(`${r.slug} ${r.id} ${r.status} ${r.ok ? 'OK ' : 'BAD'} ${r.liveAuthor || r.channel} | ${r.liveTitle || r.title}`);
fs.writeFileSync('/tmp/video-check.json', JSON.stringify(rows, null, 1));
