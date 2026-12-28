// 装飾だけのアイコンが残っていないか調べる
//   node scripts/ui-iconaudit.cjs <base> /path ...
const { chromium } = require('playwright');
(async () => {
  const [base, ...paths] = process.argv.slice(2);
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  for (const path of paths) {
    await p.goto(base + path, { waitUntil: 'networkidle' });
    const found = await p.evaluate(() => {
      const out = [];
      const FUNC = /lucide-(arrow-[a-z-]+|chevron-[a-z-]+|phone|message-circle|mail|x|menu|external-link|check|circle-check|circle-check-big|check-check|plus|minus|loader[a-z0-9-]*|search|upload|camera|send|shopping-cart)(\s|$)/;
      for (const svg of document.querySelectorAll('svg.lucide')) {
        const cls = svg.getAttribute('class') || '';
        if (FUNC.test(cls)) continue;
        const r = svg.getBoundingClientRect();
        if (r.width === 0) continue;
        const par = svg.parentElement;
        const pr = par.getBoundingClientRect();
        const bg = getComputedStyle(par).backgroundColor;
        const tile = par.children.length === 1 && !par.textContent.trim() && bg !== 'rgba(0, 0, 0, 0)' && pr.width >= 28;
        // nearest heading / card text
        let el = svg, ctx = '';
        for (let i = 0; i < 6 && el; i++) { el = el.parentElement; const h = el && el.querySelector('h2,h3,h4,p,span'); if (h && h.textContent.trim()) { ctx = h.textContent.trim().slice(0, 40); break; } }
        let sec = svg.closest('section');
        const sh = sec && sec.querySelector('h2');
        out.push({ icon: cls.replace(/lucide|size-\S+|text-\S+|shrink-0|h-\d+|w-\d+/g, '').trim().split(/\s+/)[0], size: Math.round(r.width), tile, ctx, section: sh ? sh.textContent.trim().slice(0, 30) : '' });
      }
      return out;
    });
    const agg = {};
    for (const f of found) { const k = `${f.tile ? 'TILE' : 'inline'}|${f.icon}|${f.section}`; agg[k] = agg[k] || { ...f, n: 0 }; agg[k].n++; }
    console.log(`\n### ${path}  (${found.length} decorative icons)`);
    for (const v of Object.values(agg)) console.log(`  ${v.tile ? 'TILE  ' : 'inline'} ${v.icon} x${v.n} size=${v.size} sec="${v.section}" ctx="${v.ctx}"`);
  }
  await b.close();
})();
