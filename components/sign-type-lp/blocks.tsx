import Image from "next/image"
import Link from "@/components/site/link"
import type { ReactNode } from "react"
import { ArrowRight, ArrowUpRight, Check } from "lucide-react"
import { EcLink } from "@/components/guide/ec-link"
import { CtaLink } from "@/components/site/cta-link"
import { LineButton } from "@/components/site/line-button"
import { SectionHeading } from "@/components/site/section-heading"
import { Jp } from "@/components/site/jp"
import type { LpEcItem } from "@/data/sign-types/lp-types"
import { signTypes } from "@/data/signTypes"
import { ecPhoto } from "@/data/ec-photos"
import { getPriceRow } from "@/data/price-guide"
import { contactHref, type ContactParams } from "@/lib/contact-href"

/*
 * 看板の種類ページ（/sign-types/…）で共通に使う並べ方。
 * 「見出し＋白いカード3枚」ばかりにならないように、写真の大きさと置き方を変えたものを用意している。
 */

type Img = { src: string; alt: string }

export type PhotoItem = {
  id: string
  title: string
  text: ReactNode
  image: Img
  /** 題名の下に置くオレンジの一言 */
  sub?: string
  /** 写真の左上に載せるラベル */
  badge?: string
  /** 向いている使い方など */
  tags?: readonly string[]
  /** 説明の下の補足 */
  note?: string
  href?: string
  linkLabel?: string
}

function PhotoBox({ image, badge, sizes, className }: { image: Img; badge?: string; sizes: string; className: string }) {
  return (
    <div className={`relative overflow-hidden rounded-2xl bg-muted md:rounded-3xl ${className}`}>
      <Image src={image.src} alt={image.alt} fill sizes={sizes} className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
      {badge && (
        <span className="absolute left-3 top-3 rounded-full bg-primary px-3.5 py-1.5 text-[15px] font-bold leading-none text-primary-foreground md:left-4 md:top-4">
          {badge}
        </span>
      )}
    </div>
  )
}

function ItemText({ item, big }: { item: PhotoItem; big?: boolean }) {
  return (
    <>
      <h3 className={`font-black leading-snug text-primary ${big ? "text-[1.375rem] md:text-[1.75rem]" : "text-xl md:text-[1.375rem]"}`}>
        <Jp>{item.title}</Jp>
      </h3>
      {item.sub && (
        <p className="mt-1.5 text-base font-bold leading-snug text-accent">
          <Jp>{item.sub}</Jp>
        </p>
      )}
      <div className="mt-2.5 text-base leading-[1.85] text-foreground">{item.text}</div>
      {item.tags && item.tags.length > 0 && (
        <p className="mt-3 text-base leading-[1.75] text-foreground">
          <span className="font-bold text-primary">向いているのは　</span>
          {item.tags.join("・")}
        </p>
      )}
      {item.note && <p className="mt-2 text-[15px] leading-[1.75] text-foreground">{item.note}</p>}
      {item.href && (
        <span className="mt-3 inline-flex items-center gap-1.5 text-base font-bold text-primary group-hover:underline group-hover:underline-offset-4">
          {item.linkLabel ?? "くわしく見る"}
          <ArrowRight className="h-[18px] w-[18px] text-accent" aria-hidden="true" />
        </span>
      )}
    </>
  )
}

/** 枠を付けず、大きな写真の下に題名と説明を置く。2列または3列。スマホで横に送りたいときは swipe */
export function PhotoColumns({ items, cols = 3, swipe, className = "" }: { items: PhotoItem[]; cols?: 2 | 3; swipe?: boolean; className?: string }) {
  const grid = cols === 2 ? "sm:grid-cols-2 md:gap-x-8" : "sm:grid-cols-2 lg:grid-cols-3 md:gap-x-7"
  const sizes = cols === 2 ? "(min-width: 1280px) 590px, (min-width: 640px) 48vw, 94vw" : "(min-width: 1280px) 390px, (min-width: 640px) 48vw, 94vw"
  return (
    <ul className={`${swipe ? "swipe " : ""}grid gap-x-5 gap-y-10 md:gap-y-14 ${grid} ${className}`.trim()}>
      {items.map((item) => {
        const body = (
          <>
            <PhotoBox image={item.image} badge={item.badge} sizes={sizes} className="aspect-[3/2]" />
            <div className="mt-5">
              <ItemText item={item} />
            </div>
          </>
        )
        return (
          <li key={item.id}>
            {item.href ? (
              <Link href={item.href} className="group block">
                {body}
              </Link>
            ) : (
              <div className="group">{body}</div>
            )}
          </li>
        )
      })}
    </ul>
  )
}

