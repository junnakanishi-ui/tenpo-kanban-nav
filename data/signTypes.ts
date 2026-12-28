// 看板種類のマスタデータ
// 看板種類カード（SignTypes）・ヒーロー下マルキー（ShowcaseMarquee）など
// 複数のコンポーネントから参照されることを想定しています。

/** 用途カテゴリのキー（フィルター軸／複数割り当て可） */
export type UseCategory = "facade" | "nameplate" | "guide" | "promo"

/** 予算のキー（絞り込み用） */
export type PriceCategory = "low" | "mid" | "high"

/** 用途カテゴリ：キー → 表示ラベル */
export const USE_CATEGORY_LABELS: Record<UseCategory, string> = {
  facade: "お店の正面",
  nameplate: "表札・銘板",
  guide: "案内・誘導",
  promo: "販促・期間限定",
}

/** 予算：キー → 表示ラベル */
export const PRICE_CATEGORY_LABELS: Record<PriceCategory, string> = {
  low: "3万円まで",
  mid: "3〜10万円",
  high: "10万円以上",
}

/** フィルターUIで使う表示順（昇順） */
export const USE_CATEGORY_ORDER: UseCategory[] = ["facade", "nameplate", "guide", "promo"]
export const PRICE_CATEGORY_ORDER: PriceCategory[] = ["low", "mid", "high"]

export type SignType = {
  /** URL用のスラッグ（将来 /sign-types/[slug] で使用） */
  slug: string
  /** 表示名 */
  name: string
  /** カードに表示する説明文 */
  desc: string
  /** カードに表示する用途タグ（最大3つ程度） */
  uses: string[]
  /** カード画像のパス（public/ からの絶対パス） */
  img: string
  /** 画像のalt属性 */
  alt: string
  /** カードの遷移先（個別ページ未作成時は "#"） */
  href: string
  /** 用途カテゴリ（フィルター用・複数可） */
  useCategories: UseCategory[]
  /** この予算で頼める（絞り込み用・複数可）。金額そのものは data/price-guide.ts の PRICE_ROWS から出す */
  budgets: PriceCategory[]
  /** 実ページが存在するか（true=リンク有効 / false=準備中グレー表示） */
  ready: boolean
  /** トップページで「大きいカード」として扱うか */
  featured?: boolean
}

