// 行の頭に「）」「。」などが落ちていないか、行の終わりに「（」「「」が残っていないかを調べる
//
//   node scripts/ui-kinsoku.cjs <base> <幅,幅,...> <パス…>
//   例) node scripts/ui-kinsoku.cjs http://localhost:3200 390,1290 / /price /guide/sign-cost
//
// 起こりやすいのは、幅のせまい表のマスやカードの題名（ひとつながりの語が枠より長いとき）。
// 言葉を短くするか、かっこ書きを外に出すと直る。表が枠からはみ出していないかも一緒に見る。
const { chromium } = require("playwright")

async function main() {
  const [base, widths, ...paths] = process.argv.slice(2)
  const browser = await chromium.launch()
  const found = new Map()
  for (const w of widths.split(",").map(Number)) {
    const queue = [...paths]
    async function worker() {
      const page = await browser.newPage({ viewport: { width: w, height: 900 } })
      while (queue.length) {
        const p = queue.shift()
        await page.goto(base + p, { waitUntil: "load", timeout: 60000 })
        await page.evaluate(() => document.fonts.ready)
        const hits = await page.evaluate(() => {
          const CLOSE = "）」』】〕］、。，．！？ー〜～・ゃゅょっャュョッ"
          const OPEN = "（「『【〔［"
          const out = []
          const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
          let prev = null // 直前の文字の位置（同じかたまりの中だけで比べる）
          const block = (n) => {
            let e = n.parentElement
            while (e && ["inline", "contents"].includes(getComputedStyle(e).display)) e = e.parentElement
            return e
          }
          const r = document.createRange()
          for (let n = walker.nextNode(); n; n = walker.nextNode()) {
            const t = n.data
            if (!t.trim() || ["SCRIPT", "STYLE", "NOSCRIPT", "OPTION", "TEXTAREA"].includes(n.parentElement.tagName)) continue
            const b = block(n)
            if (!prev || prev.b !== b) prev = null
            if (![...t].some((c) => CLOSE.includes(c) || OPEN.includes(c)) && !(prev && OPEN.includes(prev.c))) { prev = null; const i = t.trimEnd().length - 1; r.setStart(n, i); r.setEnd(n, i + 1); const q = r.getBoundingClientRect(); if (q.width) prev = { c: t[i], top: q.top, h: q.height, b }; continue }
            for (let i = 0; i < t.length; i++) {
              const c = t[i]
              if (c === "\u200b" || /\s/.test(c)) continue
              const need = CLOSE.includes(c) || OPEN.includes(c) || (prev && OPEN.includes(prev.c)) || CLOSE.includes(t[i + 1] || "") || (t[i + 1] === "\u200b" && CLOSE.includes(t[i + 2] || "")) || i === t.length - 1
              if (!need) { prev = null; continue }
              r.setStart(n, i); r.setEnd(n, i + 1)
              const q = r.getBoundingClientRect()
              if (!q.width) { prev = null; continue }
              if (prev && q.top > prev.top + prev.h * 0.6) {
                if (CLOSE.includes(c)) out.push(`行頭「${c}」 ${b.tagName}: ${b.innerText.replace(/\s+/g, " ").slice(0, 46)}`)
                else if (OPEN.includes(prev.c)) out.push(`行末「${prev.c}」 ${b.tagName}: ${b.innerText.replace(/\s+/g, " ").slice(0, 46)}`)
              }
              prev = { c, top: q.top, h: q.height, b }
            }
          }
          for (const t of document.querySelectorAll("main table")) {
            const over = t.scrollWidth - t.parentElement.clientWidth
            if (over > 1 && t.getBoundingClientRect().width) out.push(`表のはみ出し ${over}px: ${t.innerText.replace(/\s+/g, " ").slice(0, 40)}`)
          }
          return [...new Set(out)]
        })
        for (const h of hits) {
          const k = `${w} ${h}`
          if (!found.has(k)) found.set(k, new Set())
          found.get(k).add(p)
        }
      }
      await page.close()
    }
    await Promise.all(Array.from({ length: 3 }, worker))
  }
  for (const [k, v] of [...found].sort((a, b) => b[1].size - a[1].size)) console.log(`${String(v.size).padStart(4)}ページ  ${k}   例 ${[...v][0]}`)
  console.log(`調べたページ ${paths.length} 見つかった数 ${found.size}`)
  await browser.close()
}
main()
