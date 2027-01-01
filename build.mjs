import fs from 'node:fs';
import path from 'node:path';
import { units, site } from './content/course.mjs';
import { testSections } from './content/test.mjs';
import { practice } from './content/practice/index.mjs';
import { questions as placementQs } from './content/placement.mjs';
import { a2units } from './content/a2/course.mjs';
import { a2TestSections } from './content/a2/test.mjs';
import { b1units } from './content/b1/course.mjs';
import { b1TestSections } from './content/b1/test.mjs';
import { b2TestSections } from './content/b2/test.mjs';
import { b2units } from './content/b2/course.mjs';
import { reviews } from './content/review/index.mjs';
import { balanceAnswerPositions } from './answer-order.mjs';

const OUT = 'dist';
const WORDS = { 1: 'One', 2: 'Two', 3: 'Three', 4: 'Four', 5: 'Five', 6: 'Six', 7: 'Seven', 8: 'Eight' };
const COLORS = { red: '--red', gold: '--gold', green: '--green', blue: '--blue', plum: '--plum', teal: '--teal' };
const P = '/a1';   // A1 lives under /a1/. The old paths stay as copies so nothing breaks.

/* ---------------- helpers ---------------- */
const esc = (s) => String(s ?? '')
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;').replace(/'/g, '&#39;');

const slugify = (s) => String(s).toLowerCase()
  .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/* A review lesson closes its unit, if one exists for that unit. */
units.forEach((u) => { if (reviews[u.n]) u.lessons.push(reviews[u.n]); });

const lessons = [];
units.forEach((u) => u.lessons.forEach((l, i) => {
  l.unit = u;
  l.indexInUnit = i + 1;
  l.n = lessons.length + 1;
  l.pos = l.n;
  lessons.push(l);
}));
/* Extra drill merged in from content/practice/. */
for (const l of lessons) if (practice[l.slug]?.length) l.ex = [...(l.ex || []), ...practice[l.slug]];

const TOTAL = lessons.length;
const bySlug = Object.fromEntries(lessons.map((l) => [l.slug, l]));

/* Where the right answer sits. Every item was written with the right answer in
   the first slot, so the key was the same in every quiz. answer-order.mjs moves
   it, at build time and per quiz unit, so the position is fixed between deploys
   and neither a whole level nor a single lesson shows a run of the same letter.
   Content is untouched: same questions, same options, same explanations.
   `node audit-answers.mjs` prints the result. */
for (const l of lessons) if (l.ex) balanceAnswerPositions(l.ex, `es|a1|${l.slug}`);
for (const s of testSections) balanceAnswerPositions(s.questions, `es|a1|test|${s.title}`);
balanceAnswerPositions(placementQs, 'es|placement');

const uniqueVocab = (() => {
  const seen = new Set();
  for (const l of lessons) for (const v of (l.vocab || [])) seen.add(v.es.toLowerCase() + '|' + v.en.toLowerCase());
  return seen.size;
})();

/* ---------------- shell ---------------- */
function page({ title, description, body, bodyClass = '', unit, canonical, jsonld, simple = false, noindex = false, total = TOTAL }) {
  const u = unit ? `--unit:var(${COLORS[unit.color] || '--red'});--unit-tint:${unit.tint || 'rgba(201,60,28,.13)'};` : '';
  return `<!doctype html>
<html lang="en" data-total="${total}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="color-scheme" content="light">
${noindex ? '<meta name="robots" content="noindex">' : ''}
<meta name="theme-color" content="#FBF3E4">
<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
<link rel="canonical" href="https://i-learn-spanish.vercel.app${canonical || '/'}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="I Learn Spanish">
<link rel="preload" href="/assets/fonts/bricolage-grotesque.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/inter-tight.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/style.css">
${jsonld ? `<script type="application/ld+json">${JSON.stringify(jsonld)}</script>` : ''}
</head>
<body class="${bodyClass}" style="${u}">
<a class="skip" href="#main">Skip to content</a>
${header(simple)}
${body}
${footer()}
<script src="/assets/app.js" defer></script>
</body>
</html>`;
}

function header(simple) {
  return `<header class="site-head">
  <div class="wrap">
    <a class="brand" href="/">
      <svg class="sun" viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="6.4" fill="#C93C1C"/><g stroke="#241F1A" stroke-width="2" stroke-linecap="round"><path d="M16 2.6v3.4M16 26v3.4M2.6 16H6M26 16h3.4M6.9 6.9l2.4 2.4M22.7 22.7l2.4 2.4M25.1 6.9l-2.4 2.4M9.3 22.7l-2.4 2.4"/></g></svg>
      <span>I Learn <b>Spanish</b></span>
    </a>
    <nav class="nav" aria-label="Main">
      ${simple ? '<a href="/start/">Placement</a><a href="/a1/">A1 course</a><a href="/a2/">A2 course</a><a href="/b1/">B1 course</a><a href="/b2/">B2 course</a>' : `<a href="/#course">Course</a>`}
      ${simple ? '' : `<a href="/vocabulary/">Vocabulary</a>
      <a href="/grammar/" class="hide-sm">Grammar</a>
      <a href="/test/">A1 test</a>
      <span class="progress-chip" title="Lessons marked done in this browser"><span class="dot"></span><span class="n"><span data-count>0</span>/${TOTAL}</span></span>`}
    </nav>
  </div>
</header>`;
}

function footer() {
  return `<footer class="site-foot">
  <div class="wrap">
    <div class="foot-grid">
      <div>
        <p class="foot-brand">I Learn Spanish</p>
        <p class="small" style="color:rgba(251,243,228,.7);max-width:34ch">A complete CEFR A1 course in English, from the alphabet to your first conversation. ${TOTAL} lessons, ${units.length} unit${units.length === 1 ? '' : 's'}, one practice test.</p>
      </div>
      <div>
        <h4>Course</h4>
        <ul>
          <li><a href="/#course">All ${TOTAL} lessons</a></li>
          <li><a href="/vocabulary/">Vocabulary</a></li>
          <li><a href="/grammar/">Grammar reference</a></li>
          <li><a href="/test/">A1 practice test</a></li>
        </ul>
      </div>
      <div>
        <h4>About</h4>
        <ul>
          <li>Level: CEFR A1 (breakthrough)</li>
          <li>Syllabus follows the CEFR A1 descriptors and the Instituto Cervantes <em>Plan curricular</em></li>
          <li>Videos: embedded from YouTube, made and owned by their channels</li>
        </ul>
      </div>
    </div>
    <p class="foot-note">Every video on this site is a public YouTube video by a Spanish teacher, embedded with YouTube's own player and credited on the lesson page. Nothing is re-uploaded. Your progress is kept in this browser only: no account, no tracking, no email.</p>
  </div>
</footer>`;
}

/* ---------------- section renderers ---------------- */
function renderSection(s, idx) {
  const id = s.id || slugify(s.h || 'part-' + idx);
  const head = s.h ? `<h2 id="${id}">${s.h}</h2>` : '';
  let inner = '';
  if (s.p) {
    const ps = Array.isArray(s.p) ? s.p : [s.p];
    inner += ps.map((t) => `<p>${t}</p>`).join('\n');
  }
  if (s.list) inner += `<ul>${s.list.map((li) => `<li>${li}</li>`).join('')}</ul>`;
  if (s.ol) inner += `<ol>${s.ol.map((li) => `<li>${li}</li>`).join('')}</ol>`;
  if (s.table) {
    inner += `<div class="table-wrap"><table>
<thead><tr>${s.table.head.map((h) => `<th scope="col">${h}</th>`).join('')}</tr></thead>
<tbody>${s.table.rows.map((r) => `<tr>${r.map((c) => `<td>${String(c).replace(/ · /g, '<br>')}</td>`).join('')}</tr>`).join('\n')}</tbody>
</table></div>`;
  }
  if (s.examples) {
    const bold = (t) => String(t).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    inner += `<ul class="pairs">${s.examples.map(([es, en]) => `<li><span class="es">${bold(es)}</span><span class="en">${bold(en)}</span></li>`).join('')}</ul>`;
  }
  if (s.dialogue) {
    inner += `<div class="dialogue">${s.dialogue.map((d) => `<div class="line"><div class="who">${d.who}</div><div><div class="es">${d.es}</div><div class="en">${d.en}</div></div></div>`).join('')}</div>`;
  }
  if (s.note) {
    const kind = s.note.kind === 'warn' ? ' note--warn' : s.note.kind === 'tip' ? ' note--tip' : '';
    inner += `<div class="note${kind}"><b>${s.note.title}</b><p>${s.note.body}</p></div>`;
  }
  return `<section>${head}${inner}</section>`;
}

