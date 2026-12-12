// Usage: node scripts/fetch_media.js <url> <slug>
// Official page se screenshots + images + videos/GIFs + PDFs download karta hai -> public/media/<slug>/ + manifest.json
const {chromium} = require('playwright');
const fs = require('fs'), path = require('path');
(async () => {
  const [url, slug] = process.argv.slice(2);
  const dir = path.join('public/media', slug); fs.mkdirSync(dir, {recursive: true});
  const b = await chromium.launch(); 
  const ctx = await b.newContext({viewport: {width: 1280, height: 900}, deviceScaleFactor: 2, ignoreHTTPSErrors: true});
  const page = await ctx.newPage();
  const seen = new Map();
  page.on('response', async (r) => {
    const ct = r.headers()['content-type'] || ''; const u = r.url();
    if (/^(image\/(png|jpeg|webp|gif)|video\/|application\/pdf)/.test(ct) && !seen.has(u)) seen.set(u, ct);
  });
  await page.goto(url, {waitUntil: 'networkidle', timeout: 60000}).catch(() => {});
  for (let y = 0; y < 8000; y += 700) { await page.mouse.wheel(0, 700); await page.waitForTimeout(350); }
  await page.getByText('OK, got it').click({timeout: 2000}).catch(() => {}); await page.waitForTimeout(1500);
  await page.evaluate(() => window.scrollTo(0, 0));
  const meta = await page.evaluate(() => ({
    title: document.title,
    desc: document.querySelector('meta[name=description]')?.content || '',
    og: document.querySelector('meta[property="og:image"]')?.content || '',
    text: [...document.querySelectorAll('h1,h2,h3,p,li')].map(e => e.innerText.trim()).filter(t => t.length > 25).slice(0, 60)}));
  await page.screenshot({path: path.join(dir, 'screen-top.png')});
  await page.screenshot({path: path.join(dir, 'screen-full.png'), fullPage: true}).catch(() => {});
  const files = []; let n = 0;
  for (const [u, ct] of seen) {
    if (n >= 40) break;
    try {
      const r = await ctx.request.get(u, {timeout: 30000}); const buf = await r.body();
      if (buf.length < 25000) continue;  // icons/tracking skip
      const ext = ct.includes('video') ? 'mp4' : ct.includes('pdf') ? 'pdf' : ct.split('/')[1].replace('jpeg', 'jpg').split(';')[0];
      const f = `asset-${String(++n).padStart(2, '0')}.${ext}`; fs.writeFileSync(path.join(dir, f), buf);
      files.push({file: f, type: ct, bytes: buf.length, src: u});
    } catch {}
  }
  fs.writeFileSync(path.join(dir, 'manifest.json'), JSON.stringify({url, ...meta, files}, null, 1));
  console.log(meta.title, '\n', files.length, 'assets:\n', files.map(f => `${f.file} ${f.type} ${(f.bytes/1024)|0}KB`).join('\n'));
  await b.close();
})();
