import Image from "next/image"
import Link from "next/link"
import { ArrowRight, CheckCircle2 } from "lucide-react"
import { Breadcrumbs } from "@/components/site/breadcrumbs"
import { LineButton } from "@/components/site/line-button"
import { ROUTES } from "@/lib/routes"

export const DEFAULT_HERO_BADGES = ["製作のみのご依頼も大歓迎", "全国どこでも施工対応", "お見積もり・ご相談無料"]

type Cta = { label: string; href: string }

type Props = {
  eyebrow: string
  /** 改行は \n で指定 */
  title: string
  lead: string
  breadcrumbs: { label: string; href?: string }[]
  image?: { src: string; alt: string; priority?: boolean }
  badges?: string[]
  facts?: { label: string; value: string }[]
  primary?: Cta
  /** LINEボタンのラベル。空文字で非表示 */
  lineLabel?: string
  tertiary?: Cta
  /** 計測用の場所名 */
  location: string
}

export function PageHero({
  eyebrow,
  title,
  lead,
  breadcrumbs,
  image,
  badges = DEFAULT_HERO_BADGES,
  facts,
  primary = { label: "無料で見積もり・相談する", href: ROUTES.contact },
  lineLabel = "LINEで写真を送って相談",
  tertiary,
  location,
}: Props) {
  const titleLines = title.split("\n")
  return (
    <section className="bg-secondary" aria-labelledby="page-hero-heading">
      <div className="mx-auto max-w-content px-4 pb-14 pt-6 md:px-6 md:pb-20 md:pt-8">
        <Breadcrumbs items={breadcrumbs} />
        <div className={`mt-6 grid items-center gap-8 md:mt-8 ${image ? "lg:grid-cols-12 lg:gap-12" : ""}`}>
          {image && (
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-muted shadow-xl shadow-primary/10 lg:col-span-6 lg:order-last">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                priority={image.priority ?? true}
                sizes="(min-width: 1024px) 600px, 100vw"
                className="object-cover"
              />
            </div>
          )}
          <div className={image ? "lg:col-span-6" : "mx-auto max-w-3xl text-center"}>
            <p className="text-sm font-bold tracking-widest text-accent">{eyebrow}</p>
            <h1
              id="page-hero-heading"
              className="mt-3 text-balance text-3xl font-black leading-tight text-primary md:text-5xl md:leading-tight"
            >
              {titleLines.map((line, i) => (
                <span key={i} className="block">
                  {line}
                </span>
              ))}
            </h1>
            <p className="mt-5 text-pretty leading-relaxed text-muted-foreground md:text-lg">{lead}</p>

            {badges.length > 0 && (
              <ul className={`mt-5 flex flex-wrap gap-2 ${image ? "" : "justify-center"}`}>
                {badges.map((b) => (
                  <li
                    key={b}
                    className="inline-flex items-center gap-1.5 rounded-full bg-card px-3 py-1.5 text-xs font-bold text-primary ring-1 ring-border"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                    {b}
                  </li>
                ))}
              </ul>
            )}

            {facts && facts.length > 0 && (
              <dl className={`mt-6 grid gap-3 ${facts.length >= 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
                {facts.map((f) => (
                  <div key={f.label} className="rounded-2xl bg-card p-4 text-center ring-1 ring-border">
                    <dt className="text-[11px] font-bold text-muted-foreground">{f.label}</dt>
                    <dd className="mt-1 text-base font-black text-primary md:text-lg">{f.value}</dd>
                  </div>
                ))}
              </dl>
            )}

            <div className={`mt-7 flex flex-wrap gap-3 ${image ? "" : "justify-center"}`}>
              <Link
                href={primary.href}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm font-bold text-accent-foreground shadow-md shadow-accent/30 transition-transform hover:-translate-y-0.5"
              >
                {primary.label}
                <ArrowRight className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
              </Link>
              {lineLabel && <LineButton label={lineLabel} location={`hero:${location}`} />}
              {tertiary && (
                <Link
                  href={tertiary.href}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-card px-6 py-3.5 text-sm font-bold text-primary ring-1 ring-border transition-colors hover:bg-background"
                >
                  {tertiary.label}
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
