/**
 * 書体づくりの手順1：どのページで、どの文字を使っているかを集める。
 *   node scripts/fonts/chars.mjs http://localhost:3200 <出力先.json>
 * 本番と同じものを `pnpm build && npx next start -p 3200` で動かしておくこと。
 */
import fs from "node:fs"
import path from "node:path"

const [base, out] = process.argv.slice(2)
if (!base || !out) throw new Error("使い方: node scripts/fonts/chars.mjs http://localhost:3200 out.json")

const decode = (s) =>
  s
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(+d))
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&nbsp;/g, "\u00a0")
    .replace(/&amp;/g, "&")

const sitemap = await (await fetch(base + "/sitemap.xml")).text()
const paths = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname)
paths.push("/contact/thanks", "/__not-found__")

const pages = {}
const queue = [...paths]
await Promise.all(
  Array.from({ length: 8 }, async () => {
    while (queue.length) {
      const p = queue.shift()
      const html = await (await fetch(base + p)).text()
      const text = html.replace(/<head[\s\S]*?<\/head>|<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, "").replace(/<[^>]+>/g, " ")
      pages[p] = [...new Set(decode(text))].sort().join("")
    }
  }),
)

// 押すと出てくる文（計算の結果、診断の答えなど）はHTMLに無いことがあるので、ソースの文字も集める
const source = new Set()
const walk = (dir) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const f = path.join(dir, e.name)
    if (e.isDirectory()) walk(f)
    else if (/\.(tsx?|mjs|json)$/.test(e.name)) for (const c of fs.readFileSync(f, "utf8")) source.add(c)
  }
}
for (const d of ["app", "components", "data", "lib"]) walk(d)

fs.writeFileSync(out, JSON.stringify({ pages, source: [...source].sort().join("") }))
console.log(`${paths.length}ページ、本文の文字 ${new Set(Object.values(pages).join("")).size}種類、ソースの文字 ${source.size}種類`)
