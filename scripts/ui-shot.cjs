// 画面の撮影（Playwright が入っている環境で実行）
//   node scripts/ui-shot.cjs <base> <出力先> <幅,幅> <full|fold> /path ...
const { chromium } = require('playwright');
(async () => {
  const [,, base, outdir, widths, mode, ...pages] = process.argv;
  const browser = await chromium.launch();
  for (const p of pages) {
    const name = p.replace(/[^a-z0-9-]/gi, '_').replace(/^_+/, '') || 'home';
    for (const w of widths.split(',').map(Number)) {
      const ctx = await browser.newContext({ viewport: { width: w, height: w < 600 ? 844 : 800 }, deviceScaleFactor: 1, locale: 'ja-JP' });
      const page = await ctx.newPage();
      const errors = [];
      page.on('pageerror', (e) => errors.push(String(e).slice(0, 200)));
      const res = await page.goto(base + p, { waitUntil: 'load', timeout: 120000 });
      await page.addStyleTag({ content: 'nextjs-portal{display:none!important}' }).catch(() => {});
      if (mode === 'full') {
        await page.evaluate(async () => {
          document.querySelectorAll('img').forEach((i) => { i.loading = 'eager'; });
          for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 120)); }
          window.scrollTo(0, 0);
          const t0 = Date.now();
          while (Date.now() - t0 < 15000) {
            const pending = [...document.querySelectorAll('img')].filter((i) => !i.complete || i.naturalWidth === 0);
            if (!pending.length) break;
            await new Promise(r => setTimeout(r, 250));
          }
        });
        await page.waitForLoadState('networkidle').catch(() => {});
        await page.waitForTimeout(800);
      } else {
        await page.waitForTimeout(900);
      }
      const ov = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      await page.screenshot({ path: `${outdir}/${name}-${w}.png`, fullPage: mode === 'full' });
      console.log(`${p} [${w}] status=${res && res.status()} overflowX=${ov} errors=${errors.length}${errors.length ? ' :: ' + errors.slice(0, 2).join(' | ') : ''}`);
      await ctx.close();
    }
  }
  await browser.close();
})().catch((e) => { console.error(e); process.exit(1); });
