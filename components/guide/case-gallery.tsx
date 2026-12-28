import Image from "next/image"
import Link from "@/components/site/link"
import { ArrowRight } from "lucide-react"
import type { GuideCategorySlug } from "@/data/guides/types"
import { getLp } from "@/data/sign-types/lp"
import { PLATE_SIGN_WORK_EXAMPLES } from "@/data/sign-types/plate-sign"
import { ACRYLIC_INDUSTRIES } from "@/data/sign-types/acrylic-sign"
import { KARUP_INDUSTRIES } from "@/data/sign-types/karup-letter"
import { signTypes } from "@/data/signTypes"
import { ROUTES, signTypePath } from "@/lib/routes"
import { Jp } from "@/components/site/jp"

export type CaseItem = {
  src: string
  alt: string
  /** 業種などの短いラベル */
  tag?: string
  caption: string
  /** 看板の種類（LP の slug） */
  slug: string
}

const ST = "/images/sign-types"

/** プレート看板：白無地が主役の事例は除き、業種の違いが伝わる順に */
const PLATE_ORDER = ["yakitori", "ramen", "realestate", "sushi", "bakery", "wagashi", "dental", "salon", "seitai", "studio"]

/** ステンレス切文字 LP の事例写真（components/sign-type-lp/stainless/case-section.tsx と同じ写真） */
const STAINLESS_CASES: Omit<CaseItem, "slug">[] = [
  { src: `${ST}/stainless-letter/case-02.jpg`, alt: "白い外壁に青とオレンジの2色塗装で仕上げたステンレス切文字「SHOP」", tag: "店舗ファサード", caption: "2色塗装の切文字。外壁の色に合わせて、ロゴの色をそのまま再現" },
  { src: `${ST}/stainless-letter/case-03.jpg`, alt: "黒い箱曲げベースにヘアライン仕上げのステンレス切文字「OFFICE」を載せた事例", tag: "オフィス", caption: "ヘアライン仕上げ＋黒いベース。オフィスの入口に重厚感を" },
  { src: `${ST}/stainless-letter/case-04.jpg`, alt: "サロンの入口横の壁に黒い塗装仕上げのステンレス切文字「SALON」", tag: "サロン", caption: "小さめの黒文字で上品に。ドア横の限られた壁面にも" },
  { src: `${ST}/stainless-letter/case-06.jpg`, alt: "塗装とヘアライン仕上げを組み合わせたステンレス切文字「BRAND」", tag: "ショップ", caption: "黒塗装とヘアラインの組み合わせ。素材感で“本物感”を出す" },
  { src: `${ST}/stainless-letter/case-01.jpg`, alt: "店舗の外壁に黒い塗装仕上げのステンレス切文字「STORE」を取り付けた事例", tag: "物販店", caption: "厚みのある黒の切文字。遠くからでも店名がくっきり読める" },
]

/** スタンド看板：店先に置いた実例を先頭に、写真の内容に合わせた説明で */
const STAND_CASES: Omit<CaseItem, "slug">[] = [
  { src: `${ST}/stand-sign/case-fukuju.jpg`, alt: "中華料理店の入口脇に置いた電飾スタンド看板。店名・営業時間・料理の写真が入っている", tag: "中華料理店", caption: "店名・営業時間・料理写真を1台に。入口の脇で通行人の目線に入る" },
  { src: `${ST}/stand-sign/var-led-pharmacy.jpg`, alt: "「薬」の大きな文字と処方せん受付の案内を入れた薬局の電飾スタンド看板", tag: "薬局・電飾", caption: "大きな「薬」の一文字と処方せん受付。遠くからでも何の店かが伝わる" },
  { src: `${ST}/stand-sign/scene-seikotsu.jpg`, alt: "受付時間の表と「夜20時まで受付」を大きく入れた、鍼灸整骨院の電飾スタンド看板", tag: "整骨院", caption: "受付時間の表と「夜20時まで受付」を大きく。仕事帰りの人の目に留まる" },
  { src: `${ST}/stand-sign/var-led-sushi.jpg`, alt: "焼鳥店の電飾スタンド看板。ねぎまの価格と2階への案内が入っている", tag: "焼鳥店・電飾", caption: "看板メニューの価格を大きく。2階の店へ誘導する案内入り" },
  { src: `${ST}/stand-sign/var-led-cafe.jpg`, alt: "店内の写真を全面に入れたカフェバーの電飾スタンド看板", tag: "カフェバー・夜", caption: "店内写真を全面に。夜は光る写真で店の雰囲気がそのまま伝わる" },
  { src: `${ST}/stand-sign/var-a-salon.jpg`, alt: "黒いフレームのA型看板に美容サロンのロゴを大きく入れた事例", tag: "美容室・A型", caption: "黒枠のA型にロゴを大きく。シンプルでもお店の世界観が伝わる" },
]

