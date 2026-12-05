import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Calculator, CheckCircle2 } from "lucide-react"
import type { SignTypeLP } from "@/data/sign-types/lp-types"
import { LineButton } from "@/components/site/line-button"
import { Breadcrumbs } from "@/components/site/breadcrumbs"
import { ROUTES } from "@/lib/routes"

const DEFAULT_BADGES = ["製作のみのご依頼も大歓迎", "全国どこでも施工対応", "お見積もり・ご相談無料"]

export function LpHero({ lp }: { lp: SignTypeLP }) {
  const badges = lp.hero.badges ?? DEFAULT_BADGES
  const primaryHref = lp.estimate ? "#estimate" : lp.priceTable ? "#price" : "#price-examples"
  const contactHref = `${ROUTES.contact}?st=${encodeURIComponent(lp.name)}`

  return (
    <section id="hero" aria-labelledby="hero-heading" className="bg-secondary">
      <div className="mx-auto max-w-content px-4 pb-12 pt-4 md:px-6 md:pb-20 md:pt-6">
        <Breadcrumbs items={[{ label: "看板の種類", href: ROUTES.signTypes }, { label: lp.name }]} className="mb-6 md:mb-10" />
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl ring-1 ring-border lg:order-last">
            <Image
              src={lp.hero.image.src}
              alt={lp.hero.image.alt}
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 50vw, 100vw"
              priority
            />
          </div>
          <div>
            <p className="text-sm font-bold tracking-widest text-accent">{lp.nameEn}</p>
            <h1
              id="hero-heading"
              className="mt-3 whitespace-pre-line text-balance text-3xl font-black leading-tight text-primary md:text-5xl"
            >
              {lp.hero.title}
            </h1>
            <p className="mt-5 text-pretty leading-relaxed text-muted-foreground">{lp.hero.subtitle}</p>

            <ul className="mt-5 flex flex-wrap gap-2">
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

            {lp.hero.facts && lp.hero.facts.length > 0 && (
              <dl className="mt-6 grid grid-cols-3 gap-2 md:gap-3">
                {lp.hero.facts.map((f) => (
                  <div key={f.label} className="rounded-xl bg-card/80 px-2 py-3 text-center ring-1 ring-border md:px-3">
                    <dt className="text-[11px] font-bold tracking-wider text-muted-foreground">{f.label}</dt>
                    <dd className="mt-1 text-sm font-black text-primary md:text-base">{f.value}</dd>
                  </div>
                ))}
              </dl>
            )}

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href={primaryHref}
                className="inline-flex items-center justify-center gap-1.5 rounded-full bg-primary px-6 py-3.5 text-sm font-bold text-primary-foreground transition-transform hover:scale-[1.02]"
              >
                <Calculator className="h-4 w-4" aria-hidden="true" />
                {lp.estimate ? "30秒で概算価格を見る" : "価格の目安を見る"}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <LineButton label="LINEで写真を送って相談" location={`lp-hero:${lp.slug}`} />
              <Link
                href={contactHref}
                className="inline-flex items-center justify-center gap-1.5 rounded-full bg-card px-6 py-3.5 text-sm font-bold text-primary ring-1 ring-border transition-colors hover:bg-background"
              >
                無料で見積もり依頼
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