/** 大きな写真と説明を、左右交互に並べる。1つずつじっくり読んでほしい内容に */
export function PhotoRows({ items, className = "" }: { items: PhotoItem[]; className?: string }) {
  return (
    <ul className={`space-y-12 md:space-y-16 ${className}`.trim()}>
      {items.map((item, i) => (
        <li key={item.id} className="group grid items-center gap-5 md:grid-cols-12 md:gap-10 lg:gap-14">
          <div className={`md:col-span-7 ${i % 2 === 1 ? "md:order-2" : ""}`}>
            <PhotoBox image={item.image} badge={item.badge} sizes="(min-width: 1280px) 690px, (min-width: 768px) 56vw, 94vw" className="aspect-[3/2]" />
          </div>
          <div className="md:col-span-5">
            <ItemText item={item} big />
          </div>
        </li>
      ))}
    </ul>
  )
}

export type Choice = { title: string; items: readonly string[]; image: Img }

/** 「自分で付ける」と「取り付けまで頼む」を大きく2つ並べる */
export function DiyOrPro({
  diy,
  pro,
  badges = ["自分で付けられます", "取り付けまでお任せ"],
  className = "",
}: {
  diy: Choice
  pro: Choice
  badges?: readonly [string, string]
  className?: string
}) {
  const cards = [
    { ...diy, badge: badges[0], dark: false },
    { ...pro, badge: badges[1], dark: true },
  ]
  return (
    <ul className={`grid gap-5 md:grid-cols-2 md:gap-6 ${className}`.trim()}>
      {cards.map((c) => (
        <li key={c.badge} className={`overflow-hidden rounded-3xl ${c.dark ? "bg-primary text-primary-foreground" : "bg-card ring-1 ring-border"}`}>
          <div className="relative aspect-[16/10] bg-muted">
            <Image src={c.image.src} alt={c.image.alt} fill sizes="(min-width: 1280px) 590px, (min-width: 768px) 48vw, 94vw" className="object-cover" />
          </div>
          <div className="p-5 md:p-8">
            <p className="text-base font-bold text-accent">{c.badge}</p>
            <h3 className={`mt-1 text-xl font-black leading-snug md:text-2xl ${c.dark ? "text-primary-foreground" : "text-primary"}`}>
              <Jp>{c.title}</Jp>
            </h3>
            <ul className="mt-4 space-y-2.5">
              {c.items.map((item) => (
                <li key={item} className={`flex gap-2.5 text-base leading-[1.75] ${c.dark ? "text-primary-foreground/95" : "text-foreground"}`}>
                  <Check className="mt-1 h-5 w-5 shrink-0 text-accent" strokeWidth={3} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </li>
      ))}
    </ul>
  )
}

export type CompareRow = { axis: string; values: readonly string[]; /** 一番向いている列（0始まり） */ winner?: number | null }

/**
 * 看板どうしの比較表。先頭の列がこのページの看板。
 * スマホでは表を横に動かさなくて済むように、項目ごとに縦に並べ替えて見せる。
 */
export function CompareTable({ headers, rows, className = "" }: { headers: readonly string[]; rows: readonly CompareRow[]; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-3xl bg-card ring-1 ring-border ${className}`.trim()}>
      <table role="table" className="w-full border-collapse text-left max-md:block">
        <thead className="max-md:sr-only">
          <tr role="row">
            <th role="columnheader" scope="col" className="w-[18%] border-b border-border px-5 py-4 text-[15px] font-bold text-foreground">
              くらべる点
            </th>
            {headers.map((h, i) => (
              <th
                key={h}
                role="columnheader"
                scope="col"
                className={`border-b px-5 py-4 text-base font-black lg:text-lg ${i === 0 ? "border-primary bg-primary text-primary-foreground" : "border-border text-primary"}`}
              >
                <Jp>{h}</Jp>
              </th>
            ))}
          </tr>
        </thead>
        <tbody role="rowgroup" className="max-md:block">
          {rows.map((row) => (
            <tr key={row.axis} role="row" className="border-b border-border last:border-b-0 max-md:block max-md:px-5 max-md:py-5">
              <th role="rowheader" scope="row" className="px-5 py-4 align-top text-base font-black text-primary max-md:block max-md:p-0 max-md:text-lg">
                {row.axis}
              </th>
              {row.values.map((v, i) => (
                <td
                  key={i}
                  role="cell"
                  data-label={headers[i]}
                  className={`px-5 py-4 align-top text-base leading-[1.7] text-foreground max-md:mt-2 max-md:grid max-md:grid-cols-[7.5rem_minmax(0,1fr)] max-md:gap-x-3 max-md:p-0 max-md:before:text-[15px] max-md:before:font-bold max-md:before:leading-[1.8] max-md:before:content-[attr(data-label)] ${
                    i === 0 ? "bg-secondary max-md:-mx-2 max-md:rounded-lg max-md:px-2 max-md:py-1.5 max-md:before:text-primary" : ""
                  }`}
                >
                  <span className={row.winner === i ? "font-black text-primary" : ""}>
                    {v}
                    {row.winner === i && <Check className="ml-1 inline h-[18px] w-[18px] align-[-0.15em] text-accent" strokeWidth={3.5} aria-label="いちばん向いています" />}
                  </span>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export type Conclusion = { title: string; points: readonly string[]; href?: string; linkLabel?: string }

/** 比較のまとめ。「こういう方はこの看板」を並べる */
export function Conclusions({ items, className = "" }: { items: Conclusion[]; className?: string }) {
  return (
    <ul className={`grid gap-x-10 gap-y-8 ${items.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"} ${className}`.trim()}>
      {items.map((c, i) => (
        <li key={c.title} className={`border-t-4 pt-5 ${i === 0 ? "border-accent" : "border-primary/20"}`}>
          <h3 className="text-xl font-black leading-snug text-primary">
            <Jp>{c.title}</Jp>
          </h3>
          <ul className="mt-3 space-y-2">
            {c.points.map((p) => (
              <li key={p} className="flex gap-2.5 text-base leading-[1.75] text-foreground">
                <Check className="mt-1 h-5 w-5 shrink-0 text-accent" strokeWidth={3} aria-hidden="true" />
                <span>{p}</span>
              </li>
            ))}
          </ul>
          {c.href && (
            <Link href={c.href} className="mt-3 inline-flex min-h-11 items-center gap-1.5 text-base font-bold text-primary underline underline-offset-4 hover:text-accent">
              {c.linkLabel ?? "くわしく見る"}
              <ArrowRight className="h-[18px] w-[18px]" aria-hidden="true" />
            </Link>
          )}
        </li>
      ))}
    </ul>
  )
}

/** 列の少ない価格表（文字高×厚み など）。スマホでも横に動かさずに読める大きさで出す */
export function PriceMatrix({ columns, rows, className = "" }: { columns: readonly string[]; rows: readonly (readonly string[])[]; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-3xl bg-card ring-1 ring-border ${className}`.trim()}>
      <table className="w-full border-collapse text-left">
        <thead>
          <tr className="bg-primary text-primary-foreground">
            {columns.map((c) => (
              <th key={c} scope="col" className="px-3 py-3.5 text-[15px] font-bold md:px-6 md:text-base">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.join("|")} className="border-b border-border last:border-b-0">
              {r.map((v, i) =>
                i === 0 ? (
                  <th key={i} scope="row" className="px-3 py-3.5 text-[15px] font-black text-primary md:px-6 md:text-base">
                    {v}
                  </th>
                ) : (
                  <td key={i} className="px-3 py-3.5 text-[15px] text-foreground md:px-6 md:text-base">
                    {v}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/** 他の看板へ。写真・名前・価格・ひとことだけの短い案内 */
export function RelatedSigns({ slugs, className = "bg-secondary" }: { slugs: readonly string[]; className?: string }) {
  const items = slugs.map((s) => signTypes.find((t) => t.slug === s)).filter((t): t is NonNullable<typeof t> => Boolean(t))
  if (items.length === 0) return null
  return (
    <section id="related-signs" aria-labelledby="related-signs-heading" className={`scroll-mt-20 ${className}`}>
      <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-20">
        <SectionHeading
          id="related-signs-heading"
          title="まよったら、こちらもご覧ください"
          action={
            <Link href="/sign-types" className="inline-flex min-h-11 items-center gap-1.5 text-base font-bold text-primary underline underline-offset-4 hover:text-accent">
              12種類すべて見る
              <ArrowRight className="h-[18px] w-[18px]" aria-hidden="true" />
            </Link>
          }
        />
        <PhotoColumns
          className="mt-7 md:mt-9"
          swipe
          items={items.map((t) => ({
            id: t.slug,
            title: t.name,
            sub: getPriceRow(t.slug)?.from ?? t.price,
            text: t.desc,
            image: { src: t.img, alt: t.alt },
            href: t.href,
            linkLabel: `${t.name}を見る`,
          }))}
        />
      </div>
    </section>
  )
}

/** 材料・既製品だけ欲しい人を、通販サインシティへ。作ってほしい人は相談へ */
export function EcSection({
  title,
  lead,
  items,
  st,
  slug,
  className = "bg-secondary",
}: {
  title: string
  lead: string
  items: readonly LpEcItem[]
  st: ContactParams["st"]
  slug: string
  className?: string
}) {
  return (
    <section id="ec" aria-labelledby="ec-heading" className={`scroll-mt-20 ${className}`}>
      <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
        <SectionHeading id="ec-heading" title={title} lead={lead} />
        <ul className="mt-7 divide-y divide-border border-y border-border md:mt-9">
          {items.map((item) => {
            const image = item.image ?? ecPhoto(item.url)
            return (
              <li key={item.url}>
                <EcLink href={item.url} location={`lp-ec:${slug}`} className="group flex items-center gap-4 py-4 md:gap-8 md:py-5">
                  {image && (
                    <span className="relative block aspect-[4/3] w-28 shrink-0 overflow-hidden rounded-xl bg-muted sm:w-40 md:w-52 md:rounded-2xl">
                      <Image src={image.src} alt={image.alt} fill sizes="(min-width: 768px) 208px, (min-width: 640px) 160px, 112px" className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                    </span>
                  )}
                  <span className="min-w-0 flex-1 md:flex md:items-center md:justify-between md:gap-10">
                    <span className="block">
                      <span className="block text-[17px] font-black leading-snug text-primary group-hover:underline group-hover:underline-offset-4 md:text-xl">
                        <Jp>{item.name}</Jp>
                      </span>
                      <span className="mt-1 block text-[15px] leading-[1.75] text-foreground md:text-base">{item.description}</span>
                    </span>
                    {item.price && <span className="mt-1 block shrink-0 text-lg font-black text-primary md:mt-0 md:text-xl">{item.price}</span>}
                  </span>
                  <ArrowUpRight className="hidden h-6 w-6 shrink-0 text-accent sm:block" aria-hidden="true" />
                </EcLink>
              </li>
            )
          })}
        </ul>

        <div className="mt-8 rounded-3xl bg-primary p-6 text-primary-foreground md:mt-10 md:flex md:items-center md:justify-between md:gap-10 md:p-9">
          <p className="text-xl font-black leading-[1.5] md:text-2xl">
            <Jp>店名やロゴを入れて作るなら、お気軽にお問い合わせください！</Jp>
          </p>
          <div className="mt-5 flex shrink-0 flex-col gap-2.5 sm:flex-row md:mt-0">
            <CtaLink
              href={contactHref({ st })}
              location={`lp-ec:${slug}`}
              className="inline-flex min-h-[3.25rem] items-center justify-center gap-2 rounded-full bg-accent px-6 text-base font-bold text-accent-foreground shadow-md shadow-accent/30 transition-transform hover:-translate-y-0.5"
            >
              無料で見積もりを頼む
              <ArrowRight className="h-[18px] w-[18px]" strokeWidth={2.5} aria-hidden="true" />
            </CtaLink>
            <LineButton label="LINEで相談する" location={`lp-ec:${slug}`} className="min-h-[3.25rem]" />
          </div>
        </div>
      </div>
    </section>
  )
}
