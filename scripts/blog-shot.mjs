// Takes the pictures used in blog posts: a page (one of our calculators, or an official public document a post cites)
// opened in headless Chrome and cropped around the words the post refers to.
// Usage: node --experimental-websocket scripts/blog-shot.mjs jobs.json
// Job: { "name": "file-name", "url": "https://...", "text": "words to center on", "above": 140, "below": 140, "values": [1, 2] }
// "values" fills the number fields of one of our calculators and crops the calculator instead of the text.
// "clicks" presses calculator buttons by their text first. "crop" names the part to show, such as "table".
// The words a post relies on get a light yellow highlight; say so in the caption.
// CHROME sets the browser path. Only capture our own pages or public-sector documents whose terms allow reuse.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';

const jobs = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const out = process.argv[3] || 'public/blog-images';
const chrome = process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'blog-shot-'));
const proc = spawn(chrome, ['--headless=new', '--remote-debugging-port=9377', `--user-data-dir=${profile}`, 'about:blank']);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let target;
for (let i = 0; i < 40 && !target; i++) {
  try {
    target = (await (await fetch('http://127.0.0.1:9377/json')).json()).find((x) => x.type === 'page');
  } catch {}
  await sleep(400);
}
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((r) => (ws.onopen = r));
let n = 0;
const waiting = {};
ws.onmessage = (e) => {
  const m = JSON.parse(e.data);
  if (m.id) waiting[m.id]?.(m.result);
};
const send = (method, params = {}) => new Promise((r) => ((waiting[++n] = r), ws.send(JSON.stringify({ id: n, method, params }))));
const run = async (expression) => (await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true })).result?.value;

await send('Emulation.setDeviceMetricsOverride', { width: 1100, height: 1000, deviceScaleFactor: 1.5, mobile: false });
for (const job of jobs) {
  await send('Page.navigate', { url: job.url });
  await sleep(job.wait || 7000);
  const box = await run(`(async () => {
    const pause = (ms) => new Promise((r) => setTimeout(r, ms));
    document.querySelectorAll('header, [role=dialog], [id*=cookie i], [class*=cookie i], [id*=consent i]').forEach((e) => { if (e !== document.body && e !== document.documentElement) e.style.display = 'none'; });
    document.querySelectorAll('body *').forEach((e) => { if (['fixed', 'sticky'].includes(getComputedStyle(e).position)) e.style.display = 'none'; });
    const values = ${JSON.stringify(job.values || null)};
    const clicks = ${JSON.stringify(job.clicks || null)};
    if (values || clicks) {
      const result = document.querySelector('[aria-live=polite].rounded-3xl');
      const grid = result.parentElement.parentElement;
      const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
      const inputs = [...grid.querySelectorAll('input')];
      for (const c of clicks || []) { [...grid.querySelectorAll('button')].find((b) => b.textContent.trim().startsWith(c)).click(); await pause(300); }
      for (let i = 0; i < (values || []).length; i++) { set.call(inputs[i], values[i]); inputs[i].dispatchEvent(new Event('input', { bubbles: true })); await pause(120); }
      [...result.parentElement.children].forEach((e) => { if (e !== result) e.style.display = 'none'; });
      Object.assign(grid.style, { width: '740px', display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '28px', alignItems: 'center', padding: '12px', background: '#fff' });
      [...grid.children].forEach((e) => { e.style.gridColumn = 'auto'; e.style.minWidth = '0'; }); grid.scrollIntoView(); await pause(1500);
      const b = grid.getBoundingClientRect();
      return { x: b.x + scrollX, y: b.y + scrollY, width: b.width, height: b.height, found: true };
    }
    const want = ${JSON.stringify((job.text || '').toLowerCase())};
    const hits = [...document.querySelectorAll('h1,h2,h3,h4,p,li,td,th,tr,dt,dd,caption,div')].filter((e) => e.offsetParent && e.textContent.toLowerCase().replace(/\\s+/g, ' ').includes(want));
    const el = hits[hits.length - 1];
    if (!el) return { found: false, title: document.title };
    el.style.background = '#FFF3B0';
    const whole = ${JSON.stringify(job.crop || '')};
    const area = whole ? el.closest(whole) : el;
    area.scrollIntoView({ block: 'center' }); await pause(1500);
    const b = area.getBoundingClientRect();
    const above = ${job.above ?? 140}, below = ${job.below ?? 140}, side = 32;
    return { x: Math.max(0, b.x - side) + scrollX, y: Math.max(0, b.y + scrollY - above), width: Math.min(innerWidth, Math.max(b.width, ${job.width || 0}) + side * 2), height: b.height + above + below, found: true, title: document.title };
  })()`);
  if (!box?.found) {
    console.log('NOT FOUND', job.name, box?.title);
    continue;
  }
  const { data } = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip: { x: box.x, y: box.y, width: box.width, height: box.height, scale: 1 } });
  fs.writeFileSync(path.join(out, `${job.name}.png`), Buffer.from(data, 'base64'));
  console.log('ok', job.name, box.title || '');
}
ws.close();
proc.kill();
process.exit(0);
