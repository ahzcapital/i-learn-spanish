// Screenshot a live page in real headless Chrome, optionally scrolled to a heading.
// node shot.cjs <url> <out.png> [text to scroll to]
const { spawn } = require('node:child_process');
const http = require('node:http');
const fs = require('node:fs');
const [url, out, scrollText] = process.argv.slice(2);
const chrome = spawn('google-chrome', ['--headless=new','--disable-gpu','--no-sandbox','--remote-debugging-port=9344','--window-size=1280,1000','--hide-scrollbars','about:blank'], { stdio: 'ignore' });
const get = (u) => new Promise((res, rej) => { http.get(u, (r) => { let d=''; r.on('data',c=>d+=c); r.on('end',()=>res(d)); }).on('error', rej); });
const sleep = (ms) => new Promise(r=>setTimeout(r,ms));
(async () => {
  await sleep(4000);
  const list = JSON.parse(await get('http://127.0.0.1:9344/json/list'));
  const page = list.find(t=>t.type==='page');
  const ws = new WebSocket(page.webSocketDebuggerUrl);
  let id=0; const pending=new Map();
  const send = (method, params) => new Promise(resolve => { const myId=++id; pending.set(myId, resolve); ws.send(JSON.stringify({id:myId, method, params})); });
  ws.onmessage = (ev) => { const m=JSON.parse(ev.data); if (m.id && pending.has(m.id)) { pending.get(m.id)(m.result); pending.delete(m.id); } };
  await new Promise(r => ws.onopen = r);
  await send('Page.enable');
  await send('Page.navigate', { url });
  await sleep(3500);
  if (scrollText) {
    await send('Runtime.evaluate', { expression: `(()=>{const els=[...document.querySelectorAll('h2,h3,h4')];const t=els.find(e=>e.textContent.toLowerCase().includes(${JSON.stringify(scrollText.toLowerCase())}));if(t)t.scrollIntoView({block:'start'});return t?t.textContent:'not found';})()`, returnByValue: true });
    await sleep(1200);
  }
  const r = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(out, Buffer.from(r.data, 'base64'));
  console.log('saved', out, fs.statSync(out).size);
  chrome.kill(); process.exit(0);
})();
