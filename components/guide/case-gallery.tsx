import Image from "next/image"
import Link from "next/link"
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
  { src: `${ST}/stand-sign/var-led-seikotsu.jpg`, alt: "黄色地に症状・受付時間・駐車場の案内を入れた整骨院の電飾スタンド看板", tag: "整骨院", caption: "症状・受付時間・駐車場の案内まで。黄色地で歩道からよく目立つ" },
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
export function pickCases({ signTypeSlugs, category, avoid = [], max = 6 }: { signTypeSlugs?: string[]; category: GuideCategorySlug; avoid?: string[]; max?: number }): CaseItem[] {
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
  // 2列・3列のグリッドで端数が出ないよう、偶数枚（6 or 4）にそろえる
  if (out.length < max && out.length % 2 === 1) out.pop()
  return out
}

const TYPE_NAME = Object.fromEntries(signTypes.map((t) => [t.slug, t.name]))

/** 記事本文の後に置く「この記事に関連する施工事例」 */
export function CaseGallery({ items }: { items: CaseItem[] }) {
  if (items.length < 2) return null
  return (
    <section aria-labelledby="article-cases" className="mt-12">
      <p className="text-xs font-bold tracking-widest text-accent">WORKS</p>
      <h2 id="article-cases" className="mt-1 text-xl font-black text-primary">
        <Jp>この記事に関連する施工事例</Jp>
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
        記事で取り上げた看板を、実際の店舗に取り付けた事例です。写真から、それぞれの看板の価格・サイズ・事例をまとめたページへ移動できます。
      </p>
      <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
        {items.map((c) => (
          <li key={c.src}>
            <Link href={signTypePath(c.slug)} className="group flex h-full flex-col overflow-hidden rounded-2xl bg-card ring-1 ring-border transition hover:shadow-lg hover:ring-primary/30">
              <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                <Image
                  src={c.src}
                  alt={c.alt}
                  fill
                  sizes="(min-width: 1024px) 250px, (min-width: 640px) 33vw, 50vw"
                  className="object-cover transition duration-500 group-hover:scale-[1.05]"
                />
                {c.tag ? (
                  <span className="absolute left-2 top-2 max-w-[calc(100%-1rem)] truncate rounded-full bg-primary/85 px-2.5 py-0.5 text-[12px] font-bold text-primary-foreground backdrop-blur sm:text-[12px]">
                    {c.tag}
                  </span>
                ) : null}
              </div>
              <div className="flex flex-1 flex-col p-3 sm:p-4">
                <p className="text-xs font-black text-accent">{TYPE_NAME[c.slug] ?? "看板"}</p>
                <p className="mt-1 line-clamp-3 flex-1 text-xs leading-relaxed text-foreground sm:text-[13px]">{c.caption}</p>
                <span className="mt-2 inline-flex items-center gap-1 text-[12px] font-bold text-primary sm:text-xs">
                  価格と事例を見る
                  <ArrowRight className="h-3 w-3 transition group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-right">
        <Link href={ROUTES.signTypes} className="inline-flex items-center gap-1 text-sm font-bold text-primary underline-offset-4 hover:underline">
          看板の種類と事例をすべて見る
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </p>
    </section>
  )
}
