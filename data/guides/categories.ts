import type { GuideCategory, GuideCategorySlug } from "./types"

export const GUIDE_CATEGORIES: GuideCategory[] = [
  {
    slug: "basics",
    name: "看板の基礎知識",
    nameEn: "BASICS",
    desc: "看板の種類・名前・素材・サイズなど、看板を初めて作る前に知っておきたいこと。",
    meta: {
      title: "看板の基礎知識｜種類・素材・サイズ・用語がわかる記事一覧｜店舗看板ナビ",
      description:
        "看板の種類と名前、素材の違い、サイズや文字の大きさの決め方など、店舗看板を初めて作る方向けの基礎知識をまとめた記事一覧。読んだあとは、そのまま写真を送って無料相談できます。",
    },
  },
  {
    slug: "cost",
    name: "費用・相場",
    nameEn: "COST",
    desc: "看板の製作費・施工費・撤去費の相場、見積もりの見方、経費処理まで。",
    meta: {
      title: "看板の費用・相場｜製作費・施工費・撤去費・勘定科目の記事一覧｜店舗看板ナビ",
      description:
        "看板にかかる費用の相場（製作費・施工費・撤去費）、見積書の内訳の見方、耐用年数と減価償却・勘定科目まで。お金まわりの疑問にまとめて答える記事一覧です。",
    },
  },
  {
    slug: "design",
    name: "デザイン・集客",
    nameEn: "DESIGN",
    desc: "目を引く配色・フォント・レイアウト、載せるべき文言など、集客につながる看板デザインのコツ。",
    meta: {
      title: "看板デザインのコツ｜配色・フォント・文言・集客の記事一覧｜店舗看板ナビ",
      description:
        "目立つ看板の配色、読みやすいフォント、通行人の足を止める文言、業種別のデザイン事例など、集客につながる看板デザインの考え方をまとめた記事一覧です。",
    },
  },
  {
    slug: "rules",
    name: "ルール・法律",
    nameEn: "RULES",
    desc: "屋外広告物条例、許可申請、テナントの原状回復など、看板を出す前に確認すべきルール。",
    meta: {
      title: "看板のルール・法律｜屋外広告物条例・許可申請・テナント規約の記事一覧｜店舗看板ナビ",
      description:
        "屋外広告物条例と許可申請の流れ、道路使用許可、テナント契約と原状回復、安全点検の義務など、看板を出す前に知っておくべきルールをわかりやすく解説した記事一覧です。",
    },
  },
  {
    slug: "diy-materials",
    name: "自作・看板資材",
    nameEn: "DIY & MATERIALS",
    desc: "アルミ複合板・カッティングシート・のぼりポールなど、自分で作る・買う人のための資材ガイド。",
    meta: {
      title: "看板の自作・資材ガイド｜アルミ複合板・カッティングシート・のぼりの記事一覧｜店舗看板ナビ",
      description:
        "看板を自分で作りたい方、資材だけ購入したい方のためのガイド。アルミ複合板やカッティングシートの選び方・貼り方、のぼりポールや土台の選び方、A型看板の選び方などをまとめています。",
    },
  },
  {
    slug: "opening",
    name: "開業・店舗運営",
    nameEn: "OPENING",
    desc: "飲食店・サロン・治療院・キッチンカーなど、開業準備と店舗運営に役立つ看板・販促の知識。",
    meta: {
      title: "開業・店舗運営に役立つ看板の知識｜飲食店・サロン・キッチンカーの記事一覧｜店舗看板ナビ",
      description:
        "飲食店・美容サロン・整骨院・キッチンカーなどの開業準備チェックリストと、オープン時に揃えるべき看板・のぼり・販促物の考え方をまとめた記事一覧です。",
    },
  },
  {
    slug: "maintenance",
    name: "点検・修理・撤去",
    nameEn: "MAINTENANCE",
    desc: "看板の寿命、落下事故を防ぐ点検、LED交換や張り替え、撤去・処分の費用と流れ。",
    meta: {
      title: "看板の点検・修理・撤去｜寿命・落下対策・LED交換・撤去費用の記事一覧｜店舗看板ナビ",
      description:
        "看板の耐用年数、落下事故を防ぐ安全点検、電飾看板のLED交換や表の面の張り替え、閉店・移転時の撤去費用と流れなど、看板のメンテナンスに関する記事一覧です。",
    },
  },
]

export function getGuideCategory(slug: string): GuideCategory | undefined {
  return GUIDE_CATEGORIES.find((c) => c.slug === slug)
}

export const GUIDE_CATEGORY_SLUGS = GUIDE_CATEGORIES.map((c) => c.slug) as GuideCategorySlug[]
