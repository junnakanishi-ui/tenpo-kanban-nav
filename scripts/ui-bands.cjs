// 区画の背景の並びを調べる：隣どうしが同じ背景だと、区切りが見えず大きな空白だけが残る。
// 使い方: node scripts/ui-bands.cjs <base> <パス…>
const { chromium } = require("playwright")

async function main() {
  const [base, ...paths] = process.argv.slice(2)
  const browser = await chromium.launch()
  const queue = [...paths]
  const out = {}
  async function worker() {
    const page = await browser.newPage({ viewport: { width: 1290, height: 900 } })
    while (queue.length) {
      const p = queue.shift()
      await page.goto(base + p, { waitUntil: "domcontentloaded", timeout: 90000 })
      out[p] = await page.evaluate(() => {
        const solid = (el) => {
          for (let e = el; e; e = e.parentElement) {
            const c = getComputedStyle(e)
            if (c.backgroundImage !== "none") return "画像"
            const m = c.backgroundColor.match(/[\d.]+/g)
            if (m && (m.length < 4 || Number(m[3]) > 0.05) && c.backgroundColor !== "rgba(0, 0, 0, 0)") return c.backgroundColor
          }
          return "白"
        }
        const secs = [...document.querySelectorAll("main section, main aside")].filter((s) => !s.parentElement.closest("section, aside") && s.getBoundingClientRect().height > 40)
        return secs.map((s) => ({ t: (s.querySelector("h1,h2")?.textContent || s.id || "?").slice(0, 24), bg: solid(s), h: Math.round(s.getBoundingClientRect().height), y: Math.round(s.getBoundingClientRect().top + scrollY) }))
      })
    }
  }
  await Promise.all(Array.from({ length: Math.min(4, paths.length) }, worker))
  await browser.close()
  let bad = 0
  for (const p of paths) {
    const names = {}
    const rows = out[p].sort((a, b) => a.y - b.y)
    const hits = rows.map((r, i) => (i && rows[i - 1].bg === r.bg ? `  同じ背景が続く: 「${rows[i - 1].t}」→「${r.t}」 ${r.bg}` : null)).filter(Boolean)
    bad += hits.length
    console.log(`${p}  区画${rows.length}  ${hits.length ? hits.length + "か所" : "OK"}`)
    hits.forEach((h) => console.log(h))
    if (process.env.ALL) rows.forEach((r) => console.log(`     ${r.bg}  ${r.t}`))
  }
  console.log(bad ? `合計 ${bad}か所` : "すべてOK")
}
main().catch((e) => { console.error(e); process.exit(1) })
