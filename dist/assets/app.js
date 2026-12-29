/* I Learn Spanish — page behaviour */
(function () {
  'use strict';

  var KEY = 'ils:done:v1';
  var TOTAL = Number(document.documentElement.getAttribute('data-total') || 0);

  function readDone() {
    try {
      var raw = localStorage.getItem(KEY);
      var arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch (e) { return []; }
  }
  function writeDone(arr) {
    try { localStorage.setItem(KEY, JSON.stringify(arr)); } catch (e) {}
  }
  function norm(s) {
    return String(s || '')
      .toLowerCase()
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[¿?¡!.,;:"'`´’]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  /* ---------- progress ---------- */
  function paintProgress() {
    var done = readDone();
    var punch = document.querySelectorAll('.punch i');
    /* On a course page, count only the lessons of that course, so A1 and A2
       progress do not add up against one denominator. */
    var scoped = [];
    for (var p = 0; p < punch.length; p++) scoped.push(punch[p].getAttribute('data-slug'));
    var n = scoped.length ? done.filter(function (s) { return scoped.indexOf(s) > -1; }).length : done.length;
    var count = document.querySelectorAll('[data-count]');
    for (var i = 0; i < count.length; i++) count[i].textContent = String(n);

    var rows = document.querySelectorAll('[data-lesson-slug]');
    for (var j = 0; j < rows.length; j++) {
      var slug = rows[j].getAttribute('data-lesson-slug');
      if (done.indexOf(slug) > -1) rows[j].classList.add('done');
      else rows[j].classList.remove('done');
    }
    var punch = document.querySelectorAll('.punch i');
    for (var k = 0; k < punch.length; k++) {
      var s = punch[k].getAttribute('data-slug');
      punch[k].classList.toggle('done', done.indexOf(s) > -1);
    }
    var btn = document.getElementById('mark-done');
    if (btn) {
      var slug = btn.getAttribute('data-slug');
      var isDone = done.indexOf(slug) > -1;
      btn.setAttribute('aria-pressed', isDone ? 'true' : 'false');
      btn.textContent = isDone ? '✓ Done — tap to undo' : 'Mark this lesson done';
      btn.style.background = isDone ? 'var(--green)' : '';
    }
    var bar = document.querySelector('[data-progress-bar]');
    if (bar && TOTAL) bar.style.width = Math.round((done.length / TOTAL) * 100) + '%';
  }

  function toggleDone(slug) {
    var done = readDone();
    var i = done.indexOf(slug);
    if (i > -1) done.splice(i, 1); else done.push(slug);
    writeDone(done);
    paintProgress();
  }

  /* ---------- exercises ---------- */
  function setupExercises() {
    var exs = document.querySelectorAll('.ex');
    Array.prototype.forEach.call(exs, function (ex) {
      var type = ex.getAttribute('data-type');
      var fb = ex.querySelector('.ex-fb');

      if (type === 'choice') {
        var opts = ex.querySelectorAll('.opt');
        Array.prototype.forEach.call(opts, function (opt) {
          opt.addEventListener('click', function () {
            if (ex.getAttribute('data-answered') === '1') return;
            ex.setAttribute('data-answered', '1');
            var right = opt.getAttribute('data-correct') === '1';
            ex.setAttribute('data-right', right ? '1' : '0');
            Array.prototype.forEach.call(opts, function (o) {
              o.disabled = true;
              if (o.getAttribute('data-correct') === '1') o.classList.add('is-correct');
            });
            if (!right) opt.classList.add('is-wrong');
            if (fb) {
              fb.className = 'ex-fb show ' + (right ? 'ok' : 'no');
              fb.innerHTML = (right ? 'Correct. ' : 'Not quite. ') + '<span class="why">' + (fb.getAttribute('data-why') || '') + '</span>';
            }
            score();
          });
        });
      }

      if (type === 'type') {
        var input = ex.querySelector('.type-in');
        var check = ex.querySelector('.ex-check');
        var reveal = ex.querySelector('.ex-reveal');
        var answers = (ex.getAttribute('data-answers') || '').split('|');
        function run() {
          if (ex.getAttribute('data-answered') === '1') return;
          var val = norm(input.value);
          var right = answers.some(function (a) { return norm(a) === val; });
          ex.setAttribute('data-answered', '1');
          ex.setAttribute('data-right', right ? '1' : '0');
          input.disabled = true;
          input.style.borderColor = right ? 'var(--green)' : 'var(--red)';
          if (check) check.disabled = true;
          if (fb) {
            fb.className = 'ex-fb show ' + (right ? 'ok' : 'no');
            fb.innerHTML = (right ? 'Correct. ' : 'Answer: <b>' + answers[0] + '</b>. ') +
              '<span class="why">' + (fb.getAttribute('data-why') || '') + '</span>';
          }
          score();
        }
        if (check) check.addEventListener('click', run);
        if (input) input.addEventListener('keydown', function (e) { if (e.key === 'Enter') run(); });
        if (reveal) reveal.addEventListener('click', function () {
          ex.setAttribute('data-answered', '1');
          input.value = answers[0];
          input.disabled = true;
          if (check) check.disabled = true;
          if (fb) { fb.className = 'ex-fb show'; fb.innerHTML = 'Answer: <b>' + answers[0] + '</b>. <span class="why">' + (fb.getAttribute('data-why') || '') + '</span>'; }
        });
      }
    });
  }

  function score() {
    var box = document.getElementById('test-score');
    if (!box) return;
    var all = document.querySelectorAll('.ex');
    var right = document.querySelectorAll('.ex[data-right="1"]').length;
    var n = document.querySelector('[data-score-n]');
    var total = document.querySelector('[data-score-total]');
    var bar = box.querySelector('.bar i');
    if (n) n.textContent = String(right);
    if (total) total.textContent = String(all.length);
    if (bar) bar.style.width = (all.length ? Math.round((right / all.length) * 100) : 0) + '%';
  }

  /* ---------- vocab ---------- */
  function setupVocab() {
    var btn = document.getElementById('hide-en');
    if (btn) {
      btn.addEventListener('click', function () {
        var on = btn.getAttribute('aria-pressed') === 'true';
        btn.setAttribute('aria-pressed', on ? 'false' : 'true');
        btn.textContent = on ? 'Hide English' : 'Show English';
        var cells = document.querySelectorAll('.vocab-table .en');
        Array.prototype.forEach.call(cells, function (c) { c.classList.toggle('hidden', !on); });
      });
    }
    var search = document.getElementById('vocab-search');
    if (search) {
      var rows = document.querySelectorAll('#vocab-body tr[data-unit]');
      var chips = document.querySelectorAll('[data-unit-filter]');
      var active = 'all';
      var countEl = document.getElementById('vocab-count');
      function apply() {
        var q = norm(search.value);
        var shown = 0;
        Array.prototype.forEach.call(rows, function (r) {
          var u = r.getAttribute('data-unit');
          var okUnit = active === 'all' || u === active;
          var okText = !q || norm(r.getAttribute('data-search')).indexOf(q) > -1;
          var show = okUnit && okText;
          r.style.display = show ? '' : 'none';
          if (show) shown++;
        });
        Array.prototype.forEach.call(document.querySelectorAll('[data-group]'), function (g) {
          var any = false;
          Array.prototype.forEach.call(g.querySelectorAll('tr[data-unit]'), function (r) { if (r.style.display !== 'none') any = true; });
          g.style.display = any ? '' : 'none';
        });
        if (countEl) countEl.textContent = shown + ' words';
      }
      search.addEventListener('input', apply);
      Array.prototype.forEach.call(chips, function (c) {
        c.addEventListener('click', function () {
          active = c.getAttribute('data-unit-filter');
          Array.prototype.forEach.call(chips, function (x) { x.setAttribute('aria-pressed', x === c ? 'true' : 'false'); });
          apply();
        });
      });
      apply();
    }
  }

  /* ---------- boot ---------- */
  document.addEventListener('DOMContentLoaded', function () {
    paintProgress();
    setupExercises();
    setupVocab();
    var btn = document.getElementById('mark-done');
    if (btn) btn.addEventListener('click', function () { toggleDone(btn.getAttribute('data-slug')); });
    var jump = document.querySelectorAll('[data-jump]');
    Array.prototype.forEach.call(jump, function (a) {
      a.addEventListener('click', function (e) {
        var t = document.querySelector(a.getAttribute('href'));
        if (t) { e.preventDefault(); t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
      });
    });
  });
})();
