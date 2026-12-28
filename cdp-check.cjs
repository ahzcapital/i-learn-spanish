// Minimal CDP check: does the practice interaction actually work in a real browser?
const { spawn } = require('node:child_process');
const http = require('node:http');

const chrome = spawn('google-chrome', [
  '--headless=new', '--disable-gpu', '--no-sandbox', '--remote-debugging-port=9333',
  '--window-size=1200,900', 'about:blank'
], { stdio: 'ignore' });

const get = (url) => new Promise((res, rej) => {
  http.get(url, (r) => { let d = ''; r.on('data', (c) => (d += c)); r.on('end', () => res(d)); }).on('error', rej);
});
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

(async () => {
  await sleep(1500);
  const list = JSON.parse(await get('http://127.0.0.1:9333/json/list'));
  const page = list.find((t) => t.type === 'page');
  const ws = new WebSocket(page.webSocketDebuggerUrl);
  let id = 0;
  const pending = new Map();
  const send = (method, params) => new Promise((resolve) => {
    const myId = ++id;
    pending.set(myId, resolve);
    ws.send(JSON.stringify({ id: myId, method, params }));
  });
  ws.onmessage = (ev) => {
    const msg = JSON.parse(ev.data);
    if (msg.id && pending.has(msg.id)) { pending.get(msg.id)(msg.result); pending.delete(msg.id); }
  };
  await new Promise((r) => (ws.onopen = r));

  const evalJs = async (expr) => {
    const r = await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true });
    return r && r.result ? r.result.value : null;
  };

  await send('Page.enable');
  await send('Page.navigate', { url: 'https://i-learn-spanish.vercel.app/lesson/13/' });
  await sleep(3500);

  const before = await evalJs(`document.querySelectorAll('.ex').length`);
  // click the correct option of the first question, then a wrong one in the second
  const clicked = await evalJs(`(() => {
    const exs = document.querySelectorAll('.ex');
    const first = exs[0];
    const right = first.querySelector('.opt[data-correct="1"]');
    right.click();
    const second = exs[1];
    const wrong = second.querySelector('.opt[data-correct="0"]');
    wrong.click();
    return {
      count: exs.length,
      firstFeedback: first.querySelector('.ex-fb').className + ' | ' + first.querySelector('.ex-fb').textContent.slice(0,40),
      firstAnswered: first.getAttribute('data-answered'),
      firstRight: first.getAttribute('data-right'),
      secondRight: second.getAttribute('data-right'),
      secondHasCorrectMarked: !!second.querySelector('.opt.is-correct'),
      secondWrongMarked: !!second.querySelector('.opt.is-wrong')
    };
  })()`);

  // typing question
  const typed = await evalJs(`(() => {
    const ex = [...document.querySelectorAll('.ex')].find(e => e.dataset.type === 'type');
    const input = ex.querySelector('.type-in');
    input.value = 'ñ';
    ex.querySelector('.ex-check').click();
    return { answered: ex.getAttribute('data-answered'), right: ex.getAttribute('data-right'), fb: ex.querySelector('.ex-fb').textContent.slice(0,30) };
  })()`);

  // progress / localStorage
  const prog = await evalJs(`(() => {
    document.getElementById('mark-done').click();
    const raw = localStorage.getItem('ils:done:v1');
    const chip = document.querySelector('[data-count]').textContent;
    document.getElementById('mark-done').click();
    return { stored: raw, chipAfterMark: chip, afterUndo: localStorage.getItem('ils:done:v1') };
  })()`);

  // vocabulary search filter
  await send('Page.navigate', { url: 'https://i-learn-spanish.vercel.app/vocabulary/' });
  await sleep(2500);
  const vocab = await evalJs(`(() => {
    const s = document.getElementById('vocab-search');
    s.value = 'queso';
    s.dispatchEvent(new Event('input'));
    const visible = [...document.querySelectorAll('#vocab-body tr')].filter(r => r.style.display !== 'none').length;
    const count = document.getElementById('vocab-count').textContent;
    document.getElementById('hide-en').click();
    const hidden = document.querySelectorAll('.vocab-table .en.hidden').length;
    return { visible, count, hiddenAfterToggle: hidden };
  })()`);

  console.log(JSON.stringify({ before, clicked, typed, prog, vocab }, null, 1));
  ws.close();
  chrome.kill();
  process.exit(0);
})();
