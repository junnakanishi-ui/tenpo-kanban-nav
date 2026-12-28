// 使っていない import を見つける。FIX=1 で取り除く。
// 使い方: node scripts/ui-unused-imports.cjs [フォルダ…]（省略時は app components data lib）
const fs = require("fs")
const path = require("path")

const roots = process.argv.slice(2).length ? process.argv.slice(2) : ["app", "components", "data", "lib"]
const files = []
const walk = (d) => {
  if (!fs.statSync(d).isDirectory()) return files.push(d)
  for (const f of fs.readdirSync(d)) {
    const p = path.join(d, f)
    if (fs.statSync(p).isDirectory()) walk(p)
    else if (/\.tsx?$/.test(f)) files.push(p)
  }
}
roots.forEach(walk)

let hits = 0
for (const f of files) {
  let src = fs.readFileSync(f, "utf8")
  const re = /^import\s+(type\s+)?([^;"']*?)\s+from\s+["'][^"']+["'];?[ \t]*\n/gm
  const body = src.replace(re, "")
  let changed = false
  src = src.replace(re, (all, isType, clause) => {
    const used = (n) => new RegExp(`(?<![\\w$])${n.replace(/\$/g, "\\$")}(?![\\w$])`).test(body)
    const m = clause.match(/^([^{]*?)(?:,?\s*\{([\s\S]*)\})?$/)
    if (!m) return all
    let def = (m[1] || "").replace(/,\s*$/, "").trim()
    const names = (m[2] || "").split(",").map((s) => s.trim()).filter(Boolean)
    const keep = names.filter((n) => used(n.replace(/^type\s+/, "").split(/\s+as\s+/).pop()))
    const dead = names.filter((n) => !keep.includes(n))
    const defName = def.replace(/^\*\s+as\s+/, "")
    const defDead = def && !used(defName) && defName !== "React"
    if (!dead.length && !defDead) return all
    hits += dead.length + (defDead ? 1 : 0)
    console.log(`${f}: ${[...(defDead ? [defName] : []), ...dead].join(", ")}`)
    if (!process.env.FIX) return all
    changed = true
    if (defDead) def = ""
    if (!def && !keep.length) return ""
    const from = all.match(/from\s+["'][^"']+["'];?/)[0]
    return `import ${isType || ""}${[def, keep.length ? `{ ${keep.join(", ")} }` : ""].filter(Boolean).join(", ")} ${from}\n`
  })
  if (changed) fs.writeFileSync(f, src)
}
console.log(hits ? `使っていない import: ${hits}` : "使っていない import はありません")
