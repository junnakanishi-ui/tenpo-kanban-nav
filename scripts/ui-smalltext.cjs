// 小さい文字の点検：本文領域（main の中）で、指定サイズより小さい文字が何割あるかを数え、文章になっているものを列挙する。
// 使い方: node scripts/ui-smalltext.cjs <base> <幅> <基準px> <パス…>
//   例: node scripts/ui-smalltext.cjs http://localhost:3100 390 15 / /price /contact
// 環境変数 LIST=1 で「小さいのに文章（16文字以上）」の要素を一覧表示する。
const { chromium } = require("playwright")

async function main() {
  const [base, width, min, ...paths] = process.argv.slice(2)
  const browser = await chromium.launch()
  const queue = paths.map((p, i) => [i, p])
  const out = []
  async function worker() {
    const page = await browser.newPage({ viewport: { width: Number(width), height: 900 } })
    while (queue.length) {
      const [i, p] = queue.shift()
      await page.goto(base + p, { waitUntil: "load", timeout: 90000 })
      const r = await page.evaluate((min) => {
        const root = document.querySelector("main") || document.body
        const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
        let total = 0, small = 0
        const list = {}
        while (w.nextNode()) {
          const t = w.currentNode.textContent.replace(/\s+/g, "")
          const el = w.currentNode.parentElement
          if (!t || !el || el.closest("script,style,.sr-only,[aria-hidden='true']")) continue
          const cs = getComputedStyle(el)
          if (cs.visibility === "hidden" || !el.getClientRects().length) continue
          const size = parseFloat(cs.fontSize)
          total += t.length
          if (size >= min) continue
          small += t.length
          let host = el
          while (host && /^(WBR|SPAN|B|STRONG|EM|A)$/.test(host.tagName) && host.parentElement && parseFloat(getComputedStyle(host.parentElement).fontSize) === size) host = host.parentElement
          const text = host.textContent.replace(/\s+/g, "")
          const key = size + "|" + (host.className && host.className.toString ? host.className.toString().slice(0, 90) : host.tagName)
          if (!list[key]) list[key] = { n: 0, max: 0, sample: "" }
          list[key].n += t.length
          if (text.length > list[key].max) { list[key].max = text.length; list[key].sample = text.slice(0, 46) }
        }
        return { total, small, list: Object.entries(list).sort((a, b) => b[1].n - a[1].n) }
      }, Number(min))
      out[i] = { p, ...r }
    }
    await page.close()
  }
  await Promise.all([worker(), worker(), worker()])
  await browser.close()
  for (const o of out) {
    console.log(`${((o.small / o.total) * 100).toFixed(1).padStart(5)}%  ${String(o.small).padStart(5)}/${o.total}  ${o.p}`)
    if (process.env.LIST) for (const [k, v] of o.list) if (v.max >= 16) console.log(`      ${String(v.n).padStart(5)}字 ${k}  「${v.sample}」`)
  }
}
main().catch((e) => { console.error(e); process.exit(1) })
