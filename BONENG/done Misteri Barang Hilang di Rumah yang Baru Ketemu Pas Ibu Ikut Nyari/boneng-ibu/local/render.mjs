// Render lokal: frame demi frame via Chromium (Playwright) -> JPEG. Usage: node local/render.mjs OUTDIR START END [WORKERS]
import {createRequire} from 'module';
import http from 'http'; import fs from 'fs'; import path from 'path';
const require = createRequire('/opt/npm-tools/node_modules/');
const {chromium} = require('playwright');
const [outDir, a, b, w] = [process.argv[2], +process.argv[3], +process.argv[4], +(process.argv[5] || 4)];
fs.mkdirSync(outDir, {recursive: true});
const mime = {'.png': 'image/png', '.js': 'text/javascript', '.ttf': 'font/ttf', '.wav': 'audio/wav', '.mp3': 'audio/mpeg', '.html': 'text/html'};
const server = http.createServer((req, res) => {
  let u = decodeURIComponent(req.url.split('?')[0]);
  let f = u === '/' ? 'local/index.html' : u === '/bundle.js' ? 'local/dist/bundle.js' : path.join('public', u);
  if (!fs.existsSync(f)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, {'content-type': mime[path.extname(f)] || 'application/octet-stream'}); fs.createReadStream(f).pipe(res);
}).listen(0);
const port = server.address().port;
const browser = await chromium.launch();
const frames = Array.from({length: b - a + 1}, (_, i) => a + i);
await Promise.all(Array.from({length: w}, async (_, wi) => {
  const ctx = await browser.newContext({viewport: {width: 720, height: 1280}, deviceScaleFactor: 1});
  const page = await ctx.newPage();
  await page.goto(`http://localhost:${port}/`);
  await page.waitForFunction(() => window.__setFrame && window.__rigFiles);
  await page.evaluate(async () => { await document.fonts.load("700 38px Poppins"); await Promise.all(window.__rigFiles.map((u) => new Promise((r) => { const i = new Image(); i.onload = i.onerror = r; i.src = u; }))); });
  for (let i = wi; i < frames.length; i += w) {
    const n = frames[i];
    await page.evaluate((n) => window.__setFrame(n), n);
    await page.screenshot({path: `${outDir}/f${String(n).padStart(5, '0')}.jpg`, type: 'jpeg', quality: 92});
  }
  await ctx.close();
}));
await browser.close(); server.close();
