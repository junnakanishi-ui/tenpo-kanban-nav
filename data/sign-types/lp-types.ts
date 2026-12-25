// 汎用LP（データ駆動）の型定義
// 新しい看板種類のLPは data/sign-types/lp/<slug>.ts にこの型でデータを書くだけで生成される。

export type LpImage = { src: string; alt: string }

export type LpHero = {
  /** 大見出し。行は \n で区切る。1行は全角13文字前後まで・2行が目安 */
  title: string
  /** 見出し直下の短い説明（2〜3行・80文字前後） */
  summary: string
  /** ヒーロー直下に出す、くわしい導入文（長くてよい） */
  subtitle: string
  image: LpImage
  /** 省略時は共通バッジ（製作のみOK・全国施工・見積無料） */
  badges?: string[]
  /** 価格目安・納期目安などの3項目 */
  facts?: { label: string; value: string }[]
}

export type LpGalleryItem = LpImage & { caption: string; tag?: string }

export type LpFeature = { id: string; title: string; description: string; image: LpImage }

export type LpVariation = {
  id: string
  name: string
  description: string
  image: LpImage
  priceHint?: string
  badge?: string
  bullets?: string[]
}

export type LpSpecItem = { id: string; title: string; description: string; image: LpImage }

export type LpPriceTable = {
  title: string
  lead?: string
  /** 先頭は行ラベル列の見出し */
  columns: string[]
  rows: { label: string; values: string[]; highlight?: boolean; note?: string }[]
  notes?: string[]
}

export type LpPriceExample = {
  id: string
  title: string
  spec: string
  production: string
  install?: string
  total: string
  image?: LpImage
  tags?: string[]
}

export type LpCopyGroup = { industry: string; lines: string[] }

export type LpIndustryCase = {
  id: string
  industry: string
  catch: string
  description: string
  image: LpImage
  href?: string
}

export type LpComparison = {
  title: string
  lead?: string
  /** 先頭列（index 0）がこのLPの看板種類 */
  headers: string[]
  rows: { axis: string; values: string[]; winner?: number }[]
  conclusion?: string
}

export type LpChecklist = { title: string; items: string[]; image: LpImage }

export type LpConstruction = {
  lead: string
  diyOk: LpChecklist
  proRecommend: LpChecklist
  /** 省略時は共通の施工費目安を表示 */
  feeNotes?: { label: string; value: string }[]
}

export type LpFaq = { id: string; question: string; answer: string }

export type LpEcItem = {
  name: string
  description: string
  price?: string
  url: string
  image?: LpImage
}

export type EstimateOption = {
  id: string
  label: string
  desc?: string
  badge?: string
  /** 税込価格（base / add モードで使用） */
  price?: number
  /** 係数（factor モードで使用） */
  factor?: number
}

export type EstimateStep = {
  id: string
  title: string
  help?: string
  /** base: 価格を合算 / factor: 係数を乗算 / add: 固定額を加算 */
  mode: "base" | "factor" | "add"
  /** add モードで数量に関わらず1回だけ加算（デザイン費など） */
  perOrder?: boolean
  options: EstimateOption[]
  defaultId?: string
}

export type EstimateConfig = {
  title: string
  lead: string
  /** 問い合わせに引き継ぐ看板種類名 */
  signTypeLabel: string
  steps: EstimateStep[]
  qty?: { label: string; min: number; max: number; default: number; unit: string }
  /** 施工オプション（税込・目安） */
  install?: { label: string; desc: string; price: number }
  notes: string[]
}

export type SignTypeLP = {
  slug: string
  name: string
  nameEn: string
  meta: { title: string; description: string }
  hero: LpHero
  gallery?: { title: string; lead?: string; items: LpGalleryItem[] }
  whatIs: { title: string; lead: string; features: LpFeature[]; note?: string }
  variations?: { title: string; lead?: string; items: LpVariation[] }
  specGuide?: { title: string; lead?: string; items: LpSpecItem[] }
  estimate?: EstimateConfig
  priceTable?: LpPriceTable
  priceExamples?: { title: string; lead?: string; items: LpPriceExample[] }
  copyIdeas?: { title: string; lead?: string; groups: LpCopyGroup[] }
  industries?: { title: string; lead?: string; items: LpIndustryCase[] }
  comparison?: LpComparison
  construction: LpConstruction
  faqs: LpFaq[]
  ec?: { title: string; lead: string; items: LpEcItem[] }
  /** 関連看板の slug（data/signTypes.ts） */
  related: string[]
  finalCta: { label?: string; title: string; subtitle: string }
}