function renderVocab(vocab) {
  if (!vocab || !vocab.length) return '';
  return `<div class="vocab-head">
  <h2 id="vocabulary">Words in this lesson</h2>
  <button class="toggle" id="hide-en" aria-pressed="false">Hide English</button>
</div>
<div class="table-wrap"><table class="vocab-table">
<thead><tr><th scope="col">Spanish</th><th scope="col">English</th><th scope="col">Say it</th></tr></thead>
<tbody>${vocab.map((v) => `<tr><td>${v.es}</td><td class="en">${v.en}</td><td class="say">${v.say || ''}</td></tr>`).join('')}</tbody>
</table></div>`;
}

function renderExercises(ex, prefix) {
  if (!ex || !ex.length) return '';
  return `<div class="ex-wrap" id="practice">
  <h2 style="margin:0 0 4px">Practice</h2>
  <p class="small" style="margin:0 0 16px">Answer from memory. Every answer explains itself.</p>
  ${ex.map((q, i) => {
    const n = `<span class="qn">${prefix || ''}${i + 1}</span>`;
    if (q.opts) {
      return `<div class="ex" data-type="choice">
  <p class="ex-q">${n}<span>${q.q}</span></p>
  <div class="opts">${q.opts.map((o, j) => `<button class="opt" data-correct="${j === q.a ? '1' : '0'}"><span class="mark-letter">${'ABCD'[j]}</span><span>${o}</span></button>`).join('')}</div>
  <div class="ex-fb" data-why="${esc(q.e || '')}"></div>
</div>`;
    }
    const answers = Array.isArray(q.a) ? q.a : [q.a];
    return `<div class="ex" data-type="type" data-answers="${esc(answers.join('|'))}">
  <p class="ex-q">${n}<span>${q.q}</span></p>
  <input class="type-in" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Your answer">
  <div class="ex-actions"><button class="btn btn--sm ex-check">Check</button><button class="toggle ex-reveal" type="button">Show answer</button></div>
  <div class="ex-fb" data-why="${esc(q.e || '')}"></div>
</div>`;
  }).join('\n')}
</div>`;
}


/* A1 pages are generated twice: once under /a1/ (the real home of the course,
   with every internal link pointing inside /a1/) and once at the original path,
   so a bookmark or a link somebody already saved still opens the same lesson.
   Progress lives in localStorage per origin and is keyed by slug, so neither
   the copy nor the move touches what a learner has already ticked. */
