// 横についてくる欄（PCの記事の右・料金計算の結果など）が、画面の高さに収まっているかを調べる
//
//   node scripts/ui-sticky.cjs <base> <幅> <高さ> <paths.txt>
//   例) node scripts/ui-sticky.cjs http://localhost:3200 1290 720 paths.txt
//
// 画面より背が高い欄は、下のほうがずっと見切れたままになる。over は、はみ出している高さ（px）。
// はみ出すこと自体は問題ないが、金額・ボタンなど見せたいものを必ず上に置く。
const { chromium } = require('playwright'); const fs = require('fs')
const [base, W, H, file] = process.argv.slice(2)
;(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: +W, height: +H } })
  const seen = new Map()
  for (const path of fs.readFileSync(file, 'utf8').split('\n').map((s) => s.trim()).filter(Boolean)) {
    await p.goto(base + path, { waitUntil: 'load', timeout: 60000 })
    const r = await p.evaluate((H) => [...document.querySelectorAll('main *')].filter((e) => getComputedStyle(e).position === 'sticky').map((e) => {
      const top = parseFloat(getComputedStyle(e).top) || 0; const h = e.getBoundingClientRect().height; const ph = e.parentElement.getBoundingClientRect().height
      return { over: Math.round(top + h - H), travel: Math.round(ph - h), t: (e.innerText || '').trim().replace(/\s+/g, ' ').slice(0, 34), id: e.id, link: e.querySelectorAll('a,button,input').length }
    }).filter((x) => x.over > 0 && x.travel > 60), +H)
    for (const x of r) { const k = `${x.id || x.t}`; if (!seen.has(k)) seen.set(k, { ...x, path, n: 0 }); seen.get(k).n++ }
  }
  for (const v of seen.values()) console.log(JSON.stringify(v))
  await b.close(); console.log('ok')
})()