export const signTypes: SignType[] = [
  {
    slug: "plate-sign",
    name: "プレート看板",
    desc: "アルミ複合板にカッティングシートを貼った定番の看板。コスト・耐久性のバランスが良く、初めての店舗看板に最適です。",
    uses: ["飲食店", "クリニック", "オフィス"],
    img: "/images/sign-types/plate-sign.jpg",
    alt: "アルミ複合板のプレート看板の設置例",
    href: "/sign-types/plate-sign",
    useCategories: ["facade", "nameplate"],
    budgets: ["low", "mid"],
    ready: true,
    featured: true,
  },
  {
    slug: "acrylic-sign",
    name: "アクリル看板",
    desc: "透明感と高級感が魅力。LED内照式とも相性が良く、サロン・クリニックで人気。",
    uses: ["美容室", "サロン", "クリニック"],
    img: "/images/sign-types/acrylic-sign.jpg",
    alt: "クリアなアクリル看板の設置例",
    href: "/sign-types/acrylic-sign",
    useCategories: ["facade", "nameplate"],
    budgets: ["low", "mid"],
    ready: true,
  },
  {
    slug: "karup-letter",
    name: "カルプ文字",
    desc: "発泡材を切り出した立体文字。軽量で取付が容易。コスパの良い立体表現。",
    uses: ["美容室", "ショップ", "オフィス"],
    img: "/images/sign-types/karup-letter.jpg",
    alt: "壁面に取り付けられたカルプ文字看板",
    href: "/sign-types/karup-letter",
    useCategories: ["facade"],
    budgets: ["mid"],
    ready: true,
  },
  {
    slug: "stainless-letter",
    name: "ステンレス切文字",
    desc: "金属の質感で高級感のあるサイン。オフィス・ブランド店舗に最適。",
    uses: ["オフィス", "ブランド店舗"],
    img: "/images/sign-types/stainless-letter.jpg",
    alt: "ステンレスの切文字によるエントランスサイン",
    href: "/sign-types/stainless-letter",
    useCategories: ["facade", "nameplate"],
    budgets: ["mid", "high"],
    ready: true,
  },
  {
    slug: "channel-letter",
    name: "チャンネル文字",
    desc: "内蔵LEDで発光する立体文字。遠くからもよく見えて、夜の集客に強い。",
    uses: ["飲食店", "路面店", "夜間営業"],
    img: "/images/sign-types/channel-letter.jpg",
    alt: "夜間に発光するチャンネル文字の看板",
    href: "/sign-types/channel-letter",
    useCategories: ["facade"],
    budgets: ["high"],
    ready: true,
  },
  {
    slug: "led-sign",
    name: "電飾看板・LED看板",
    desc: "LEDで表の面を内側から光らせる看板。壁面・突き出し・スタンドまで、夜営業のお店の集客に。蛍光灯からのLED化も。",
    uses: ["飲食店", "居酒屋", "クリニック"],
    img: "/images/sign-types/led-sign.jpg",
    alt: "夜に白く光るLED看板を付けたカフェの正面",
    href: "/sign-types/led-sign",
    useCategories: ["facade"],
    budgets: ["mid", "high"],
    ready: true,
  },
  {
    slug: "storefront-banner",
    name: "店頭幕",
    desc: "短納期・低コストでお店の顔を作れる布製サイン。期間限定の販促にも◎",
    uses: ["飲食店", "販促", "イベント"],
    img: "/images/sign-types/storefront-banner.jpg",
    alt: "店頭に掲げられた布製の店頭幕",
    href: "/sign-types/storefront-banner",
    useCategories: ["facade", "promo"],
    budgets: ["low", "mid"],
    ready: true,
  },
  {
    slug: "window-sign",
    name: "ウィンドウサイン",
    desc: "ガラス面にカッティングシートを施工。視線を遮らずブランディングできる。",
    uses: ["カフェ", "サロン", "オフィス"],
    img: "/images/sign-types/window-sign.jpg",
    alt: "ガラス面に施工されたウィンドウサイン",
    href: "/sign-types/window-sign",
    useCategories: ["facade", "promo"],
    budgets: ["low", "mid"],
    ready: true,
  },
  {
    slug: "stand-sign",
    name: "スタンド看板",
    desc: "歩道に出して通行人にアピール。A型・電飾スタンドなど種類も豊富。",
    uses: ["飲食店", "サロン", "販促"],
    img: "/images/sign-types/stand-sign.jpg",
    alt: "歩道に設置されたA型スタンド看板",
    href: "/sign-types/stand-sign",
    useCategories: ["guide", "promo"],
    budgets: ["low", "mid"],
    ready: true,
  },
  {
    slug: "projecting-sign",
    name: "突き出し看板",
    desc: "壁から突き出して遠くからでも見つけてもらえます。雑居ビル・路面店で活躍。",
    uses: ["雑居ビル", "路面店", "夜間営業"],
    img: "/images/sign-types/projecting-sign.jpg",
    alt: "雑居ビルから突き出した突き出し看板",
    href: "/sign-types/projecting-sign",
    useCategories: ["facade", "guide"],
    budgets: ["low", "mid"],
    ready: true,
  },
  {
    slug: "original-nobori",
    name: "オリジナルのぼり旗",
    desc: "通りがかりの人へのお知らせやキャンペーンに向いた、目に入りやすい販促の看板。短納期で量産しやすい。",
    uses: ["店先のお知らせ", "イベント", "キッチンカー"],
    img: "/images/sign-types/original-nobori-flag.jpg",
    alt: "店頭に並べられたオリジナルのぼり旗の設置例",
    href: "/sign-types/original-nobori",
    useCategories: ["promo"],
    budgets: ["low"],
    ready: true,
  },
  {
    slug: "freestanding-sign",
    name: "自立看板",
    desc: "駐車場や敷地の入口に建てるポールサイン・野立て看板・タワーサイン。走る車から見つけてもらう“目印”。基礎工事込みで全国対応。",
    uses: ["ロードサイド", "クリニック", "工場・施設"],
    img: "/images/sign-types/freestanding-sign/gallery-dental-road.jpg",
    alt: "道路ぎわに立つ歯科医院の自立看板",
    href: "/sign-types/freestanding-sign",
    useCategories: ["facade", "guide"],
    budgets: ["mid", "high"],
    ready: true,
  },
]