const relink = (html) => html
  .replace(/href="\/(lesson|vocabulary|grammar|test)(\/|")/g, 'href="' + P + '/$1$2')
  .replace(/href="\/"/g, 'href="' + P + '/"')
  .replace(/href="\/#/g, 'href="' + P + '/#');

const canonicalA1 = (html) => html.replace(
  /(<link rel="canonical" href="https:\/\/i-learn-spanish\.vercel\.app)\/(lesson|vocabulary|grammar|test)/,
  '$1' + P + '/$2'
);

/* ---------------- course home ---------------- */
function home() {
  const can = [
    ['Introduce yourself', 'Say your name, where you are from, what you do, and ask the same back.'],
    ['Handle the basics', 'Numbers, prices, the time, dates, and the words for please and thank you.'],
    ['Get around', 'Order food, shop, ask where something is and understand the answer.'],
    ['Talk about now', 'What you do every day, what you like, what you are going to do next.']
  ];
  const body = `<main id="main">
<section class="hero">
  <div class="wrap hero-grid">
    <div>
      <p class="kicker" style="--unit:var(--red)">CEFR A1 · ${TOTAL} lessons · taught in English</p>
      <h1>Spanish,<br><span class="outline">from zero.</span></h1>
      <p class="lede">A complete A1 course you can actually finish. Every point explained in plain English, every lesson with a teacher on video, and something to practise before you move on.</p>
      <div class="hero-actions">
        <a class="btn" href="/lesson/01/">Start with lesson 1 →</a>
        <a class="btn btn--ghost" href="#course">See the whole syllabus</a>
      </div>
      <div class="hero-meta">
        <span><b>${TOTAL}</b> lessons</span>
        <span><b>${units.length}</b> unit${units.length === 1 ? '' : 's'}</span>
        <span><b>${uniqueVocab}</b> words</span>
        <span><b>1</b> A1 practice test</span>
      </div>
    </div>
    <div class="hero-card">
      <p class="greet">¿Qué tal?</p>
      <p class="greet-en">How's it going? — the first thing you will learn to answer.</p>
      <div class="row"><span>Level</span><b>A1 / breakthrough</b></div>
      <div class="row"><span>Explained in</span><b>English</b></div>
      <div class="row"><span>Ends with</span><b>A1 practice test</b></div>
      <div class="row"><span>Cost</span><b>Nothing</b></div>
      <div class="stamp">A1<br>COMPLETE</div>
    </div>
  </div>
</section>

<section class="section section--tight">
  <div class="wrap">
    <div class="cando">
      ${can.map(([t, d]) => `<div><b>You will</b>${t}. <span style="color:var(--ink-50)">${d}</span></div>`).join('\n      ')}
    </div>
  </div>
</section>

<section class="section" id="course">
  <div class="wrap">
    <div class="section-head">
      <div>
        <p class="kicker" style="--unit:var(--red)">The syllabus</p>
        <h2>${WORDS[units.length] || units.length} units, one small step at a time</h2>
        <p>Ordered so each lesson only uses what came before it. The last unit is the A1 test.</p>
      </div>
      <div class="small">${TOTAL} lessons · about 15–25 minutes each</div>
    </div>
    ${units.map((u) => unitBlock(u)).join('\n')}
  </div>
</section>

<section class="section" style="background:rgba(244,232,211,.45);border-top:1.5px solid var(--line);border-bottom:1.5px solid var(--line)">
  <div class="wrap">
    <p class="kicker" style="--unit:var(--green)">How to work through it</p>
    <h2 style="margin-bottom:18px">Watch, read, then say it out loud</h2>
    <div class="cando" style="grid-template-columns:repeat(3,1fr)">
      <div><b>1 · Watch</b>One video per lesson, by a teacher who explains it in English. Watch it once before you read anything.</div>
      <div><b>2 · Read</b>The lesson below the video is the part you keep: the rule, the table, the words, and the mistakes to avoid.</div>
      <div><b>3 · Practise</b>Answer the questions, then do the speaking prompt out loud. Tick the lesson done and move on.</div>
    </div>
    <p class="small" style="margin-top:18px;max-width:70ch">A lesson a day finishes the course in ${TOTAL} days. Two a day finishes it in two weeks. The order matters more than the speed.</p>
  </div>
</section>

<section class="section">
  <div class="wrap" style="display:grid;grid-template-columns:1.2fr .8fr;gap:40px;align-items:center">
    <div>
      <p class="kicker" style="--unit:var(--blue)">What A1 actually means</p>
      <h2 style="margin-bottom:12px">You can survive, and be understood.</h2>
      <p>At A1 you understand and use familiar everyday expressions and very basic phrases: introduce yourself and others, ask and answer questions about personal details such as where you live, people you know and things you have, and interact in a simple way provided the other person talks slowly and is prepared to help.</p>
      <p style="margin-bottom:0">That is the whole target. Not fluency. Enough Spanish that a conversation can happen, and enough grammar that you are not guessing.</p>
    </div>
    <div class="side-card" style="box-shadow:var(--shadow)">
      <h3>Test yourself</h3>
      <p class="small" style="margin-bottom:12px">${testSections.reduce((a, s) => a + s.questions.length, 0)} questions across vocabulary, grammar, reading and translation, marked as you go.</p>
      <a class="btn btn--sm" href="/test/">Open the A1 practice test</a>
    </div>
  </div>
</section>
</main>`;
  return page({
    title: 'I Learn Spanish — a complete CEFR A1 Spanish course in English',
    description: `Learn Spanish from zero to CEFR A1: ${TOTAL} lessons across ${units.length} units, every grammar point explained in English, every lesson with a teaching video and practice.`,
    body,
    canonical: '/',
    jsonld: {
      '@context': 'https://schema.org',
      '@type': 'Course',
      name: 'I Learn Spanish — CEFR A1',
      description: `A complete CEFR A1 Spanish course taught in English: ${TOTAL} lessons, ${units.length} units, practice test.`,
      provider: { '@type': 'Organization', name: 'I Learn Spanish' },
      educationalLevel: 'CEFR A1',
      inLanguage: 'en',
      teaches: 'Spanish (CEFR A1)',
      numberOfLessons: TOTAL
    }
  });
}

function unitBlock(u) {
  const colorVar = COLORS[u.color] || '--red';
  return `<div class="unit" style="--unit:var(${colorVar});--unit-tint:${u.tint}">
  <div class="unit-top">
    <div class="unit-num">${u.n}</div>
    <div>
      <h3>${u.name}</h3>
      <div class="es">${u.es}</div>
      <p>${u.blurb}</p>
    </div>
    <div class="unit-badge">${u.lessons.length} lessons</div>
  </div>
  <ul class="lessons">
    ${u.lessons.map((l) => `<li data-lesson-slug="${l.slug}"><a href="/lesson/${l.slug}/">
      <span class="ln">${String(l.pos).padStart(2, '0')}</span>
      <span class="lt">${l.title}<em>${l.es}</em></span>
      <span class="lm">${l.mins} min</span>
    </a></li>`).join('\n    ')}
  </ul>
</div>`;
}

/* ---------------- lesson ---------------- */
function lessonPage(l, ctx = {}) {
  const list = ctx.list || lessons;
  const total = ctx.total || TOTAL;
  const prefix = ctx.prefix || '';
  const prev = list[list.indexOf(l) - 1];
  const next = list[list.indexOf(l) + 1];
  const sections = l.sections.map(renderSection).join('\n');
  const toc = l.sections.filter((s) => s.h).map((s, i) => {
    const id = s.id || slugify(s.h || 'part-' + i);
    return `<li><a href="#${id}" data-jump>${s.h}</a></li>`;
  }).join('');

  const body = `<main id="main">
<div class="wrap">
  <div class="lesson-head">
    <nav class="crumbs" aria-label="Breadcrumb">
      <a href="${prefix === '/a1' ? '/' : prefix + '/'}">${prefix === '/a1' ? 'Course' : (ctx.level || 'A2') + ' course'}</a><span aria-hidden="true">/</span>
      <a href="${prefix}/#unit-${l.unit.n}">Unit ${l.unit.n}: ${l.unit.name}</a><span aria-hidden="true">/</span>
      <span>Lesson ${l.pos}</span>
    </nav>
    <h1>${l.title}</h1>
    <p class="es">${l.es}</p>
    <div class="lesson-meta">
      <span class="tag tag--unit">Unit ${l.unit.n}</span>
      <span class="tag">Lesson ${l.n} of ${total}</span>
      <span class="tag">${l.mins} min</span>
      ${l.video ? `<span class="tag">Video ${l.video.len}</span>` : ''}
    </div>
  </div>

  <div class="lesson-grid">
    <div>
      <ul class="cando-list">
        ${l.can.map((c) => `<li>${c}</li>`).join('\n        ')}
      </ul>

      ${l.video ? `
      <div class="video-card">
        <div class="video-frame">
          <iframe src="https://www.youtube-nocookie.com/embed/${l.video.id}?rel=0&amp;modestbranding=1"
            title="${esc(l.video.title)} — ${esc(l.video.channel)}"
            loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
        </div>
        <div class="video-meta">
          <span class="vt">${l.video.title}</span>
          <span class="vc">${l.video.channel} · ${l.video.len}</span>
          ${l.listen ? '<span class="vl" style="display:block;margin-top:6px;font-size:.86rem;color:var(--ink-50)">Listening practice. The audio is in Spanish on purpose: listen once without subtitles, then again with them.</span>' : ''}${l.esVideo ? '<span class="vl" style="display:block;margin-top:6px;font-size:.86rem;color:var(--ink-50)">This video explains the point in Spanish. The English explanation is on this page, so read the lesson first and use the video as a second pass.</span>' : ''}
          <a href="https://www.youtube.com/watch?v=${l.video.id}" target="_blank" rel="noopener">Watch on YouTube ↗</a>
        </div>
      </div>
      ` : ''}
      ${l.video2 ? `<div class="video-card">
        <div class="video-frame">
          <iframe src="https://www.youtube-nocookie.com/embed/${l.video2.id}?rel=0&amp;modestbranding=1"
            title="${esc(l.video2.title)} — ${esc(l.video2.channel)}"
            loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
        </div>
        <div class="video-meta">
          <span class="vt">${l.video2.title}</span>
          <span class="vc">${l.video2.channel} · ${l.video2.len}</span>
          <a href="https://www.youtube.com/watch?v=${l.video2.id}" target="_blank" rel="noopener">Watch on YouTube ↗</a>
        </div>
      </div>` : ''}
      ${l.video ? `<p class="small" style="margin:6px 0 0">Video by ${l.video.channel}. If it will not play here, the link opens it on YouTube.</p>` : ''}

      <div class="prose">
        ${sections}
        ${renderVocab(l.vocab)}
        ${renderExercises(l.ex, '')}
        ${l.speak ? `<div class="speak"><b>Say it out loud</b><p style="margin:0">${l.speak}</p></div>` : ''}
      </div>

      <div class="pager">
        ${prev ? `<a href="${prefix}/lesson/${prev.slug}/"><span>← Lesson ${prev.pos}</span>${prev.title}</a>` : `<a href="${prefix}/"><span>← Back</span>Course home</a>`}
        ${next ? `<a href="${prefix}/lesson/${next.slug}/" style="text-align:right"><span>Lesson ${next.pos} →</span>${next.title}</a>` : (ctx.noTest ? `<a href="${prefix}/" style="text-align:right"><span>Back</span>Course home</a>` : `<a href="${prefix}/test/" style="text-align:right"><span>Next →</span>The ${ctx.level} practice test</a>`)}
      </div>
    </div>

    <aside class="side">
      ${ctx.noindex ? '' : `<div class="side-card punch-card">
        <h3>Your progress</h3>
        <div class="punch">
          ${(ctx.list || lessons).map((x) => `<i data-slug="${x.slug}" class="${x.slug === l.slug ? 'now' : ''}" title="Lesson ${x.slug}"></i>`).join('')}
        </div>
        <p class="small" style="margin:0 0 10px"><span data-count>0</span> of ${ctx.total || TOTAL} done</p>
        <button class="btn btn--sm btn--block done-btn" id="mark-done" data-slug="${l.slug}" aria-pressed="false">Mark this lesson done</button>
      </div>`}
      <div class="side-card">
        <h3>In this lesson</h3>
        <ol>${toc}</ol>
      </div>
      ${l.video ? `
      <div class="side-card">
        <h3>${l.listen ? 'Listening' : 'Video'}</h3>
        <p class="small" style="margin:0 0 8px">${l.video.channel}<br>${l.video.len}${l.listen ? '<br>Spanish audio, on purpose' : ''}${l.esVideo ? '<br>Explained in Spanish' : ''}</p>
        <a class="small" href="https://www.youtube.com/watch?v=${l.video.id}" target="_blank" rel="noopener">Open on YouTube ↗</a>
      </div>      ` : ''}
    </aside>
  </div>
</div>
</main>`;

  return page({
    title: `${l.title} — I Learn Spanish ${ctx.level || 'A1'}, lesson ${l.n}`,
    description: `${l.es}. ${l.can[0]}. ${ctx.level || 'A1'} Spanish lesson explained in English, with video and practice.`,
    body,
    unit: l.unit,
    canonical: `${prefix}/lesson/${l.slug}/`,
    noindex: !!ctx.noindex,
    simple: !!ctx.simple,
    total: ctx.total || TOTAL
  });
}

/* ---------------- vocabulary ---------------- */
function vocabPage() {
  const seen = new Set();
  const groups = [];
  units.forEach((u) => u.lessons.forEach((l) => {
    const rows = (l.vocab || []).filter((v) => {
      const k = v.es.toLowerCase() + '|' + v.en.toLowerCase();
      if (seen.has(k)) return false;
      seen.add(k);
      return true;
    });
    if (rows.length) groups.push({ u, l, rows });
  }));
  const total = groups.reduce((a, g) => a + g.rows.length, 0);

  const body = `<main id="main">
<div class="wrap" style="padding-top:40px">
  <p class="kicker" style="--unit:var(--blue)">Reference</p>
  <h1 style="font-size:clamp(2rem,4.5vw,3rem);margin-bottom:10px">The words, all of them</h1>
  <p class="lede">Every word taught in the course, in the order you meet it. Search in Spanish or English, or filter by unit. Hide the English column and use it as a self-test.</p>

  <div class="tools">
    <input class="search" id="vocab-search" type="search" placeholder="Search a word…" aria-label="Search vocabulary">
    <button class="chip" data-unit-filter="all" aria-pressed="true">All</button>
    ${units.map((u) => `<button class="chip" data-unit-filter="${u.n}" aria-pressed="false">Unit ${u.n}</button>`).join('')}
    <button class="toggle" id="hide-en" aria-pressed="false">Hide English</button>
    <span class="count" id="vocab-count">${total} words</span>
  </div>

  <div id="vocab-body">
  ${groups.map((g) => `<div class="vocab-group" data-group style="margin-bottom:30px">
    <h3 style="margin:0 0 8px;font-size:1.02rem"><span style="color:var(--ink-50);font-weight:600">${g.u.n}.${g.l.indexInUnit}</span> ${g.l.title}</h3>
    <div class="table-wrap"><table class="vocab-table">
      <thead><tr><th scope="col">Spanish</th><th scope="col">English</th><th scope="col">Say it</th></tr></thead>
      <tbody>
      ${g.rows.map((v) => `<tr data-unit="${g.u.n}" data-search="${esc((v.es + ' ' + v.en).toLowerCase())}"><td>${v.es}</td><td class="en">${v.en}</td><td class="say">${v.say || ''}</td></tr>`).join('\n      ')}
      </tbody>
    </table></div>
  </div>`).join('\n  ')}
  </div>
</div>
</main>`;
  return page({
    title: 'Spanish A1 vocabulary — every word in the course',
    description: `All ${total} Spanish words taught in the A1 course, grouped by lesson, searchable, with pronunciation.`,
    body,
    unit: { color: 'blue', tint: 'rgba(43,86,127,.12)' },
    canonical: '/vocabulary/'
  });
}

/* ---------------- grammar ---------------- */
function grammarPage() {
  const body = `<main id="main">
<div class="wrap" style="padding-top:40px">
  <p class="kicker" style="--unit:var(--plum)">Reference</p>
  <h1 style="font-size:clamp(2rem,4.5vw,3rem);margin-bottom:10px">Grammar, in the order you learn it</h1>
  <p class="lede">The rules from every lesson, compressed to the lines worth remembering. Each one links back to the lesson that explains it properly.</p>
  ${units.map((u) => `<div style="margin:34px 0 0">
    <h2 style="font-size:1.3rem;margin-bottom:12px">Unit ${u.n} · ${u.name}</h2>
    ${u.lessons.filter((l) => l.key && l.key.length).map((l) => `<div class="grammar-item" style="border-left:6px solid var(${COLORS[u.color] || '--red'})">
      <h3><a href="/lesson/${l.slug}/">${l.slug} · ${l.title}</a></h3>
      <ul>${l.key.map((k) => `<li>${k}</li>`).join('')}</ul>
    </div>`).join('\n    ')}
  </div>`).join('\n  ')}
</div>
</main>`;
  return page({
    title: 'Spanish A1 grammar reference',
    description: 'Every grammar rule in the A1 course, summarised by unit and lesson, with links to the full explanations.',
    body,
    unit: { color: 'plum', tint: 'rgba(116,66,92,.12)' },
    canonical: '/grammar/'
  });
}

/* ---------------- test ---------------- */
function testPage() {
  const totalQ = testSections.reduce((a, s) => a + s.questions.length, 0);
  const body = `<main id="main">
<div class="wrap" style="padding-top:40px">
  <p class="kicker" style="--unit:var(--green)">A1 practice test</p>
  <h1 style="font-size:clamp(2rem,4.5vw,3rem);margin-bottom:10px">Could you pass A1?</h1>
  <p class="lede">${totalQ} questions in five parts, in the shape of a real A1 exam: vocabulary, grammar, reading, translation and a short writing task. Answer them without looking anything up, then check the score at the top.</p>

  <div class="test-score" id="test-score">
    <b><span data-score-n>0</span>/<span data-score-total>${totalQ}</span></b>
    <span class="bar"><i></i></span>
    <span class="small" style="color:rgba(251,243,228,.75)">Score updates as you answer</span>
  </div>

  ${testSections.map((s, si) => `<div class="test-section">
    <h2>Part ${si + 1} · ${s.title}</h2>
    <p class="small" style="margin-bottom:16px">${s.intro || ''}</p>
    ${s.passage ? `<div class="dialogue" style="margin-bottom:18px">${s.passage.map((p) => `<p style="margin:0 0 8px">${p}</p>`).join('')}</div>` : ''}
    ${(s.questions || []).map((q, i) => {
      const n = `<span class="qn">${si + 1}.${i + 1}</span>`;
      if (q.opts) {
        return `<div class="ex" data-type="choice">
      <p class="ex-q">${n}<span>${q.q}</span></p>
      <div class="opts">${q.opts.map((o, j) => `<button class="opt" data-correct="${j === q.a ? '1' : '0'}"><span class="mark-letter">${'ABCD'[j]}</span><span>${o}</span></button>`).join('')}</div>
      <div class="ex-fb" data-why="${esc(q.e || '')}"></div>
    </div>`;
      }
      const answers = Array.isArray(q.a) ? q.a : [q.a];
      return `<div class="ex" data-type="type" data-answers="${esc(answers.join('|'))}">
      <p class="ex-q">${n}<span>${q.q}</span></p>
      <input class="type-in" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Your answer">
      <div class="ex-actions"><button class="btn btn--sm ex-check">Check</button><button class="toggle ex-reveal" type="button">Show answer</button></div>
      <div class="ex-fb" data-why="${esc(q.e || '')}"></div>
    </div>`;
    }).join('\n    ')}
  </div>`).join('\n  ')}

  <div class="speak" style="margin-top:40px">
    <b>The speaking part</b>
    <p style="margin:0 0 8px">No app can mark this, so mark it yourself. Record yourself on your phone and listen back. You are at A1 if you can do all six without reading:</p>
    <ol style="margin:0;padding-left:20px">
      <li>Say your name, your age, where you are from and where you live.</li>
      <li>Describe your family: how many people, who they are, one thing about each.</li>
      <li>Describe your normal day, from waking up to going to bed, with times.</li>
      <li>Order a coffee and a sandwich, ask the price, and ask for the bill.</li>
      <li>Ask where the station is, and understand the answer: right, left, straight on.</li>
      <li>Say what you are going to do next weekend, and what the weather will be like.</li>
    </ol>
  </div>

  <div class="speak" style="margin-top:20px;border-color:var(--blue);background:rgba(43,86,127,.06)">
    <b style="color:var(--blue)">The writing part</b>
    <p style="margin:0 0 8px">Write a short message to a friend (60–80 words) telling them: where you live, what you do, what you did this week, and what you are going to do at the weekend. Use at least one <em>hay</em>, one <em>estar</em>, one <em>tener</em> and one <em>ir a</em>.</p>
    <details>
      <summary>Show a model answer</summary>
      <p style="margin:10px 0 0">Hola Ana: ¿Qué tal? Vivo en un piso pequeño en el centro, cerca de la estación. Hay dos habitaciones y una cocina grande. Trabajo en un banco de lunes a viernes. Esta semana he trabajado mucho y el jueves he ido al médico. El sábado voy a ir al mercado por la mañana y por la tarde vamos a cenar en casa de mis padres. ¿Quieres venir? Un abrazo.</p>
    </details>
  </div>

  <p class="small" style="margin-top:26px;max-width:70ch">A rough guide: ${Math.round(totalQ * 0.8)}+ correct is comfortable A1, ${Math.round(totalQ * 0.6)}+ is close, and below that pick the units you missed and work through them again. The test is a self-check, not a certificate.</p>
</div>
</main>`;
  return page({
    title: 'Spanish A1 practice test',
    description: `${totalQ} questions in five parts: vocabulary, grammar, reading, translation and writing. Marked as you answer.`,
    body,
    unit: { color: 'green', tint: 'rgba(42,101,83,.12)' },
    canonical: '/test/'
  });
}


/* ---------------- level picker ---------------- */
function picker() {
  const levels = [
    { code: 'A1', name: 'Beginner', live: true, color: '--red', tint: 'rgba(201,60,28,.13)',
      blurb: 'Sounds and spelling, greetings and introductions, the present tense, the past week, food and shopping, the city and travel. The whole of CEFR A1, in ' + TOTAL + ' lessons, with a review lesson after every unit and a practice test at the end.' },
    { code: 'A2', name: 'Elementary', live: true, href: '/a2/', color: '--gold', tint: 'rgba(240,169,59,.16)',
      blurb: 'The story past and the imperfect, and the contrast that takes most learners years, the imperative, comparison, the future and conditional, relatives, por and para, and how to complain politely. All ' + A2_UNITS_PLANNED + ' units, ' + A2TOTAL + ' lessons, and a practice test at the end.' },
    { code: 'B1', name: 'Intermediate', live: true, href: '/b1/', color: '--green', tint: 'rgba(42,101,83,.12)',
      blurb: 'The subjunctive in full, the compound tenses, the conditional and the hypothetical, reported speech, relatives and connectors, and the functions: narrating at length, advising, complaining, and the formal email. All ' + B1_UNITS_PLANNED + ' units, ' + B1TOTAL + ' lessons and a practice test.' },
    { code: 'B2', name: 'Upper intermediate', live: true, href: '/b2/', color: '--blue', tint: 'rgba(43,86,127,.12)',
      blurb: 'The whole subjunctive system finished, passives and impersonals, conditionals and regret, reported speech, register and the written argument, and how people actually talk. All ' + B2_UNITS_PLANNED + ' units, ' + B2TOTAL + ' lessons and a practice test.' }
  ];

  const body = `<main id="main">
<section class="hero">
  <div class="wrap">
    <p class="kicker" style="--unit:var(--red)">Spanish · CEFR A1 to B2 · taught in English</p>
    <h1>Four courses,<br><span class="outline">one language.</span></h1>
    <p class="lede">Each level is a complete course, not a sampler: every grammar point explained in plain English, a teacher on video for every lesson, and enough practice to actually drill it. Start where you are.</p>
    <div class="hero-actions">
      <a class="btn" href="/start/">Where do I start? Take the placement test →</a>
      <a class="btn btn--ghost" href="${P}/">Go straight to A1</a>
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="section-head">
      <div>
        <h2 style="margin:0">The four levels</h2>
        <p>All four levels are live and complete, A1 to B2.</p>
      </div>
    </div>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(232px,1fr));gap:16px">
      ${levels.map((l) => `<div style="--unit:var(${l.color});background:${l.tint};border:1.5px solid var(--line);border-radius:14px;padding:18px 18px 16px;box-shadow:var(--shadow-sm)">
        <div style="display:flex;align-items:baseline;justify-content:space-between;gap:10px;margin-bottom:6px">
          <strong style="font-family:var(--font-display);font-size:1.5rem">${l.code}</strong>
          <span class="tag">${l.live ? 'Live' : 'In build'}</span>
        </div>
        <div style="font-weight:600;margin-bottom:6px">${l.name}</div>
        <p style="margin:0 0 12px;font-size:.9rem;color:var(--ink-50)">${l.blurb}</p>
        ${l.live ? `<a class="btn btn--sm" href="${l.href || P + '/'}">Start ${l.code} →</a>` : `<span class="small" style="color:var(--ink-50)">Not open yet</span>`}
      </div>`).join('\n      ')}
    </div>
  </div>
</section>

<section class="section section--tight">
  <div class="wrap">
    <div class="note note--tip">
      <b>How the levels work</b>
      <p style="margin:6px 0 0">Each level is self-contained: its own lessons, vocabulary, grammar reference and test. Progress is kept separately for each level, in this browser only. Nothing is uploaded and there is no account.</p>
    </div>
  </div>
</section>
</main>`;

  return page({
    title: 'I Learn Spanish — complete Spanish courses, A1 to B2',
    description: 'Four complete Spanish courses, A1 to B2, taught in English: every grammar point explained, a teacher on video for every lesson, and practice that drills it.',
    body,
    simple: true,
    canonical: '/'
  });
}

/* ---------------- placement test ---------------- */
function placementPage() {
  const qs = placementQs;
  const body = `<main id="main">
<div class="wrap" style="padding:40px 22px 80px;max-width:860px">
  <p class="kicker" style="--unit:var(--blue)">Placement</p>
  <h1 style="font-size:clamp(2rem,4.5vw,3rem);margin-bottom:10px">Where do I start?</h1>
  <p class="lede">${qs.length} questions, no time limit, nothing recorded. Answer them without looking anything up, and you get a level to start at. Guessing is fine: a wrong answer only tells you where to begin.</p>

  <div id="pl-result" class="note note--tip" hidden></div>

  <div class="ex-wrap" id="placement">
    <h2 style="margin:0 0 4px">The questions</h2>
    <p class="small" style="margin:0 0 16px">Every answer explains itself as you go.</p>
    ${qs.map((q, i) => `<div class="ex pl" data-band="${q.band}" data-type="choice">
      <p class="ex-q"><span class="qn">${i + 1}</span><span>${q.q}</span></p>
      <div class="opts">${q.opts.map((o, j) => `<button class="opt" data-correct="${j === q.a ? '1' : '0'}"><span class="mark-letter">${'ABCD'[j]}</span><span>${o}</span></button>`).join('')}</div>
      <div class="ex-fb" data-why="${esc(q.e || '')}"></div>
    </div>`).join('\n    ')}
  </div>
</div>
<script>
(function () {
  var done = false;
  function tally() {
    var all = document.querySelectorAll('.ex.pl');
    if (document.querySelectorAll('.ex.pl[data-answered="1"]').length !== all.length) return;
    if (done) return;
    done = true;
    var a1 = 0, a2 = 0, c = 0;
    Array.prototype.forEach.call(all, function (ex) {
      if (ex.getAttribute('data-right') !== '1') return;
      var b = ex.getAttribute('data-band');
      if (b === 'A1') a1++; else if (b === 'A2') a2++; else c++;
    });
    var level, why;
    if (a1 < 6) { level = 'A1'; why = 'Start at the beginning of A1. That is not a bad place to be: the first four lessons will feel easy and the rest will not.'; }
    else if (a2 < 4) { level = 'A1'; why = 'You have the basics. Start at A1 and move quickly: units 1 to 4 will be revision, and unit 5 onwards is where the course starts earning its keep.'; }
    else if (a2 >= 8 && c >= 4) { level = 'B1'; why = 'You are past A1 and A2 on paper. B1 is where you should start. A written test cannot tell B1 from B2 honestly, so treat the first few B1 lessons as the real test.'; }
    else { level = 'A2'; why = 'A1 is behind you and A2 is the right place to start: the story past, the imperfect, the imperative and comparison.'; }
    var box = document.getElementById('pl-result');
    var link = level === 'A1' ? '<a class="btn btn--sm" href="/a1/" style="margin-top:10px">Start A1 →</a>'
      : level === 'A2' ? '<a class="btn btn--sm" href="/a2/" style="margin-top:10px">Start A2 →</a>'
      : '<a class="btn btn--sm" href="/b1/" style="margin-top:10px">Start B1 →</a><p class="small" style="margin:10px 0 0">B1 is the honest starting point, not B2: a written test cannot tell B1 from B2 reliably. If the first three B1 units feel easy, move up to B2.</p>';
    box.innerHTML = '<b>Start at ' + level + '.</b><p style="margin:6px 0 0">' + why + '</p>' + link;
    box.hidden = false;
    box.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
  document.addEventListener('click', function () { setTimeout(tally, 80); });
})();
</script>
</main>`;

  return page({
    title: 'Where do I start? — I Learn Spanish placement test',
    description: 'A short placement test that tells you which Spanish level to start at, A1 or A2, or whether to begin at B1.',
    body,
    simple: true,
    canonical: '/start/'
  });
}


/* ---------------- A2 (in build) ---------------- */
const A2_UNITS_PLANNED = 7;
const a2Lessons = [];
a2units.forEach((u) => u.lessons.forEach((l, i) => {
  l.unit = u;
  l.indexInUnit = i + 1;
  l.n = a2Lessons.length + 1;
  l.pos = l.n;
  a2Lessons.push(l);
}));
const A2TOTAL = a2Lessons.length;

/* The same, for A2. */
for (const l of a2Lessons) if (l.ex) balanceAnswerPositions(l.ex, `es|a2|${l.slug}`);
for (const s of a2TestSections) if (s.questions) balanceAnswerPositions(s.questions, `es|a2|test|${s.title}`);
const a2ctx = { list: a2Lessons, total: A2TOTAL, prefix: '/a2', level: 'A2', noTest: false, noindex: false, simple: true };

function a2Home() {
  const body = `<main id="main">
<div class="wrap" style="padding:40px 22px 70px;max-width:860px">
  <p class="kicker" style="--unit:var(--gold)">CEFR A2 · ${A2TOTAL} lessons · taught in English</p>
  <h1 style="font-size:clamp(2rem,4.5vw,3rem);margin-bottom:10px">Spanish, further.</h1>
  <p class="lede">A complete A2 course: the story past and the imperfect and the contrast that takes most learners years, the imperative, comparison, the future and the conditional, relatives, por and para, and how to complain politely. All ${A2_UNITS_PLANNED} units, ${A2TOTAL} lessons, twenty exercises each, every point explained in English.</p>
  <p style="margin:20px 0 0;display:flex;gap:10px;flex-wrap:wrap"><a class="btn" href="/a2/lesson/${a2Lessons[0].slug}/">Start with lesson 1 →</a><a class="btn btn--ghost" href="/a2/test/">Take the A2 test →</a></p>
  ${a2units.map((u) => `<div style="margin:30px 0 0">
    <h2 style="font-size:1.2rem;margin-bottom:10px">Unit ${u.n} · ${u.name}</h2>
    <ul class="lessons">
      ${u.lessons.map((l) => `<li><a href="/a2/lesson/${l.slug}/"><span class="ln">${String(l.n).padStart(2, '0')}</span><span class="lt">${l.title}<em>${l.es}</em></span><span class="lm">${l.mins} min</span></a></li>`).join('\n      ')}
    </ul>
  </div>`).join('\n  ')}
  <p class="small" style="margin-top:30px"><a href="/">← Back to the levels</a></p>
</div>
</main>`;
  return page({
    title: 'Spanish A2 course — ' + A2TOTAL + ' lessons, complete',
    description: 'The complete CEFR A2 Spanish course, taught in English: the two pasts and their contrast, the imperative, comparison, the future and conditional, relatives, por and para, and a practice test.',
    body,
    unit: { color: 'gold', tint: 'rgba(240,169,59,.16)' },
    simple: true,
    canonical: '/a2/',
    total: A2TOTAL
  });
}



/* ---------------- B1 (in build) ---------------- */
const B1_UNITS_PLANNED = 7;
const b1Lessons = [];
b1units.forEach((u) => u.lessons.forEach((l, i) => {
  l.unit = u;
  l.indexInUnit = i + 1;
  l.n = b1Lessons.length + 1;
  l.pos = l.n;
  b1Lessons.push(l);
}));
const B1TOTAL = b1Lessons.length;

/* The same, for B1. */
for (const l of b1Lessons) if (l.ex) balanceAnswerPositions(l.ex, `es|b1|${l.slug}`);
for (const s of b1TestSections) if (s.questions) balanceAnswerPositions(s.questions, `es|b1|test|${s.title}`);
const b1ctx = { list: b1Lessons, total: B1TOTAL, prefix: '/b1', level: 'B1', noTest: false, noindex: false, simple: true };

function b1Home() {
  const body = `<main id="main">
<div class="wrap" style="padding:40px 22px 70px;max-width:860px">
  <p class="kicker" style="--unit:var(--green)">CEFR B1 · ${B1TOTAL} lessons · taught in English</p>
  <h1 style="font-size:clamp(2rem,4.5vw,3rem);margin-bottom:10px">Spanish, properly.</h1>
  <p class="lede">A complete B1 course: the subjunctive in full, the compound pasts, the hypothetical conditional, reported speech, relatives and connectors, and the functions that make you sound like an adult in the language. All ${B1_UNITS_PLANNED} units, ${B1TOTAL} lessons, twenty exercises each.</p>
  <p style="margin:20px 0 0;display:flex;gap:10px;flex-wrap:wrap"><a class="btn" href="/b1/lesson/${b1Lessons[0].slug}/">Start with lesson 1 →</a><a class="btn btn--ghost" href="/b1/test/">Take the B1 test →</a></p>
  ${b1units.map((u) => `<div style="margin:30px 0 0">
    <h2 style="font-size:1.2rem;margin-bottom:10px">Unit ${u.n} · ${u.name}</h2>
    <ul class="lessons">
      ${u.lessons.map((l) => `<li><a href="/b1/lesson/${l.slug}/"><span class="ln">${String(l.n).padStart(2, '0')}</span><span class="lt">${l.title}<em>${l.es}</em></span><span class="lm">${l.mins} min</span></a></li>`).join('\n      ')}
    </ul>
  </div>`).join('\n  ')}
  <p class="small" style="margin-top:30px"><a href="/">← Back to the levels</a></p>
</div>
</main>`;
  return page({
    title: 'Spanish B1 course — ' + B1TOTAL + ' lessons, complete',
    description: 'The complete CEFR B1 Spanish course, taught in English: the subjunctive, the perfect tenses, the conditional and the hypothetical, reported speech, relatives, connectors, and a practice test.',
    body,
    unit: { color: 'green', tint: 'rgba(42,101,83,.12)' },
    simple: true,
    canonical: '/b1/',
    total: B1TOTAL
  });
}


/* ---------------- B2 (in build) ---------------- */
const B2_UNITS_PLANNED = 7;
const b2Lessons = [];
b2units.forEach((u) => u.lessons.forEach((l, i) => {
  l.unit = u;
  l.indexInUnit = i + 1;
  l.n = b2Lessons.length + 1;
  l.pos = l.n;
  b2Lessons.push(l);
}));
const B2TOTAL = b2Lessons.length;
for (const l of b2Lessons) if (l.ex) balanceAnswerPositions(l.ex, `es|b2|${l.slug}`);
for (const s of b2TestSections) if (s.questions) balanceAnswerPositions(s.questions, `es|b2|test|${s.title}`);
const b2ctx = { list: b2Lessons, total: B2TOTAL, prefix: '/b2', level: 'B2', noTest: false, noindex: false, simple: true };

function b2Home() {
  const body = `<main id="main">
<div class="wrap" style="padding:40px 22px 70px;max-width:860px">
  <p class="kicker" style="--unit:var(--blue)">CEFR B2 · ${B2TOTAL} lessons · taught in English</p>
  <h1 style="font-size:clamp(2rem,4.5vw,3rem);margin-bottom:10px">Spanish, with the edges on.</h1>
  <p class="lede">A complete B2 course: the whole subjunctive system finished, the passives and impersonal constructions, conditionals and regret, reported speech, register and the written argument, and the Spanish people actually speak. All ${B2_UNITS_PLANNED} units, ${B2TOTAL} lessons, twenty exercises each.</p>
  <p style="margin:20px 0 0;display:flex;gap:10px;flex-wrap:wrap"><a class="btn" href="/b2/lesson/${b2Lessons[0].slug}/">Start with lesson 1 →</a><a class="btn btn--ghost" href="/b2/test/">Take the B2 test →</a></p>
  ${b2units.map((u) => `<div style="margin:30px 0 0">
    <h2 style="font-size:1.2rem;margin-bottom:10px">Unit ${u.n} · ${u.name}</h2>
    <ul class="lessons">
      ${u.lessons.map((l) => `<li><a href="/b2/lesson/${l.slug}/"><span class="ln">${String(l.n).padStart(2, '0')}</span><span class="lt">${l.title}<em>${l.es}</em></span><span class="lm">${l.mins} min</span></a></li>`).join('\n      ')}
    </ul>
  </div>`).join('\n  ')}
  <p class="small" style="margin-top:30px"><a href="/">← Back to the levels</a></p>
</div>
</main>`;
  return page({
    title: 'Spanish B2 course — ' + B2TOTAL + ' lessons, complete',
    description: 'The complete CEFR B2 Spanish course, taught in English: the full subjunctive system, impersonal and passive constructions, conditionals and regret, reported speech, register, connectors and the written argument, plus a practice test.',
    body,
    unit: { color: 'blue', tint: 'rgba(43,86,127,.12)' },
    simple: true,
    canonical: '/b2/',
    total: B2TOTAL
  });
}

/* ---------------- A2 test (in build) ---------------- */
function a2TestPage() {
  const totalQ = a2TestSections.reduce((a, s) => a + (s.questions || []).length, 0);
  const body = `<main id="main">
<div class="wrap" style="padding:40px 22px 70px;max-width:860px">
  <p class="kicker" style="--unit:var(--green)">A2 practice test</p>
  <h1 style="font-size:clamp(2rem,4.5vw,3rem);margin-bottom:10px">Could you pass A2?</h1>
  <p class="lede">${totalQ} questions in five parts, in the shape of a real A2 exam: vocabulary, grammar, reading, translation and a short writing task. Answer them without looking anything up, then check the score at the top.</p>

  <div class="test-score" id="test-score">
    <b><span data-score-n>0</span>/<span data-score-total>${totalQ}</span></b>
    <span class="bar"><i></i></span>
    <span class="small" style="color:rgba(251,243,228,.75)">Score updates as you answer</span>
  </div>

  ${a2TestSections.map((s, si) => `<div class="test-section">
    <h2>Part ${si + 1} · ${s.title}</h2>
    <p class="small" style="margin-bottom:16px">${s.intro || ''}</p>
    ${s.passage ? `<div class="dialogue" style="margin-bottom:18px">${s.passage.map((pp) => `<p style="margin:0 0 8px">${pp}</p>`).join('')}</div>` : ''}
    ${(s.questions || []).map((q, i) => {
      const n = `<span class="qn">${si + 1}.${i + 1}</span>`;
      if (q.opts) {
        return `<div class="ex" data-type="choice">
      <p class="ex-q">${n}<span>${q.q}</span></p>
      <div class="opts">${q.opts.map((o, j) => `<button class="opt" data-correct="${j === q.a ? '1' : '0'}"><span class="mark-letter">${'ABCD'[j]}</span><span>${o}</span></button>`).join('')}</div>
      <div class="ex-fb" data-why="${esc(q.e || '')}"></div>
    </div>`;
      }
      const answers = Array.isArray(q.a) ? q.a : [q.a];
      return `<div class="ex" data-type="type" data-answers="${esc(answers.join('|'))}">
      <p class="ex-q">${n}<span>${q.q}</span></p>
      <input class="type-in" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Your answer">
      <div class="ex-actions"><button class="btn btn--sm ex-check">Check</button><button class="toggle ex-reveal" type="button">Show answer</button></div>
      <div class="ex-fb" data-why="${esc(q.e || '')}"></div>
    </div>`;
    }).join('\n    ')}
  </div>`).join('\n  ')}

  <div class="speak" style="margin-top:40px">
    <b>The speaking part</b>
    <p style="margin:0 0 8px">No app can mark this, so mark it yourself. Record yourself and listen back. You are at A2 if you can do all six without reading:</p>
    <ol style="margin:0;padding-left:20px">
      <li>Tell the story of a trip: where you went, how long for, what happened, and how it was.</li>
      <li>Describe someone you know well, and compare them with someone else.</li>
      <li>Explain what you are doing now, what you were doing at eight last night, and what you will do tomorrow.</li>
      <li>Give someone directions to your home, and tell them what not to do on the way.</li>
      <li>Complain politely about a problem in a hotel, and ask for it to be fixed.</li>
      <li>Say what you would do with a free month, and what you would like to change about your week.</li>
    </ol>
  </div>

  <div class="speak" style="margin-top:20px;border-color:var(--blue);background:rgba(43,86,127,.06)">
    <b style="color:var(--blue)">The writing part</b>
    <p style="margin:0 0 8px">${a2TestSections[4].task}</p>
    <details>
      <summary>Show a model answer</summary>
      <p style="margin:10px 0 0">${a2TestSections[4].model}</p>
    </details>
  </div>

  <p class="small" style="margin-top:26px;max-width:70ch">A rough guide: ${Math.round(totalQ * 0.8)}+ correct is comfortable A2, ${Math.round(totalQ * 0.6)}+ is close, and below that work through the units you missed again. The test is a self-check, not a certificate.</p>
</div>
</main>`;
  return page({
    title: 'Spanish A2 practice test',
    description: `${totalQ} questions in five parts: vocabulary, grammar, reading, translation and writing. Marked as you answer.`,
    body,
    unit: { color: 'green', tint: 'rgba(42,101,83,.12)' },
    canonical: '/a2/test/',
    noindex: false,
    total: A2TOTAL,
    simple: true
  });
}

function b1TestPage() {
  const totalQ = b1TestSections.reduce((a, s) => a + (s.questions || []).length, 0);
  const body = `<main id="main">
<div class="wrap" style="padding:40px 22px 70px;max-width:860px">
  <p class="kicker" style="--unit:var(--green)">B1 practice test</p>
  <h1 style="font-size:clamp(2rem,4.5vw,3rem);margin-bottom:10px">Could you pass B1?</h1>
  <p class="lede">${totalQ} questions in five parts, in the shape of a real B1 exam: vocabulary, grammar, reading, translation and a short writing task. Answer them without looking anything up, then check the score at the top.</p>

  <div class="test-score" id="test-score">
    <b><span data-score-n>0</span>/<span data-score-total>${totalQ}</span></b>
    <span class="bar"><i></i></span>
    <span class="small" style="color:rgba(251,243,228,.75)">Score updates as you answer</span>
  </div>

  ${b1TestSections.map((s, si) => `<div class="test-section">
    <h2>Part ${si + 1} · ${s.title}</h2>
    <p class="small" style="margin-bottom:16px">${s.intro || ''}</p>
    ${s.passage ? `<div class="dialogue" style="margin-bottom:18px">${s.passage.map((pp) => `<p style="margin:0 0 8px">${pp}</p>`).join('')}</div>` : ''}
    ${(s.questions || []).map((q, i) => {
      const n = `<span class="qn">${si + 1}.${i + 1}</span>`;
      if (q.opts) {
        return `<div class="ex" data-type="choice">
      <p class="ex-q">${n}<span>${q.q}</span></p>
      <div class="opts">${q.opts.map((o, j) => `<button class="opt" data-correct="${j === q.a ? '1' : '0'}"><span class="mark-letter">${'ABCD'[j]}</span><span>${o}</span></button>`).join('')}</div>
      <div class="ex-fb" data-why="${esc(q.e || '')}"></div>
    </div>`;
      }
      const answers = Array.isArray(q.a) ? q.a : [q.a];
      return `<div class="ex" data-type="type" data-answers="${esc(answers.join('|'))}">
      <p class="ex-q">${n}<span>${q.q}</span></p>
      <input class="type-in" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Your answer">
      <div class="ex-actions"><button class="btn btn--sm ex-check">Check</button><button class="toggle ex-reveal" type="button">Show answer</button></div>
      <div class="ex-fb" data-why="${esc(q.e || '')}"></div>
    </div>`;
    }).join('\n    ')}
  </div>`).join('\n  ')}

  <div class="speak" style="margin-top:40px">
    <b>The speaking part</b>
    <p style="margin:0 0 8px">No app can mark this, so mark it yourself. Record yourself and listen back. You are at A2 if you can do all six without reading:</p>
    <ol style="margin:0;padding-left:20px">
      <li>Tell the story of a trip: where you went, how long for, what happened, and how it was.</li>
      <li>Describe someone you know well, and compare them with someone else.</li>
      <li>Explain what you are doing now, what you were doing at eight last night, and what you will do tomorrow.</li>
      <li>Give someone directions to your home, and tell them what not to do on the way.</li>
      <li>Complain politely about a problem in a hotel, and ask for it to be fixed.</li>
      <li>Say what you would do with a free month, and what you would like to change about your week.</li>
    </ol>
  </div>

  <div class="speak" style="margin-top:20px;border-color:var(--blue);background:rgba(43,86,127,.06)">
    <b style="color:var(--blue)">The writing part</b>
    <p style="margin:0 0 8px">${b1TestSections[4].task}</p>
    <details>
      <summary>Show a model answer</summary>
      <p style="margin:10px 0 0">${b1TestSections[4].model}</p>
    </details>
  </div>

  <p class="small" style="margin-top:26px;max-width:70ch">A rough guide: ${Math.round(totalQ * 0.8)}+ correct is comfortable A2, ${Math.round(totalQ * 0.6)}+ is close, and below that work through the units you missed again. The test is a self-check, not a certificate.</p>
</div>
</main>`;
  return page({
    title: 'Spanish B1 practice test',
    description: `${totalQ} questions in five parts: vocabulary, grammar, reading, translation and writing. Marked as you answer.`,
    body,
    unit: { color: 'green', tint: 'rgba(42,101,83,.12)' },
    canonical: '/b1/test/',
    noindex: false,
    total: A2TOTAL,
    simple: true
  });
}

function b2TestPage() {
  const totalQ = b2TestSections.reduce((a, s) => a + (s.questions || []).length, 0);
  const body = `<main id="main">
<div class="wrap" style="padding:40px 22px 70px;max-width:860px">
  <p class="kicker" style="--unit:var(--green)">B2 practice test</p>
  <h1 style="font-size:clamp(2rem,4.5vw,3rem);margin-bottom:10px">Could you pass B2?</h1>
  <p class="lede">${totalQ} questions in five parts, in the shape of a real B2 exam: vocabulary, grammar, usage, reading and a short writing task. Answer them without looking anything up, then check the score at the top.</p>

  <div class="test-score" id="test-score">
    <b><span data-score-n>0</span>/<span data-score-total>${totalQ}</span></b>
    <span class="bar"><i></i></span>
    <span class="small" style="color:rgba(251,243,228,.75)">Score updates as you answer</span>
  </div>

  ${b2TestSections.map((s, si) => `<div class="test-section">
    <h2>Part ${si + 1} · ${s.title}</h2>
    <p class="small" style="margin-bottom:16px">${s.intro || ''}</p>
    ${s.passage ? `<div class="dialogue" style="margin-bottom:18px">${s.passage.map((pp) => `<p style="margin:0 0 8px">${pp}</p>`).join('')}</div>` : ''}
    ${(s.questions || []).map((q, i) => {
      const n = `<span class="qn">${si + 1}.${i + 1}</span>`;
      if (q.opts) {
        return `<div class="ex" data-type="choice">
      <p class="ex-q">${n}<span>${q.q}</span></p>
      <div class="opts">${q.opts.map((o, j) => `<button class="opt" data-correct="${j === q.a ? '1' : '0'}"><span class="mark-letter">${'ABCD'[j]}</span><span>${o}</span></button>`).join('')}</div>
      <div class="ex-fb" data-why="${esc(q.e || '')}"></div>
    </div>`;
      }
      const answers = Array.isArray(q.a) ? q.a : [q.a];
      return `<div class="ex" data-type="type" data-answers="${esc(answers.join('|'))}">
      <p class="ex-q">${n}<span>${q.q}</span></p>
      <input class="type-in" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Your answer">
      <div class="ex-actions"><button class="btn btn--sm ex-check">Check</button><button class="toggle ex-reveal" type="button">Show answer</button></div>
      <div class="ex-fb" data-why="${esc(q.e || '')}"></div>
    </div>`;
    }).join('\n    ')}
  </div>`).join('\n  ')}

  <div class="speak" style="margin-top:40px">
    <b>The speaking part</b>
    <p style="margin:0 0 8px">No app can mark this, so mark it yourself. Record yourself and listen back. You are at A2 if you can do all six without reading:</p>
    <ol style="margin:0;padding-left:20px">
      <li>Argue a position for a minute: say what you think about remote work, concede the strongest objection, then answer it.</li>
      <li>Report a conversation you had last week, moving the tenses back and shifting the time words.</li>
      <li>Describe how you would have handled a past problem differently, with the third conditional.</li>
      <li>Explain a decision to someone who disagrees, using two connectors of cause and one of consequence.</li>
      <li>Talk about a change in yourself over the last ten years: what you were like, what happened, what you have become.</li>
      <li>Give a formal request out loud: ask a company to fix an error, with the conditional and the subjunctive.</li>
    </ol>
  </div>

  <div class="speak" style="margin-top:20px;border-color:var(--blue);background:rgba(43,86,127,.06)">
    <b style="color:var(--blue)">The writing part</b>
    <p style="margin:0 0 8px">${b2TestSections[4].task}</p>
    <details>
      <summary>Show a model answer</summary>
      <p style="margin:10px 0 0">${b2TestSections[4].model}</p>
    </details>
  </div>

  <p class="small" style="margin-top:26px;max-width:70ch">A rough guide: ${Math.round(totalQ * 0.8)}+ correct is comfortable B2, ${Math.round(totalQ * 0.6)}+ is close, and below that work through the units you missed again. The test is a self-check, not a certificate.</p>
</div>
</main>`;
  return page({
    title: 'Spanish B2 practice test',
    description: `${totalQ} questions in five parts: vocabulary, grammar, vocabulary, grammar, usage, reading and writing. Marked as you answer.`,
    body,
    unit: { color: 'red', tint: 'rgba(150,52,52,.10)' },
    canonical: '/b1/test/',
    noindex: false,
    total: B2TOTAL,
    simple: true
  });
}

/* ---------------- write ---------------- */
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(path.join(OUT, 'assets', 'fonts'), { recursive: true });
for (const f of fs.readdirSync('assets')) {
  const p = path.join('assets', f);
  if (fs.statSync(p).isFile()) fs.copyFileSync(p, path.join(OUT, 'assets', f));
}
for (const f of fs.readdirSync('assets/fonts')) {
  fs.copyFileSync(path.join('assets/fonts', f), path.join(OUT, 'assets', 'fonts', f));
}
// inline the font faces at the top of the stylesheet (one less request, no FOUT flash)
const fontsCss = fs.readFileSync('assets/fonts/fonts.css', 'utf8');
const styleCss = fs.readFileSync(path.join(OUT, 'assets', 'style.css'), 'utf8');
fs.writeFileSync(path.join(OUT, 'assets', 'style.css'), fontsCss + '\n' + styleCss);

const write = (rel, html) => {
  const p = path.join(OUT, rel);
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, html);
  return p;
};

/* The picker is the front door. A1 lives under /a1/ and is also written at its
   original paths, so an old link still opens the same page. */
write('index.html', picker());
write('start/index.html', placementPage());
const homeA1 = (html) => html.replace('i-learn-spanish.vercel.app/"', 'i-learn-spanish.vercel.app/a1/"');
write('a1/index.html', homeA1(relink(home())));
write('a1/vocabulary/index.html', canonicalA1(relink(vocabPage())));
write('a1/grammar/index.html', canonicalA1(relink(grammarPage())));
write('a1/test/index.html', canonicalA1(relink(testPage())));
write('vocabulary/index.html', canonicalA1(vocabPage()));
write('grammar/index.html', canonicalA1(grammarPage()));
write('test/index.html', canonicalA1(testPage()));
for (const l of lessons) {
  const html = lessonPage(l);
  write(`a1/lesson/${l.slug}/index.html`, canonicalA1(relink(html)));
  write(`lesson/${l.slug}/index.html`, canonicalA1(html));
}

// simple 404
/* A2 is in build: pages exist so the work can be reviewed, but nothing links
   here from the picker and every page is noindex until the level opens. */
write('a2/index.html', a2Home());
write('a2/test/index.html', a2TestPage());
for (const l of a2Lessons) write(`a2/lesson/${l.slug}/index.html`, lessonPage(l, a2ctx));

/* B1 is in build too: pages exist for review, every page noindex, nothing
   links here from the picker until the level is whole. */
write('b1/index.html', b1Home());
write('b1/test/index.html', b1TestPage());
write('b2/test/index.html', b2TestPage());

/* B2 is in build: pages exist for review, noindex, not linked from the picker. */
write('b2/index.html', b2Home());
for (const l of b2Lessons) write(`b2/lesson/${l.slug}/index.html`, lessonPage(l, b2ctx));
for (const l of b1Lessons) write(`b1/lesson/${l.slug}/index.html`, lessonPage(l, b1ctx));

write('404.html', page({
  title: 'Page not found — I Learn Spanish',
  description: 'That page does not exist.',
  body: `<main id="main"><div class="wrap" style="padding:80px 22px"><p class="kicker">404</p><h1>No está aquí.</h1><p class="lede">That page does not exist. The course starts at lesson 1.</p><a class="btn" href="/">Back to the course</a></div></main>`,
  canonical: '/404'
}));

console.log(`built ${lessons.length} lessons, ${units.length} units → ${OUT}/`);
