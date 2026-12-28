// カルプ文字 料金計算のデータと計算
// 金額は、通販サインシティの「カルプ文字の価格表」（2026年11月4日に改定されたもの。2026-12-28 に照合）と同じ。
// 金額＝（1文字の基本製作費 × 文字数 ＋ 表面のシート貼り）× 消費税。
import { INSTALL_FEE_DEFAULT, toTaxIncluded } from "@/data/pricing-rules"

// ===== もとの色 =====
export type KarupColor = "white" | "black"

export const KARUP_COLORS: { id: KarupColor; name: string; description: string; recommendedFor: string[] }[] = [
  {
    id: "white",
    name: "白カルプ",
    description: "表面はつや有りアクリル。明るく清潔感のある仕上がりで、ロゴや社名を爽やかに見せたいお店やオフィスに人気です。",
    recommendedFor: ["オフィス", "クリニック", "美容室", "ショップ"],
  },
  {
    id: "black",
    name: "黒カルプ",
    description: "表面はつや消しアクリル。落ち着いた高級感や重みが出て、バーやアパレル、士業の事務所などに向いています。",
    recommendedFor: ["バー", "アパレル", "士業", "飲食店"],
  },
]

// ===== 文字の種類（漢字・かなは形が細かいので、少し高い） =====
export type KarupCharType = "english" | "kanji"

export const KARUP_CHAR_TYPES: { id: KarupCharType; name: string }[] = [
  { id: "english", name: "ローマ字・数字" },
  { id: "kanji", name: "漢字・ひらがな・カタカナ" },
]

// ===== 厚み =====
export type Thickness = "10mm" | "20mm" | "30mm"
const THICKNESS_INDEX: Record<Thickness, 0 | 1 | 2> = { "10mm": 0, "20mm": 1, "30mm": 2 }

// ===== 仕上げ =====
export type Finish = "raw" | "sheet" | "paint"

export const KARUP_FINISHES: { id: Finish; name: string }[] = [
  { id: "sheet", name: "カッティングシート貼り" },
  { id: "raw", name: "素地仕上げ" },
  { id: "paint", name: "塗装仕上げ" },
]

// ===== 価格（税抜・円） =====
/** もとの色 → 文字の種類 → 文字の高さ（mm）→ 1文字の基本製作費 [厚み10mm, 20mm, 30mm] */
const BASE: Record<KarupColor, Record<KarupCharType, Record<number, readonly [number, number, number]>>> = {
  white: {
    english: {
      100: [2500, 3100, 3400],
      200: [3800, 4600, 5000],
      300: [5500, 6700, 7400],
      400: [7800, 9500, 10400],
      500: [10400, 12600, 13800],
      600: [13200, 16100, 17600],
      700: [16400, 20000, 21900],
      800: [19700, 24000, 26200],
      900: [23100, 28200, 30800],
    },
    kanji: {
      100: [2900, 3700, 4000],
      200: [4400, 5500, 6000],
      300: [6400, 8100, 8800],
      400: [9000, 11400, 12400],
      500: [11900, 15100, 16500],
      600: [15200, 19300, 21100],
      700: [18900, 24000, 26300],
      800: [22600, 28800, 31400],
      900: [26600, 33800, 37000],
    },
  },
  black: {
    english: {
      100: [3200, 3900, 4200],
      200: [4700, 5800, 6300],
      300: [6900, 8400, 9200],
      400: [9700, 11900, 13000],
      500: [12900, 15800, 17200],
      600: [16500, 20100, 22000],
      700: [20500, 25000, 27400],
      800: [24600, 30000, 32700],
      900: [28900, 35200, 38500],
    },
    kanji: {
      100: [3600, 4600, 5000],
      200: [5400, 6900, 7500],
      300: [8000, 10100, 11000],
      400: [11200, 14200, 15500],
      500: [14900, 18900, 20700],
      600: [19000, 24100, 26400],
      700: [23600, 30000, 32800],
      800: [28200, 35900, 39300],
      900: [33200, 42300, 46200],
    },
  },
}

/** 表面にシートを貼る費用。文字の高さ（mm）→ [1文字目, 2文字目から1文字ごと] */
const SHEET: Record<number, readonly [number, number]> = {
  100: [4000, 400],
  200: [5000, 600],
  300: [5000, 1000],
  400: [5000, 1500],
  500: [5000, 1500],
  600: [6000, 2000],
  700: [6000, 2000],
  800: [7000, 3000],
  900: [8000, 3000],
}

export const KARUP_HEIGHT_MIN = 100
export const KARUP_HEIGHT_MAX = 900

/** 途中の大きさは、ひとつ上の大きさの値段になる（15cm → 20cm の値段） */
const priceTier = (charHeight: number) => Math.min(KARUP_HEIGHT_MAX, Math.max(KARUP_HEIGHT_MIN, Math.ceil(charHeight / 100) * 100))

export type KarupCalcInput = {
  color: KarupColor
  charType: KarupCharType
  /** 文字の高さ（mm） */
  charHeight: number
  charCount: number
  thickness: Thickness
  finish: Finish
  /** デザイン費（税抜）。頼まないときは 0 */
  designCost: number
}

export type KarupCalcResult = {
  onlyTotalInTax: number
  installTotalInTax: number
}

/** 塗装は色と形で変わるため、シート貼りと同じ金額を下限として出す（画面では「〜」を付ける） */
export function calcKarup(input: KarupCalcInput): KarupCalcResult {
  const tier = priceTier(input.charHeight)
  const count = Math.max(1, input.charCount)
  const base = BASE[input.color][input.charType][tier][THICKNESS_INDEX[input.thickness]] * count
  const surface = input.finish === "raw" ? 0 : SHEET[tier][0] + SHEET[tier][1] * (count - 1)
  const ex = base + surface + input.designCost
  return { onlyTotalInTax: toTaxIncluded(ex), installTotalInTax: toTaxIncluded(ex + INSTALL_FEE_DEFAULT) }
}

export const KARUP_SIM_NOTES: string[] = [
  "看板だけを作って届けるときの目安です。文字の位置を合わせる原寸の紙と、裏の両面テープは無料で付きます。",
  "ロゴの形、細かい書体、木目調のシート、横まで色を塗る仕上げは、別にお見積もりします。",
  "送料は別途です。取り付け費は、高さや壁の種類で変わります。",
  "高さ90cmを超える文字や、厚み15mm・50mmなども作れます。お気軽にご相談ください。",
]
