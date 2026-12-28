/**
 * 公開のときに、public/images の写真を4つの大きさの軽い画像（webp）にして public/img に置く。
 * package.json の build から呼ばれる。手元で試すとき：node scripts/build-images.mjs
 *
 * ・同じ写真は .next/cache/img に取っておき、次の公開では作り直さない（Vercel は .next/cache を残してくれる）。
 * ・1枚でも作れなかったら、作った分をすべて捨てる。その場合 next.config.mjs は元の写真をそのまま使うので、サイトは止まらない。
 */
import { createHash } from "node:crypto"
import { createRequire } from "node:module"
import fs from "node:fs/promises"
import os from "node:os"
import path from "node:path"
import { IMAGE_DIR, IMAGE_WIDTHS } from "../lib/image-widths.mjs"

const ROOT = process.cwd()
const SRC = path.join(ROOT, "public/images")
const OUT = path.join(ROOT, "public", IMAGE_DIR)
const CACHE = path.join(ROOT, ".next/cache/img")
/** 大きい画像ほど細かい画面で使われるので、少し強めに圧縮しても違いが見えない */
const QUALITY = { 384: 76, 640: 75, 960: 73, 1280: 68 }
const SETTINGS = JSON.stringify({ v: 2, QUALITY, IMAGE_WIDTHS })

async function list(dir) {
  const out = []
  for (const e of await fs.readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name)
    if (e.isDirectory()) out.push(...(await list(p)))
    else if (/\.(jpe?g|png|webp)$/i.test(e.name)) out.push(p)
  }
  return out
}

/** sharp は next と一緒に入っている（このサイトの依存には足していない） */
function loadSharp() {
  const require = createRequire(import.meta.url)
  const fromNext = createRequire(require.resolve("next/package.json"))
  return fromNext("sharp")
}

async function main() {
  const started = Date.now()
  await fs.rm(OUT, { recursive: true, force: true })
  const sharp = loadSharp()
  sharp.concurrency(1)
  const files = (await list(SRC)).sort()
  await fs.mkdir(CACHE, { recursive: true })
  const dirs = new Set(files.flatMap((f) => IMAGE_WIDTHS.map((w) => path.dirname(path.join(OUT, String(w), path.relative(SRC, f))))))
  await Promise.all([...dirs].map((d) => fs.mkdir(d, { recursive: true })))

  const version = createHash("sha1").update(SETTINGS)
  const hashes = new Map()
  let made = 0
  let before = 0
  let after = 0
  let next = 0
  const worker = async () => {
    while (next < files.length) {
      const file = files[next++]
      const buf = await fs.readFile(file)
      const hash = createHash("sha1").update(SETTINGS).update(buf).digest("hex")
      hashes.set(file, hash)
      before += buf.length
      const width = (await sharp(buf).metadata()).width
      for (const size of IMAGE_WIDTHS) {
        // 元の写真より大きくはしない。元の写真とほとんど同じ大きさがすでにあれば、それを使い回す
        const w = size > width ? (IMAGE_WIDTHS.findLast((x) => x <= width && x >= width * 0.9) ?? size) : size
        const real = Math.min(w, width)
        const cached = path.join(CACHE, `${hash}-${real}-${QUALITY[w]}.webp`)
        let data = await fs.readFile(cached).catch(() => null)
        if (!data) {
          data = await sharp(buf).rotate().resize({ width: real, withoutEnlargement: true }).webp({ quality: QUALITY[w], effort: 2 }).toBuffer()
          // 圧縮しなおして重くなるなら、元の webp をそのまま使う
          if (/\.webp$/i.test(file) && real === width && data.length > buf.length) data = buf
          await fs.writeFile(cached, data)
          made++
        }
        if (size === 640) after += data.length
        await fs.writeFile(path.join(OUT, String(size), `${path.relative(SRC, file)}.webp`), data)
      }
    }
  }
  await Promise.all(Array.from({ length: Math.max(2, os.availableParallelism()) }, worker))
  for (const f of files) version.update(path.relative(SRC, f)).update(hashes.get(f))
  // 全部そろったときだけ、印を置く（next.config.mjs がこれを見る）
  await fs.writeFile(path.join(OUT, "ready.json"), JSON.stringify({ version: version.digest("hex").slice(0, 10), count: files.length }))
  const mb = (n) => (n / 1024 / 1024).toFixed(1)
  console.log(`[images] ${files.length}枚 × ${IMAGE_WIDTHS.length}サイズ（新しく作成 ${made}）元 ${mb(before)}MB → 640px版 ${mb(after)}MB、${((Date.now() - started) / 1000).toFixed(1)}秒`)
}

main().catch(async (e) => {
  console.warn("[images] 軽い画像を作れなかったので、元の写真をそのまま使います：", e?.message ?? e)
  await fs.rm(OUT, { recursive: true, force: true }).catch(() => {})
})