/** 記事に看板の種類の指定がないときの、カテゴリ別の代表的な看板 */
const CATEGORY_FALLBACK: Record<GuideCategorySlug, string[]> = {
  basics: ["plate-sign", "projecting-sign", "channel-letter", "stand-sign"],
  cost: ["plate-sign", "projecting-sign", "channel-letter"],
  design: ["storefront-banner", "stand-sign", "projecting-sign"],
  rules: ["projecting-sign", "freestanding-sign", "channel-letter"],
  "diy-materials": ["plate-sign", "stand-sign", "window-sign"],
  opening: ["storefront-banner", "window-sign", "projecting-sign"],
  maintenance: ["channel-letter", "projecting-sign", "freestanding-sign"],
}


function casesFor(slug: string): CaseItem[] {
  if (slug === "plate-sign") {
    return PLATE_ORDER.map((id) => PLATE_SIGN_WORK_EXAMPLES.find((w) => w.id === id))
      .filter((w): w is NonNullable<typeof w> => Boolean(w))
      .map((w) => ({ src: w.imagePath, alt: w.imageAlt, tag: w.categoryLabel, caption: `${w.storeName}｜${w.detail}`, slug }))
  }
  if (slug === "acrylic-sign") {
    return ACRYLIC_INDUSTRIES.map((x) => ({ src: x.imagePath, alt: x.imageAlt, tag: x.industry, caption: x.catch, slug }))
  }
  if (slug === "karup-letter") {
    return KARUP_INDUSTRIES.map((x) => ({ src: x.imagePath, alt: x.imageAlt, tag: x.industry, caption: x.catch, slug }))
  }
  if (slug === "stainless-letter") {
    return STAINLESS_CASES.map((x) => ({ ...x, slug }))
  }
  if (slug === "stand-sign") {
    return STAND_CASES.map((x) => ({ ...x, slug }))
  }
  const lp = getLp(slug)
  return (lp?.gallery?.items ?? []).map((g) => ({ src: g.src, alt: g.alt, tag: g.tag, caption: g.caption, slug }))
}

/**
 * 記事に関連する看板の種類から、各LPの事例写真を種類が偏らないよう順番に選ぶ。
 * avoid に渡した写真（記事のヒーローなど）は使わない。
 */
export function pickCases({ signTypeSlugs, category, avoid = [], max = 4 }: { signTypeSlugs?: string[]; category: GuideCategorySlug; avoid?: string[]; max?: number }): CaseItem[] {
  const slugs = (signTypeSlugs && signTypeSlugs.length > 0 ? signTypeSlugs : CATEGORY_FALLBACK[category]).filter((s, i, a) => a.indexOf(s) === i)
  const lists = slugs.map(casesFor).filter((l) => l.length > 0)
  const used = new Set(avoid)
  const out: CaseItem[] = []
  for (let round = 0; out.length < max && lists.some((l) => l.length > round); round++) {
    for (const list of lists) {
      const item = list[round]
      if (!item || used.has(item.src)) continue
      used.add(item.src)
      out.push(item)
      if (out.length >= max) break
    }
  }
  // 2列で端数が出ないよう、偶数枚にそろえる
  if (out.length < max && out.length % 2 === 1) out.pop()
  return out
}

const TYPE_NAME = Object.fromEntries(signTypes.map((t) => [t.slug, t.name]))

/** 記事本文の後に置く、看板の例 */
export function CaseGallery({ items }: { items: CaseItem[] }) {
  if (items.length < 2) return null
  return (
    <section aria-labelledby="article-cases" className="mt-16">
      <h2 id="article-cases" className="text-[1.375rem] font-black text-primary md:text-[1.625rem]">
        <Jp>こんな看板が作れます</Jp>
      </h2>
      <p className="mt-2 text-base leading-[1.8] text-foreground">気になる写真から、その看板の価格や大きさのページへ進めます。</p>
      <ul className="swipe mt-6 grid gap-x-5 gap-y-8 sm:grid-cols-2">
        {items.map((c) => (
          <li key={c.src}>
            <Link href={signTypePath(c.slug)} className="group block">
              <span className="relative block aspect-[4/3] overflow-hidden rounded-2xl bg-muted">
                <Image
                  src={c.src}
                  alt={c.alt}
                  fill
                  sizes="(min-width: 1024px) 380px, (min-width: 640px) 46vw, 80vw"
                  className="object-cover transition duration-700 group-hover:scale-[1.04]"
                />
                {c.tag ? (
                  <span className="absolute left-3 top-3 max-w-[calc(100%-1.5rem)] truncate rounded-full bg-primary/90 px-3 py-1 text-sm font-bold text-primary-foreground">
                    {c.tag}
                  </span>
                ) : null}
              </span>
              <span className="mt-3 flex items-center gap-1.5 text-[17px] font-black text-primary group-hover:underline group-hover:underline-offset-4">
                {TYPE_NAME[c.slug] ?? "看板"}の価格を見る
                <ArrowRight className="h-[18px] w-[18px] text-accent transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
              <span className="mt-1 block text-[15px] leading-[1.75] text-foreground md:text-base">{c.caption}</span>
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-7">
        <Link href={ROUTES.signTypes} className="inline-flex min-h-11 items-center gap-1.5 text-base font-bold text-primary underline underline-offset-4 hover:text-accent">
          看板の種類をぜんぶ見る
          <ArrowRight className="h-[18px] w-[18px]" aria-hidden="true" />
        </Link>
      </p>
    </section>
  )
}
