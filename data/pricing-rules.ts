// 看板種類シミュレーターで共通利用する追加費用・選択肢定義
// 料金変更や表記変更はこのファイルだけを直す

// ===== デザイン作成費 =====
/** デザイン作成を依頼した場合の追加費用（税抜。消費税を足すと3,000円〜＝文字だけの簡単なもの。data/installation-fees.ts の DESIGN_FEES と同じ金額） */
export const DESIGN_FEE = 2728

/** デザイン選択肢の内部値（メール等に渡される値） */
export type DesignChoiceValue = "入稿データあり" | "デザイン作成を依頼"

export type DesignOption = {
  value: DesignChoiceValue
  /** UIに表示するタイトル */
  title: string
  /** UIに表示する補足 */
  desc: string
  /** 追加費用（税抜） */
  cost: number
  /** バッジ表記（任意） */
  badge?: string
}

export const DESIGN_OPTIONS: DesignOption[] = [
  {
    value: "入稿データあり",
    title: "入稿データがある",
    desc: "AI / PDF / JPGなど",
    cost: 0,
  },
  {
    value: "デザイン作成を依頼",
    title: "デザイン作成を依頼",
    desc: "手書きメモ等から作成",
    cost: DESIGN_FEE,
    badge: "+3,000円〜",
  },
]

// ===== 取り付け費（税抜。職人1名につき税込33,000円。2026-12-29 依頼者に確認済み） =====
// どのページでも同じ金額になるように、必ずここか data/installation-fees.ts を使う。
/** 職人1名：税込33,000円 */
export const INSTALL_FEE_DEFAULT = 30000
/** 職人2名：税込66,000円 */
export const INSTALL_FEE_TWO = 60000

// ===== 消費税 =====
export const TAX_RATE = 1.1

/** 税込換算（切り捨て） */
export function toTaxIncluded(amountExTax: number): number {
  return Math.floor(amountExTax * TAX_RATE)
}
