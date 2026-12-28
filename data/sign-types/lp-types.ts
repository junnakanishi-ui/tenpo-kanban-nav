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
  /** 省略時は「取り付け費」 */
  installLabel?: string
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
  /** 工事がいらない看板（のぼり・スタンド）だけ。取り付け費の案内のかわりに出す言葉 */
  noWork?: { heading: string; costTitle: string; costText: string }
}

export type LpFaq = { id: string; question: string; answer: string }

export type LpEcItem = {
  name: string
  description: string
  price?: string
  url: string
  image?: LpImage
}

/** 料金計算の選択肢に添える、人と並べた絵（単位は mm。表示する面の大きさ） */
export type EstimateFigure = {
  form: "fabric" | "round" | "square" | "banner" | "aframe" | "ledstand" | "flag" | "miniflag" | "post" | "base" | "field" | "pole" | "tower"
  w: number
  h: number
  /** 地面から看板の下までの高さ（省略時は形ごとの標準） */
  lift?: number
  lit?: boolean
  /** 両面タイプ */
  both?: boolean
}

export type EstimateOption = {
  id: string
  /** 専門用語を使わない言い方 */
  label: string
  desc?: string
  /** 問い合わせに引き継ぐ正式な言い方（社内用。画面には出さない。省略時は label） */
  value?: string
  /** 「定番」など、選ぶ手がかりになる短い言葉 */
  tag?: string
  /** 税込価格。base の手順では1つあたりの金額、それ以外では追加料金 */
  price?: number
  /** この選択肢だけ取り付け費が違うとき（税込） */
  installPrice?: number
  /** 係数（base の合計に掛ける） */
  factor?: number
  image?: LpImage
  figure?: EstimateFigure
  /** groups のどれに入るか */
  group?: string
  /** 文字の高さ（mm）。人と並べた図に使う */
  letterHeight?: number
}

/** 先に大きく分けて選ぶもの（光る／光らない、縦長／横長など） */
export type EstimateGroup = { id: string; label: string; /** 控えの欄に出す短い言い方 */ short?: string; text?: string; image?: LpImage; defaultId?: string }

export type EstimateStep = {
  id: string
  /** 見積もりの控えと問い合わせに残す、短い項目名 */
  name: string
  title: string
  help?: string
  /** base: 1つあたりの金額 / extra: 係数や追加料金 */
  mode: "base" | "extra"
  /** 数に関わらず1回だけ加算（デザイン費など） */
  perOrder?: boolean
  options: EstimateOption[]
  defaultId?: string
  groups?: EstimateGroup[]
  cols?: 2 | 3
  note?: string
  /** お客様に選ばせず、ほかの選択と数から自動で決める */
  auto?: { off?: { step: string; option: string; use: string }; byQty: { upTo: number; use: string }[] }
}

export type EstimateConfig = {
  title: string
  lead: string
  /** 問い合わせに引き継ぐ看板種類名 */
  signTypeLabel: string
  steps: EstimateStep[]
  qty?: {
    label: string
    min: number
    max: number
    default: number
    unit: string
    /** 金額の前に付ける単位（「1文字」「1m²」など）。1台・1枚のように言うまでもないものは省く */
    per?: string
    /** この手順の中で数も選ぶ。省略時は最初の手順の次に、数だけの手順を出す */
    inStep?: string
    title?: string
    help?: string
    /** 数にあわせて描く図 */
    scale?: "letters" | "glass"
  }
  /** 取り付けまで頼むときの費用（税込・目安） */
  install?: { text: string; note: string; price: number }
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
