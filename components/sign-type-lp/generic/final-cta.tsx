import Link from "next/link"
import { ArrowRight, Phone } from "lucide-react"
import type { SignTypeLP } from "@/data/sign-types/lp-types"
import { LineButton } from "@/components/site/line-button"
import { SITE_CONTACT } from "@/data/site-contact"
import { ROUTES } from "@/lib/routes"
import { Jp } from "@/components/site/jp"

export function LpFinalCta({ lp }: { lp: SignTypeLP }) {
  const { label = "CONTACT", title, subtitle } = lp.finalCta
  return (
    <section id="final-cta" aria-labelledby="final-cta-heading" className="bg-secondary">
      <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">{label}</p>
          <h2 id="final-cta-heading" className="mt-3 text-balance text-2xl font-black text-primary md:text-4xl">
            <Jp>{title}</Jp>
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">{subtitle}</p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap">
            <Link
              href={`${ROUTES.contact}?st=${encodeURIComponent(lp.name)}`}
              className="inline-flex min-w-[230px] items-center justify-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm font-bold text-accent-foreground shadow-md shadow-accent/30 transition-transform hover:-translate-y-0.5"
            >
              無料で見積もりを依頼する
              <ArrowRight className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
            </Link>
            <LineButton label="LINEで写真を送って相談" location={`lp-final:${lp.slug}`} className="min-w-[230px]" />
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
