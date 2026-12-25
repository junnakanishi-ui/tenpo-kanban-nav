// 画面の品質チェック（Playwright が入っている環境で実行する。プロジェクトの依存には含めていない）
//
//   node scripts/ui-audit.cjs <base> <幅,幅,...> <paths.txt | /path ...>
//   例) npx next build && npx next start -p 3200 &
//       node scripts/ui-audit.cjs http://localhost:3200 360,390,768,1024,1290,1440 / /price /service/removal
//       全ページ: sitemap.xml の URL をパスだけにして paths.txt に保存して渡す
//       CONTRAST=0 を付けるとコントラスト検査を省略（速い）
//
// 検査すること
// - 横はみ出し / JSエラー / HTTPステータス / h1 が1つか
// - ヒーロー見出し（.fit-title の各行）が行の途中で折り返していないか
// - 文字と背景のコントラストが低い箇所（薄いグレー文字の検出）。LINEの緑×白文字は公式色のため対象外としてよい
const { chromium } = require('playwright');
const fs = require('fs');
(async () => {
  const [,, base, widthsArg, ...rest] = process.argv;
  const widths = widthsArg.split(',').map(Number);
  let paths = rest;
  if (rest.length === 1 && fs.existsSync(rest[0])) paths = fs.readFileSync(rest[0], 'utf8').split('\n').map(s => s.trim()).filter(Boolean);
  const contrastOn = process.env.CONTRAST !== '0';
  const browser = await chromium.launch();
  const summary = { pages: 0, bad: 0 };
  const lowAll = new Map();
  for (const w of widths) {
    const ctx = await browser.newContext({ viewport: { width: w, height: w < 700 ? 844 : 900 } });
    const page = await ctx.newPage();
    for (const p of paths) {
      const errors = [];
      const onErr = e => errors.push(String(e.message || e).slice(0, 120));
      page.on('pageerror', onErr);
      let status = 0;
      try {
        const resp = await page.goto(base + p, { waitUntil: 'domcontentloaded', timeout: 90000 });
        status = resp ? resp.status() : 0;
        await page.waitForLoadState('load', { timeout: 60000 }).catch(() => {});
        await page.evaluate(() => document.fonts && document.fonts.ready);
        await page.waitForTimeout(250);
      } catch (e) { errors.push('goto: ' + String(e.message).slice(0, 100)); }
      const res = await page.evaluate((contrastOn) => {
        const out = { overflowX: Math.max(0, document.documentElement.scrollWidth - document.documentElement.clientWidth), wraps: [], low: [], h1: 0 };
        out.h1 = document.querySelectorAll('h1').length;
        // ヒーロー見出しの折り返し
        for (const t of document.querySelectorAll('.fit-title')) {
          const fsz = parseFloat(getComputedStyle(t).fontSize);
          for (const line of t.querySelectorAll(':scope > span.block')) {
            const lh = parseFloat(getComputedStyle(line).lineHeight) || fsz * 1.4;
            const h = line.getBoundingClientRect().height;
            if (h > lh * 1.5) out.wraps.push({ text: line.textContent.trim(), font: Math.round(fsz * 10) / 10, lines: Math.round(h / lh) });
          }
        }
        if (!contrastOn) return out;
        const parse = (c) => { const m = c.match(/rgba?\(([^)]+)\)/); if (!m) return null; const a = m[1].split(/[,\s/]+/).filter(Boolean).map(Number); return { r: a[0], g: a[1], b: a[2], a: a.length > 3 ? a[3] : 1 }; };
        const toRgb = (c) => { // color(srgb ...) / oklch などはキャンバスで解決
          let p = parse(c); if (p) return p;
          const cv = toRgb.cv || (toRgb.cv = document.createElement('canvas')); cv.width = cv.height = 1;
          const g = cv.getContext('2d', { willReadFrequently: true }); g.clearRect(0, 0, 1, 1); g.fillStyle = '#000'; g.fillStyle = c; g.fillRect(0, 0, 1, 1);
          const d = g.getImageData(0, 0, 1, 1).data; return { r: d[0], g: d[1], b: d[2], a: d[3] / 255 };
        };
        const lum = ({ r, g, b }) => { const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
        const blend = (top, bot) => ({ r: top.r * top.a + bot.r * (1 - top.a), g: top.g * top.a + bot.g * (1 - top.a), b: top.b * top.a + bot.b * (1 - top.a), a: 1 });
        const bgOf = (el) => {
          const stack = []; let p = el; let img = false;
          while (p && p.nodeType === 1) {
            const cs = getComputedStyle(p);
            if (cs.backgroundImage && cs.backgroundImage !== 'none') { img = true; }
            const c = toRgb(cs.backgroundColor);
            if (c && c.a > 0) { stack.push(c); if (c.a >= 0.99) break; }
            p = p.parentElement;
          }
          let bg = { r: 255, g: 255, b: 255, a: 1 };
          for (let i = stack.length - 1; i >= 0; i--) bg = blend(stack[i], bg);
          return { bg, img };
        };
        const seen = new Map();
        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        let n;
        while ((n = walker.nextNode())) {
          const txt = n.nodeValue.trim(); if (txt.length < 2) continue;
          const el = n.parentElement; if (!el) continue;
          const cs = getComputedStyle(el);
          if (cs.visibility === 'hidden' || cs.display === 'none' || parseFloat(cs.opacity) === 0) continue;
          const r = el.getBoundingClientRect(); if (r.width < 2 || r.height < 2) continue;
          if (el.closest('.sr-only')) continue;
          // 写真の上に重なる文字は対象外（グラデーションで担保）
          let over = false; let q = el;
          while (q && q !== document.body) { const qs = getComputedStyle(q); if (qs.position === 'absolute' && q.parentElement && q.parentElement.querySelector('img')) { over = true; break; } q = q.parentElement; }
          if (over) continue;
          const fg0 = toRgb(cs.color); if (!fg0) continue;
          const { bg, img } = bgOf(el); if (img) continue;
          const fg = blend(fg0, bg);
          const L1 = lum(fg), L2 = lum(bg);
          const ratio = (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05);
          const size = parseFloat(cs.fontSize); const bold = parseInt(cs.fontWeight, 10) >= 700;
          const need = (size >= 24 || (size >= 18.66 && bold)) ? 3 : 4.5;
          if (ratio < need) {
            const key = (el.className && el.className.baseVal === undefined ? el.className : '').toString().slice(0, 90) + ' | ' + el.tagName;
            const cur = seen.get(key) || { n: 0, ratio: 99, sample: txt.slice(0, 26), fg: cs.color, size };
            cur.n++; cur.ratio = Math.min(cur.ratio, Math.round(ratio * 100) / 100); seen.set(key, cur);
          }
        }
        out.low = [...seen.entries()].map(([k, v]) => ({ k, ...v }));
        return out;
      }, contrastOn).catch(e => ({ overflowX: -1, wraps: [], low: [], err: String(e).slice(0, 200) }));
      page.off('pageerror', onErr);
      summary.pages++;
      const problems = [];
      if (status !== 200) problems.push('status=' + status);
      if (res.overflowX) problems.push('overflowX=' + res.overflowX);
      if (errors.length) problems.push('errors=' + JSON.stringify(errors.slice(0, 2)));
      if (res.wraps.length) problems.push('wraps=' + JSON.stringify(res.wraps));
      if (res.h1 !== 1) problems.push('h1=' + res.h1);
      if (res.err) problems.push('evalerr=' + res.err);
      for (const l of res.low) { const cur = lowAll.get(l.k) || { n: 0, pages: new Set(), ratio: 99, sample: l.sample, fg: l.fg, size: l.size }; cur.n += l.n; cur.pages.add(p); cur.ratio = Math.min(cur.ratio, l.ratio); lowAll.set(l.k, cur); }
      if (problems.length) { summary.bad++; console.log(`[${w}] ${p} ${problems.join(' ')}`); }
    }
    await ctx.close();
  }
  console.log(`checked=${summary.pages} withProblems=${summary.bad}`);
  if (contrastOn) {
    const rows = [...lowAll.entries()].sort((a, b) => b[1].n - a[1].n).slice(0, 60);
    console.log(`lowContrastGroups=${lowAll.size}`);
    for (const [k, v] of rows) console.log(`  x${v.n} ratio>=${v.ratio} ${v.size}px ${v.fg} pages=${v.pages.size} e.g.${[...v.pages][0]} "${v.sample}" :: ${k}`);
  }
  await browser.close();
})();
