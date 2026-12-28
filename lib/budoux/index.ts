// 日本語の文を「文節」で区切る（見出しが単語の途中で改行されないようにするため）。
// 判定ロジックとモデルは BudouX（Google, Apache-2.0）由来。詳細は ./NOTICE.md
import { JA_MODEL } from "./ja-model"

const model = new Map(Object.entries(JA_MODEL).map(([k, v]) => [k, new Map(Object.entries(v))]))
const TOTAL = [...model.values()].flatMap((g) => [...g.values()]).reduce((a, b) => a + b, 0)
const g = (name: string) => model.get(name)
const UW1 = g("UW1"), UW2 = g("UW2"), UW3 = g("UW3"), UW4 = g("UW4"), UW5 = g("UW5"), UW6 = g("UW6")
const BW1 = g("BW1"), BW2 = g("BW2"), BW3 = g("BW3")
const TW1 = g("TW1"), TW2 = g("TW2"), TW3 = g("TW3"), TW4 = g("TW4")

/** 途中で改行したくない用語（看板の名称・サービス名など）。長いものから順に判定する */
const KEEP_TERMS = [
  "アルミ複合板プレート看板",
  "ステンレス切文字",
  "カッティングシート",
  "インクジェット",
  "ウィンドウサイン",
  "チャンネル文字",
  "全国47都道府県",
  "シミュレーション",
  "シミュレーター",
  "リニューアル",
  "メンテナンス",
  "アルミ複合板",
  "プレート看板",
  "アクリル看板",
  "スタンド看板",
  "突き出し看板",
  "ファサード",
  "ワンストップ",
  "店舗看板ナビ",
  "サインシティ",
  "お問い合わせ",
  "お見積もり",
  "見積もり",
  "47都道府県",
  "カルプ文字",
  "電飾看板",
  "自立看板",
  "屋外広告物",
  "原状回復",
  "現地調査",
  "高所作業車",
  "製作のみ",
  "施工込み",
  "のぼり旗",
  "のぼり",
  "すりガラス調",
  "すりガラス",
  "送り迎え",
  "野立て看板",
  "ポールサイン",
  "タワーサイン",
  "内照式看板",
  "袖看板",
  "日よけ幕",
  "ターポリン",
  "A型看板",
  "電飾スタンド",
  "店名看板",
  "取付金具",
  "原寸テンプレート",
  "完成イメージ",
  "合成イメージ",
  "協力職人",
  "翌営業日",
  "営業日",
  "都道府県",
  "入りやすさ",
  "わかりやすさ",
  "通りがかり",
  "通りすがり",
  "取り付け",
  "貼り替え",
  "作り替え",
  "問い合わせ",
  "ひと目",
  "店頭幕",
  "切文字",
  "よくある",
  "気にな",
  "看板",
].sort((a, b) => b.length - a.length)

/** 長いひとつながりの語で、ここなら区切ってよい位置（語, 何文字目のあと） */
const CUT_TERMS: [string, number][] = [
  ["インクジェット出力", 7],
  ["ブラックボードマーカー", 7],
  ["屋外用カッティング", 3],
]

/** この文字の直前では改行しない（行頭禁則） */
const NO_BREAK_BEFORE = new Set([..."、。，．・：；？！?!）)」』】〕］}”’ー〜～…‥％%々ゝゞぁぃぅぇぉっゃゅょゎァィゥェォッャュョヮ／/｜"])
/** この文字の直後では改行しない（行末禁則） */
const CLOSERS = new Set([..."）)」』】〕］”’"])
const NO_BREAK_AFTER = new Set([..."（(「『【〔［{“‘／/￥¥"])

const isAscii = (c: string) => c.charCodeAt(0) < 0x80 && c !== " "
const isDigit = (c: string) => (c >= "0" && c <= "9") || (c >= "０" && c <= "９")

