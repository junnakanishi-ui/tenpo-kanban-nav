// 全ページのパスを sitemap から1行ずつ出す（検査用）
// 使い方: node scripts/list-paths.mjs http://localhost:3200 > paths.txt
const base = process.argv[2]
const xml = await (await fetch(base + "/sitemap.xml")).text()
console.log([...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname).join("\n"))
