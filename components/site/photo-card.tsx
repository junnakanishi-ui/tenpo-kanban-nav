import Image from "next/image"
import Link from "next/link"
import type { ReactNode } from "react"
import { ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { jp } from "@/components/site/jp"

type Img = { src: string; alt: string }

const ASPECT = {
  "4/3": "aspect-[4/3]",
  "3/2": "aspect-[3/2]",
  "16/9": "aspect-video",
  "1/1": "aspect-square",
  "3/4": "aspect-[3/4]",
} as const

type PhotoCardProps = {
  image: Img
  title: ReactNode
  children?: ReactNode
  /** 画像の左上に載せる小さなラベル（例: "CASE 01" "STEP 2" "高所作業車"） */
  badge?: string
  href?: string
  linkLabel?: string
  aspect?: keyof typeof ASPECT
  sizes?: string
  className?: string
  /** 画像の下に重ねる一言（例: 価格） */
  caption?: ReactNode
  headingLevel?: "h3" | "h4"
}

/**
 * アイコンの代わりに、内容に合った写真を大きく見せるカード。
 * href を渡すとカード全体がリンクになる（本文にリンクを入れないこと）。
 */
export function PhotoCard({
  image,
  title,
  children,
  badge,
  href,
  linkLabel = "詳しく見る",
  aspect = "4/3",
  sizes = "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw",
  className,
  caption,
  headingLevel = "h3",
}: PhotoCardProps) {
  const Heading = headingLevel
  const body = (
    <>
      <div className={cn("relative overflow-hidden bg-muted", ASPECT[aspect])}>
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={sizes}
          className="object-cover transition duration-500 group-hover:scale-[1.04]"
        />
        {badge ? (
          <span className="absolute left-3 top-3 rounded-full bg-primary/90 px-3 py-1 text-[12px] font-bold tracking-wider text-primary-foreground backdrop-blur">
            {badge}
          </span>
        ) : null}
        {caption ? (
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-4 pb-3 pt-10 text-sm font-bold text-white">
            {caption}
          </div>
        ) : null}
      </div>
      <div className="flex flex-1 flex-col p-5 md:p-6">
        <Heading className="jp text-[17px] font-black leading-snug text-primary md:text-xl">{jp(title)}</Heading>
        {children ? <div className="mt-2.5 text-sm leading-relaxed text-foreground">{children}</div> : null}
        {href ? (
          <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-bold text-primary">
            {linkLabel}
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" aria-hidden="true" />
          </span>
        ) : null}
      </div>
    </>
  )
  const cls = cn(
    "group flex flex-col overflow-hidden rounded-2xl bg-card ring-1 ring-border transition",
    href && "hover:-translate-y-0.5 hover:shadow-lg hover:ring-primary/30",
    className,
  )
  return href ? (
    <Link href={href} className={cls}>
      {body}
    </Link>
  ) : (
    <article className={cls}>{body}</article>
  )
}

type PhotoRowProps = {
  image: Img
  title: ReactNode
  children?: ReactNode
  href?: string
  className?: string
  badge?: string
}

/** 横並びの小さな写真＋テキスト。リストやサイドの補足に使う。 */
export function PhotoRow({ image, title, children, href, className, badge }: PhotoRowProps) {
  const body = (
    <>
      <div className="relative aspect-[4/3] w-28 shrink-0 overflow-hidden rounded-xl bg-muted sm:w-36">
        <Image src={image.src} alt={image.alt} fill sizes="144px" className="object-cover transition duration-500 group-hover:scale-[1.05]" />
      </div>
      <div className="min-w-0 flex-1">
        {badge ? <p className="text-[12px] font-bold tracking-wider text-accent">{badge}</p> : null}
        <p className="jp font-black leading-snug text-primary">{jp(title)}</p>
        {children ? <div className="mt-1 text-sm leading-relaxed text-foreground">{children}</div> : null}
      </div>
      {href ? <ArrowRight className="h-4 w-4 shrink-0 self-center text-primary" aria-hidden="true" /> : null}
    </>
  )
  const cls = cn("group flex items-start gap-4 rounded-2xl bg-card p-3 ring-1 ring-border sm:p-4", href && "transition hover:ring-primary/30 hover:shadow-md", className)
  return href ? (
    <Link href={href} className={cls}>
      {body}
    </Link>
  ) : (
    <div className={cls}>{body}</div>
  )
}

type BeforeAfterProps = {
  before: Img
  after: Img
  beforeLabel?: string
  afterLabel?: string
  className?: string
}

/** ビフォー・アフターを2枚並べて見せる */
export function BeforeAfter({ before, after, beforeLabel = "BEFORE", afterLabel = "AFTER", className }: BeforeAfterProps) {
  return (
    <div className={cn("grid grid-cols-2 gap-2 sm:gap-3", className)}>
      {[
        { img: before, label: beforeLabel, tone: "bg-black/70" },
        { img: after, label: afterLabel, tone: "bg-accent text-accent-foreground" },
      ].map((x) => (
        <figure key={x.label} className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-muted ring-1 ring-border">
          <Image src={x.img.src} alt={x.img.alt} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
          <figcaption className={cn("absolute left-3 top-3 rounded-full px-3 py-1 text-[12px] font-black tracking-wider text-white", x.tone)}>
            {x.label}
          </figcaption>
        </figure>
      ))}
    </div>
  )
}