/** 文節の区切り位置（文字インデックス）を返す */
export function boundaries(text: string): number[] {
  const chars = [...text]
  const n = chars.length
  const blocked = new Uint8Array(n + 1)
  // 用語の内側は区切らない
  const flat = chars.join("")
  for (const term of KEEP_TERMS) {
    let from = 0
    for (;;) {
      const at = flat.indexOf(term, from)
      if (at < 0) break
      const start = [...flat.slice(0, at)].length
      const len = [...term].length
      for (let i = start + 1; i < start + len; i++) blocked[i] = 1
      from = at + term.length
    }
  }
  const cuts = new Set<number>()
  for (const [term, len] of CUT_TERMS) {
    const at = flat.indexOf(term)
    if (at >= 0) cuts.add([...flat.slice(0, at)].length + len)
  }
  const out: number[] = []
  for (let i = 1; i < n; i++) {
    const prev = chars[i - 1]
    const cur = chars[i]
    if (blocked[i]) continue
    if (cuts.has(i)) {
      out.push(i)
      continue
    }
    if (NO_BREAK_BEFORE.has(cur) || NO_BREAK_AFTER.has(prev)) continue
    // 閉じかっこの直後のひらがな（「営業中」を・“目印”に など）は助詞なので切らない
    if (CLOSERS.has(prev) && /[\u3041-\u3096]/.test(cur)) continue
    // 英数字の並びと、数字＋助数詞（3つ・30秒・5,500円 など）は切らない
    if (isAscii(prev) && isAscii(cur)) continue
    if (isDigit(prev) || (isDigit(cur) && (prev === "約" || prev === "全" || prev === "第" || prev === "各"))) continue
    // 「プレート看板｜7,480円〜」「施工込み｜約10万円〜」のように、金額の前では区切れる
    if (/[ぁ-んァ-ヶー一-龠）」]/.test(prev) && !/[約全第各計月枚]/.test(prev) && /^約?[\d,.]+(万|億)?円/.test(chars.slice(i, i + 12).join(""))) {
      out.push(i)
      continue
    }
    // 「4か所」「2カ所」「数箇所」は切らない
    if (cur === "所" && "かカヶヵ箇".includes(prev)) continue
    // 読点・句点・中黒・縦棒のあとは必ず区切れる
    if (prev === "、" || prev === "。" || prev === "！" || prev === "？" || prev === "・" || prev === "｜") {
      out.push(i)
      continue
    }
    if (prev === " " || prev === "　") {
      out.push(i)
      continue
    }
    let score = -TOTAL
    if (i > 2) {
      score += 2 * (UW1?.get(chars[i - 3]) ?? 0)
      score += 2 * (TW1?.get(chars[i - 3] + chars[i - 2] + chars[i - 1]) ?? 0)
    }
    if (i > 1) {
      score += 2 * (UW2?.get(chars[i - 2]) ?? 0)
      score += 2 * (BW1?.get(chars[i - 2] + chars[i - 1]) ?? 0)
      score += 2 * (TW2?.get(chars[i - 2] + chars[i - 1] + chars[i]) ?? 0)
    }
    score += 2 * (UW3?.get(chars[i - 1]) ?? 0)
    score += 2 * (UW4?.get(chars[i]) ?? 0)
    score += 2 * (BW2?.get(chars[i - 1] + chars[i]) ?? 0)
    if (i + 1 < n) {
      score += 2 * (UW5?.get(chars[i + 1]) ?? 0)
      score += 2 * (BW3?.get(chars[i] + chars[i + 1]) ?? 0)
      score += 2 * (TW3?.get(chars[i - 1] + chars[i] + chars[i + 1]) ?? 0)
    }
    if (i + 2 < n) {
      score += 2 * (UW6?.get(chars[i + 2]) ?? 0)
      score += 2 * (TW4?.get(chars[i] + chars[i + 1] + chars[i + 2]) ?? 0)
    }
    if (score > 0) out.push(i)
  }
  return out
}

/** 単独で行頭・行末に残したくない短い語。次の文節にくっつける（この看板／その旨／ある箇所 など） */
const ATTACH_TO_NEXT = new Set(["この", "その", "あの", "どの", "こんな", "そんな", "どんな", "ある", "各", "約", "全", "お", "ご"])
/** 前の文節にくっつける形式名詞など（確認すること／作るもの／送るところ など） */
const ATTACH_TO_PREV = /^(こと|もの|ところ|とき|ため|うち|まま|ほう|わけ|方[へはがにも。、]?$|方$)/

/** 文を文節の配列に分ける。例：「看板の撤去、全国どこでも。」→［看板の, 撤去、, 全国どこでも。］ */
export function segment(text: string): string[] {
  if (!text) return []
  const chars = [...text]
  const raw: string[] = []
  let start = 0
  for (const b of boundaries(text)) {
    raw.push(chars.slice(start, b).join(""))
    start = b
  }
  raw.push(chars.slice(start).join(""))
  const out: string[] = []
  let carry = ""
  for (const chunk of raw) {
    const cur = carry + chunk
    carry = ""
    if (ATTACH_TO_NEXT.has(chunk.replace(/^[「『（“‘]/, ""))) {
      carry = cur
      continue
    }
    const prev = out[out.length - 1]
    if (prev !== undefined && ATTACH_TO_PREV.test(chunk) && !/[、。！？]$/.test(prev)) out[out.length - 1] = prev + cur
    else out.push(cur)
  }
  if (carry) out.push(carry)
  return out
}

/**
 * 文字列の見た目の幅を「全角1文字＝1」で見積もる（少し大きめに出す）。
 * 見出しを1行に収める文字サイズの計算に使う。
 */
export function textUnits(text: string): number {
  let u = 0
  for (const c of text) {
    const code = c.codePointAt(0) ?? 0
    if (c === " ") u += 0.3
    else if (code < 0x80) {
      if (c >= "0" && c <= "9") u += 0.62
      else if (c >= "A" && c <= "Z") u += 0.72
      else if (c >= "a" && c <= "z") u += 0.6
      else u += 0.42
    } else if ("、。，．・：；".includes(c)) u += 0.62
    else if ("（）「」『』【】“”‘’".includes(c)) u += 0.62
    else u += 1
  }
  return u
}

/**
 * 文節の配列を、1行あたり maxUnits 以内でなるべく行の長さが揃うように行分けする。
 * 行数は最小にする。
 */
export function balanceLines(text: string, maxUnits: number): string[] {
  const chunks = segment(text)
  const w = chunks.map(textUnits)
  const n = chunks.length
  if (n === 0) return []
  const total = w.reduce((a, b) => a + b, 0)
  if (total <= maxUnits) return [text]
  // best[i] = chunks[i..] を並べたときの最小コスト（行数優先、次に行長のばらつき）
  const INF = Number.POSITIVE_INFINITY
  const lines = new Array<number>(n + 1).fill(INF)
  const cost = new Array<number>(n + 1).fill(INF)
  const next = new Array<number>(n + 1).fill(n)
  lines[n] = 0
  cost[n] = 0
  const target = total / Math.ceil(total / maxUnits)
  for (let i = n - 1; i >= 0; i--) {
    let width = 0
    for (let j = i; j < n; j++) {
      width += w[j]
      if (width > maxUnits && j > i) break
      const l = 1 + lines[j + 1]
      const c = (width - target) ** 2 + cost[j + 1]
      if (l < lines[i] || (l === lines[i] && c < cost[i])) {
        lines[i] = l
        cost[i] = c
        next[i] = j + 1
      }
    }
  }
  const out: string[] = []
  for (let i = 0; i < n; i = next[i]) out.push(chunks.slice(i, next[i]).join(""))
  return out
}
