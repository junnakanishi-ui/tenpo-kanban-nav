import Image from "next/image"
import Link from "@/components/site/link"
import { ArrowRight, Check } from "lucide-react"
import { Jp, jp } from "@/components/site/jp"
import { MOSAIC, mosaicItem } from "@/lib/card-grid"

/** 区画の外側（背景色と余白） */
export function Band({ id, labelledBy, tone = "plain", children }: { id?: string; labelledBy: string; tone?: "plain" | "tint" | "white"; children: React.ReactNode }) {
  const bg = tone === "tint" ? "bg-secondary" : tone === "white" ? "bg-card" : "bg-background"
  return (
    <section id={id} aria-labelledby={labelledBy} className={`scroll-mt-20 ${bg}`}>
      <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">{children}</div>
    </section>
  )
}

/** 費用の一覧。項目と金額を1行ずつ */
export function FeeLines({ rows, className = "" }: { rows: readonly { label: string; value: string }[]; className?: string }) {
  return (
    <dl className={`divide-y divide-border border-y border-border ${className}`.trim()}>
      {rows.map((f) => (
        <div key={f.label} className="grid gap-x-8 gap-y-0.5 py-4 sm:grid-cols-[3fr_2fr] sm:items-baseline">
          <dt className="jp text-base text-foreground">{jp(f.label)}</dt>
          <dd className="jp text-[17px] font-black text-primary sm:text-right md:text-lg">{jp(f.value)}</dd>
        </div>
      ))}
    </dl>
  )
}

type TypeFee = { name: string; fee: string; note: string; href?: string }

/** 看板の種類ごとの費用。名前と補足を左、金額を右に大きく */
export function TypeFeeLines({ rows, className = "" }: { rows: readonly TypeFee[]; className?: string }) {
  return (
    <ul className={`divide-y divide-border border-y border-border ${className}`.trim()}>
      {rows.map((r) => {
        const body = (
          <>
            <span className="block min-w-0">
              <span className={`block text-[17px] font-black leading-[1.5] text-primary md:text-lg ${r.href ? "group-hover:underline group-hover:underline-offset-4" : ""}`}>
                <Jp>{r.name}</Jp>
              </span>
              <span className="mt-0.5 block text-[15px] leading-[1.7] text-foreground md:text-base">{r.note}</span>
            </span>
            <span className="jp block text-xl font-black leading-snug text-primary md:text-right md:text-[1.375rem]">{jp(r.fee)}</span>
            {r.href && <ArrowRight className="hidden h-6 w-6 text-accent md:block" aria-hidden="true" />}
          </>
        )
        const cls = `grid gap-x-8 gap-y-1 py-4 md:items-center md:py-5 ${r.href ? "md:grid-cols-[minmax(0,1fr)_auto_1.5rem]" : "md:grid-cols-[minmax(0,1fr)_auto]"}`
        return (
          <li key={r.name}>
            {r.href ? (
              <Link href={r.href} className={`group ${cls}`}>
                {body}
              </Link>
            ) : (
              <div className={cls}>{body}</div>
            )}
          </li>
        )
      })}
    </ul>
  )
}

type Shot = { src: string; alt: string; tag?: string }

/** 写真だけで見せる一覧。枚数に合わせて大小を混ぜ、最後の行が余らないようにする */
export function PhotoMosaic({ items, className = "" }: { items: readonly Shot[]; className?: string }) {
  return (
    <ul className={`${MOSAIC} ${className}`.trim()}>
      {items.map((g, i) => (
        <li key={g.src} className={`group relative aspect-[4/3] overflow-hidden rounded-xl bg-muted md:rounded-2xl ${mosaicItem(i, items.length)}`}>
          <Image src={g.src} alt={g.alt} fill sizes="(min-width: 1280px) 590px, (min-width: 768px) 48vw, 48vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
          {g.tag && (
            <span className="absolute left-2 top-2 rounded-full bg-primary px-3 py-0.5 text-[15px] font-bold text-primary-foreground md:left-3 md:top-3 md:px-3.5 md:py-1">{g.tag}</span>
          )}
        </li>
      ))}
    </ul>
  )
}

/** チェック付きの箇条書き（大きめの文字） */
export function CheckLines({ items, dark, className = "" }: { items: readonly string[]; dark?: boolean; className?: string }) {
  return (
    <ul className={`space-y-3 ${className}`.trim()}>
      {items.map((it) => (
        <li key={it} className={`flex items-start gap-3 text-base leading-[1.75] ${dark ? "text-primary-foreground" : "text-foreground"}`}>
          <Check className="mt-1 h-5 w-5 shrink-0 text-accent" strokeWidth={3} aria-hidden="true" />
          {it}
        </li>
      ))}
    </ul>
  )
}

/** 上に線を引いただけの、文章の段組み（2列） */
export function RuledColumns({ groups, className = "" }: { groups: readonly { title: string; items?: readonly string[]; text?: string }[]; className?: string }) {
  return (
    <div className={`grid gap-x-10 gap-y-9 md:grid-cols-2 lg:gap-x-14 ${className}`.trim()}>
      {groups.map((g) => (
        <div key={g.title} className="border-t-4 border-accent pt-4">
          <h3 className="text-xl font-black leading-snug text-primary">
            <Jp>{g.title}</Jp>
          </h3>
          {g.text && <p className="mt-2 text-base leading-[1.85] text-foreground">{g.text}</p>}
          {g.items && <CheckLines items={g.items} className="mt-3" />}
        </div>
      ))}
    </div>
  )
}

/** 文字のリンク（下線＋矢印）。押しやすい高さを確保する */
export function MoreLink({ href, children, className = "" }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <Link href={href} className={`inline-flex min-h-11 items-center gap-1.5 text-base font-bold text-primary underline underline-offset-4 hover:text-accent ${className}`.trim()}>
      {children}
      <ArrowRight className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
    </Link>
  )
}

/** 文章の中のリンク */
export function InlineLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="mx-1 font-bold text-primary underline decoration-accent decoration-2 underline-offset-4 hover:text-accent">
      {children}
    </Link>
  )
}
