// 内部リンクをたどり、リンク切れ・画像切れを探す
//   node scripts/ui-linkcheck.cjs <base> / /contact /privacy
const { chromium } = require('playwright');
(async () => {
  const [,, base, ...starts] = process.argv;
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, locale: 'ja-JP' });
  const page = await ctx.newPage();
  const seen = new Set();
  const queue = [...starts];
  const bad = [];
  const badImgs = [];
  let count = 0;
  while (queue.length) {
    const path = queue.shift();
    if (seen.has(path)) continue;
    seen.add(path);
    let res;
    try {
      res = await page.goto(base + path, { waitUntil: 'load', timeout: 120000 });
    } catch (e) { bad.push([path, 'ERR ' + e.message.slice(0, 80)]); continue; }
    const status = res ? res.status() : 0;
    count++;
    if (status !== 200) { bad.push([path, status]); continue; }
    const data = await page.evaluate(() => {
      const links = Array.from(document.querySelectorAll('a[href]')).map(a => a.getAttribute('href'));
      const imgs = Array.from(document.images).filter(i => i.complete && i.naturalWidth === 0).map(i => i.getAttribute('src'));
      return { links, imgs };
    });
    for (const src of data.imgs) badImgs.push([path, src]);
    for (const href of data.links) {
      if (!href || href.startsWith('#') || href.startsWith('http') || href.startsWith('tel:') || href.startsWith('mailto:')) continue;
      const p = href.split('#')[0].split('?')[0];
      if (p && !seen.has(p)) queue.push(p);
    }
  }
  await browser.close();
  console.log(`checked ${count} pages`);
  console.log('BAD PAGES:', bad.length ? JSON.stringify(bad, null, 1) : 'none');
  console.log('BROKEN IMAGES:', badImgs.length ? JSON.stringify(badImgs, null, 1) : 'none');
})().catch((e) => { console.error(e); process.exit(1); });
