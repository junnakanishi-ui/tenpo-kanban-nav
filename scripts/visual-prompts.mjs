#!/usr/bin/env node
// 画像スロット（data/visual-slots/*.json）から docs/image-slots.md を生成する。
//   node scripts/visual-prompts.mjs          … ドキュメントを再生成
//   node scripts/visual-prompts.mjs --check  … スロット定義の検査のみ（fallback の存在・必須項目）
//   node scripts/visual-prompts.mjs --status … まだ受け取っていない画像の一覧を表示
import fs from "node:fs"
import path from "node:path"

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..")
const dir = path.join(root, "data/visual-slots")
const GROUPS = [
  ["home", "トップページ・共通パーツ"],
  ["service", "サービスページ・会社情報"],
  ["lp", "看板の種類別LP"],
  ["content", "記事・エリア・業種・料金"],
  ["hero", "ページ上部（ヒーロー）・業種の代表写真"],
]
const ASPECTS = new Set(["4:3", "3:2", "16:9", "1:1", "3:4"])
const SIZE = { "4:3": "1600×1200", "3:2": "1620×1080", "16:9": "1920×1080", "1:1": "1200×1200", "3:4": "1200×1600" }
const REQUIRED = ["page", "section", "aspect", "alt", "fallback", "fallbackAlt", "prompt", "priority"]

const errors = []
const all = []
for (const [g, label] of GROUPS) {
  const file = path.join(dir, `${g}.json`)
  const slots = JSON.parse(fs.readFileSync(file, "utf8"))
  for (const [id, s] of Object.entries(slots)) {
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id)) errors.push(`${g}:${id} IDは英小文字・数字・ハイフンのみ`)
    for (const k of REQUIRED) if (!s[k]) errors.push(`${g}:${id} ${k} がありません`)
    if (s.aspect && !ASPECTS.has(s.aspect)) errors.push(`${g}:${id} aspect が不正: ${s.aspect}`)
    if (s.priority && !["A", "B", "C"].includes(s.priority)) errors.push(`${g}:${id} priority は A/B/C`)
    if (s.fallback && !fs.existsSync(path.join(root, "public", s.fallback))) errors.push(`${g}:${id} fallback が存在しません: ${s.fallback}`)
    if (all.some((x) => x.id === id)) errors.push(`${id} が重複しています`)
    const gen = [".webp", ".jpg", ".jpeg", ".png"].map((e) => `/images/visual/${id}${e}`).find((p) => fs.existsSync(path.join(root, "public", p)))
    all.push({ id, group: g, label, ...s, generated: gen ?? null })
  }
}
if (errors.length) {
  console.error(errors.join("\n"))
  process.exit(1)
}
if (process.argv.includes("--check")) {
  console.log(`OK: ${all.length} slots (${all.filter((s) => s.generated).length} generated)`)
  process.exit(0)
}
const byPriority = (p) => all.filter((s) => s.priority === p)
const progress = (p) => `${byPriority(p).filter((s) => s.generated).length} / ${byPriority(p).length}`
if (process.argv.includes("--status")) {
  for (const p of ["A", "B", "C"]) {
    const rest = byPriority(p).filter((s) => !s.generated)
    console.log(`優先度${p}: 受け取り済み ${progress(p)}（残り ${rest.length}）`)
    for (const s of rest) console.log(`  - ${s.id}  … ${s.page} ${s.section}`)
  }
  process.exit(0)
}

const done = all.filter((s) => s.generated).length
let md = `# 画像スロット一覧（生成プロンプト付き）

サイト内の「アイコンの代わりに写真を見せる場所」の一覧です。**このファイルは自動生成です**（\`node scripts/visual-prompts.mjs\`）。編集は \`data/visual-slots/*.json\` で行ってください。

- スロット数：**${all.length}**（生成済み ${done} / 未生成 ${all.length - done}）
- 未生成のスロットは、既存の施工写真（「現在の代替写真」）を表示しています。

## 受け取り状況

生成画像は**後日まとめて受け取る予定**です（受け取り待ち）。受け取った画像を \`public/images/visual/\` に置いてこのファイルを再生成すると、下のチェックが自動で付きます。

| 優先度 | 受け取り済み / 全体 |
| --- | --- |
| A（先に作る） | ${progress("A")} |
| B | ${progress("B")} |
| C | ${progress("C")} |

<details><summary>まだ受け取っていない画像の一覧（${all.length - done}件）</summary>

${["A", "B", "C"].map((p) => `**優先度${p}**\n\n${byPriority(p).map((s) => `- [${s.generated ? "x" : " "}] \`${s.id}\` — ${s.page} ${s.section}`).join("\n")}`).join("\n\n")}

</details>

## 差し替え手順

1. 下のプロンプトで画像を生成する（各プロンプトの末尾に「共通サフィックス」を付ける）。
2. **ファイル名を \`スロットID.jpg\` にして** \`public/images/visual/\` に保存する（例：\`public/images/visual/removal-case-closing.jpg\`）。横1600px前後・JPEG品質80・150〜300KB目安。
3. コミットしてデプロイすると、そのスロットだけ自動で生成画像に切り替わります（コード変更は不要）。

## 共通ルール

- 日本の実在しそうな店舗・街並み・職人。実写調（イラスト・3DCG調は不可）。
- 看板には店名やキャッチを短く入れる（白地・無地の看板は不可）。文字が崩れた画像は採用しない。
- 人物は手元・後ろ姿・横顔中心。実在ブランド・ロゴ・透かし・URL・QRコードは入れない。
- 1スロットにつき3〜4枚生成し、いちばん「こんな看板いいな／頼みたい」と思えるものを選ぶ。

### 共通サフィックス

\`\`\`
photorealistic, editorial photography, shot on a full-frame camera, 35mm lens, natural light, set in Japan, realistic Japanese signage with short legible text, no watermark, no real brand logos, no blank signs, high detail
\`\`\`

### ネガティブプロンプト（使えるツールのみ）

\`\`\`
blank sign, empty sign, garbled text, gibberish letters, illustration, anime, cartoon, 3d render, icon, watermark, logo, low quality, blurry, extra fingers, distorted hands, face close-up
\`\`\`

## 優先度Aだけ先に作る場合

${all.filter((s) => s.priority === "A").map((s) => `\`${s.id}\``).join("、")}

`
for (const [g, label] of GROUPS) {
  const items = all.filter((s) => s.group === g)
  if (!items.length) continue
  md += `\n---\n\n## ${label}（${items.length}）\n`
  let lastPage = ""
  for (const s of items) {
    if (s.page !== lastPage) {
      md += `\n### ${s.page}\n`
      lastPage = s.page
    }
    md += `\n#### \`${s.id}\` ${s.generated ? "✅ 生成済み" : ""}\n\n`
    md += `- 場所：${s.section}\n- 比率：${s.aspect}（目安 ${SIZE[s.aspect]}px）／優先度：${s.priority}\n- 保存先：\`public/images/visual/${s.id}.jpg\`\n- 現在の代替写真：\`${s.fallback}\`\n- alt（生成後）：${s.alt}\n\n\`\`\`\n${s.prompt}\n\`\`\`\n`
  }
}
fs.writeFileSync(path.join(root, "docs/image-slots.md"), md)
console.log(`wrote docs/image-slots.md (${all.length} slots)`)
