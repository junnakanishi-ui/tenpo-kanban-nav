import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Phone } from "lucide-react"
import { LineButton } from "@/components/site/line-button"
import { SITE_CONTACT } from "@/data/site-contact"
import { ROUTES } from "@/lib/routes"
import { visual } from "@/lib/visual"
import { Jp } from "@/components/site/jp"

type ContactParams = { st?: string; choice?: "製作のみ" | "製作＋施工" }

export function contactHref({ st, choice }: ContactParams = {}): string {
  const p = new URLSearchParams()
  if (st) p.set("st", st)
  if (choice) p.set("choice", choice)
  const q = p.toString()
  return q ? `${ROUTES.contact}?${q}` : ROUTES.contact
}

type CtaProps = ContactParams & {
  label?: string
  title: string
  subtitle: string
  formLabel?: string
  lineLabel?: string
  location: string
}

/** ページ末尾の大きなCTA（フォーム／LINE／電話） */
export function PageCta({
  label = "CONTACT",
  title,
  subtitle,
  formLabel = "無料で見積もり・相談する",
  lineLabel = "LINEで写真を送って相談",
  location,
  st,
  choice,
}: CtaProps) {
  return (
    <section id="cta" aria-labelledby="cta-heading" className="bg-secondary">
      <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">{label}</p>
          <h2 id="cta-heading" className="mt-3 text-balance text-2xl font-black text-primary md:text-4xl">
            <Jp>{title}</Jp>
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">{subtitle}</p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap">
            <Link
              href={contactHref({ st, choice })}
              className="inline-flex min-w-[230px] items-center justify-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm font-bold text-accent-foreground shadow-md shadow-accent/30 transition-transform hover:-translate-y-0.5"
            >
              {formLabel}
              <ArrowRight className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
            </Link>
            <LineButton label={lineLabel} location={`cta:${location}`} className="min-w-[230px]" />
            <a
              href={SITE_CONTACT.telHref}
              className="inline-flex min-w-[230px] items-center justify-center gap-2 rounded-full bg-card px-7 py-3.5 text-sm font-bold text-primary ring-1 ring-border transition-colors hover:bg-background"
            >
              <Phone className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
              {SITE_CONTACT.telDisplay}
            </a>
          </div>
          <p className="mt-4 text-xs text-muted-foreground">
            見積もり無料／製作のみのご依頼OK／全国施工対応／{SITE_CONTACT.hours.tel}（LINE・フォームは24時間受付）
          </p>
        </div>
      </div>
    </section>
  )
}

type BandProps = ContactParams & {
  title: string
  subtitle: string
  location: string
  formLabel?: string
}

/** ページ中ほどに挟む紺色のCTAバンド（写真を送るだけ） */
export function PhotoCtaBand({ title, subtitle, location, formLabel = "フォームで見積もり依頼", st, choice }: BandProps) {
  const photo = visual("common-photo-band")
  return (
    <section aria-label="写真で相談" className="bg-primary">
      <div className="mx-auto max-w-content px-4 py-10 md:px-6 md:py-14">
        <div className="grid items-center gap-6 md:grid-cols-[1fr_auto]">
          <div className="flex items-center gap-5">
            <div className="relative hidden aspect-[4/3] w-32 shrink-0 overflow-hidden rounded-2xl ring-1 ring-primary-foreground/15 sm:block lg:w-36">
              <Image src={photo.src} alt={photo.alt} fill sizes="160px" className="object-cover" />
            </div>
            <div>
              <p className="text-balance text-xl font-black text-primary-foreground md:text-2xl">{title}</p>
              <p className="mt-2 text-sm leading-relaxed text-primary-foreground/90">{subtitle}</p>
            </div>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row md:flex-col lg:flex-row">
            <LineButton label="LINEで写真を送る" location={`band:${location}`} />
            <Link
              href={contactHref({ st, choice })}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-bold text-accent-foreground shadow-md shadow-accent/30 transition-transform hover:-translate-y-0.5"
            >
              {formLabel}
              <ArrowRight className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
