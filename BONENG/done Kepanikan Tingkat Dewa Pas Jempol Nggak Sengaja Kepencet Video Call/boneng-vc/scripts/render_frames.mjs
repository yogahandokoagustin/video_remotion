// usage: node scripts/render_frames.mjs outDir f0 f1 [step] [workers] [scale]
import {chromium} from '/opt/npm-tools/node_modules/playwright/index.mjs';
import http from 'http'; import fs from 'fs'; import path from 'path';
const [,, outDir, a, b, stepArg, wArg, scaleArg] = process.argv;
const f0 = +a, f1 = +b, step = +(stepArg || 1), workers = +(wArg || 4), scale = +(scaleArg || 1);
const root = process.cwd();
fs.mkdirSync(outDir, {recursive: true});
const mime = {'.html': 'text/html', '.js': 'text/javascript', '.ttf': 'font/ttf', '.png': 'image/png'};
const srv = http.createServer((q, r) => { const p = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!fs.existsSync(p) || fs.statSync(p).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, {'Content-Type': mime[path.extname(p)] || 'application/octet-stream'}); fs.createReadStream(p).pipe(r); }).listen(0);
const port = srv.address().port;
const browser = await chromium.launch();
const frames = []; for (let f = f0; f <= f1; f += step) frames.push(f);
let idx = 0;
async function worker() {
  const ctx = await browser.newContext({viewport: {width: Math.round(1080 * scale), height: Math.round(1920 * scale)}, deviceScaleFactor: 1});
  const page = await ctx.newPage();
  page.on('pageerror', (e) => console.error('PAGEERR', e.message));
  page.on('console', (m) => { if (m.type() === 'error') console.error('CONSOLE', m.text()); });
  await page.goto(`http://localhost:${port}/preview/index.html`);
  await page.waitForFunction(() => window.ready);
  if (scale !== 1) await page.addStyleTag({content: `#root{transform:scale(${scale});transform-origin:0 0;width:1080px;height:1920px}`});
  await page.evaluate(() => document.fonts.ready);
  while (idx < frames.length) {
    const f = frames[idx++];
    await page.evaluate((f) => window.renderFrame(f), f);
    await page.screenshot({path: path.join(outDir, `f${String(f).padStart(5, '0')}.jpg`), type: 'jpeg', quality: 88});
  }
  await ctx.close();
}
await Promise.all(Array.from({length: workers}, worker));
await browser.close(); srv.close();
console.log('done', frames.length);
