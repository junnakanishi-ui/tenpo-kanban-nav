/**
 * 画像スロット
 *
 * ページ内の「その場所に合った写真」を ID で管理する仕組み。
 * - 生成画像を `public/images/visual/<スロットID>.jpg`（.webp / .png も可）に置くと、その画像が使われる
 * - 置かれていない間は、各スロットに登録した既存写真（fallback）を表示する
 * - スロットの一覧・生成プロンプトは docs/image-slots.md（`node scripts/visual-prompts.mjs` で再生成）
 *
 * 判定はビルド時（静的生成時）にファイルの有無で行うため、サーバーコンポーネントからのみ呼ぶこと。
 */
import fs from "node:fs"
import path from "node:path"
import HOME from "@/data/visual-slots/home.json"
import SERVICE from "@/data/visual-slots/service.json"
import LP from "@/data/visual-slots/lp.json"
import CONTENT from "@/data/visual-slots/content.json"
import HERO from "@/data/visual-slots/hero.json"

export type VisualSlot = {
  /** 使用ページ（ドキュメント用） */
  page: string
  /** 使用セクション（ドキュメント用） */
  section: string
  /** 生成画像の推奨比率 */
  aspect: "4:3" | "3:2" | "16:9" | "1:1" | "3:4"
  /** 生成画像を置いたときの alt */
  alt: string
  /** 生成画像が無いときに表示する既存写真 */
  fallback: string
  /** fallback 写真の alt */
  fallbackAlt: string
  /** 画像生成プロンプト（英語） */
  prompt: string
  /** 生成の優先度 */
  priority: "A" | "B" | "C"
}

const SLOTS = { ...HOME, ...SERVICE, ...LP, ...CONTENT, ...HERO } as Record<string, VisualSlot>

export type VisualSlotId = keyof typeof HOME | keyof typeof SERVICE | keyof typeof LP | keyof typeof CONTENT | keyof typeof HERO

export type Visual = { src: string; alt: string; generated: boolean }

const EXTS = [".webp", ".jpg", ".jpeg", ".png"]
const cache = new Map<string, string | null>()

function generatedPath(id: string): string | null {
  if (cache.has(id)) return cache.get(id) ?? null
  let found: string | null = null
  for (const ext of EXTS) {
    const rel = `/images/visual/${id}${ext}`
    try {
      if (fs.existsSync(path.join(process.cwd(), "public", rel))) {
        found = rel
        break
      }
    } catch {
      // ファイルシステムに触れない実行環境では fallback を使う
    }
  }
  cache.set(id, found)
  return found
}

export function visual(id: VisualSlotId): Visual {
  const slot = SLOTS[id]
  if (!slot) throw new Error(`Unknown visual slot: ${String(id)}`)
  const gen = generatedPath(String(id))
  return gen ? { src: gen, alt: slot.alt, generated: true } : { src: slot.fallback, alt: slot.fallbackAlt, generated: false }
}

export function allVisualSlots(): Record<string, VisualSlot> {
  return SLOTS
}

/**
 * スロットIDを文字列で組み立てる場所用（例: `industry-${slug}`）。
 * スロットが存在し、生成画像が置かれていればそれを返す。無ければ渡された既存画像を返す。
 */
export function visualOr(id: string, fallback: { src: string; alt: string }): { src: string; alt: string } {
  const slot = SLOTS[id]
  if (!slot) return fallback
  const gen = generatedPath(id)
  return gen ? { src: gen, alt: slot.alt } : fallback
}
