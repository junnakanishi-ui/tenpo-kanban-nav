import Link from "next/link"
import { ArrowRight, Camera } from "lucide-react"
import type { SignTypeLP } from "@/data/sign-types/lp-types"
import { LineButton } from "@/components/site/line-button"
import { ROUTES } from "@/lib/routes"

export function LpMidCta({ lp }: { lp: SignTypeLP }) {
  return (
    <section aria-label="写真で相談" className="bg-primary">
      <div className="mx-auto max-w-content px-4 py-10 md:px-6 md:py-14">
        <div className="grid items-center gap-6 md:grid-cols-[1fr_auto]">
          <div className="flex items-start gap-4">
            <div className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-accent/15 sm:flex">
              <Camera className="h-6 w-6 text-accent" aria-hidden="true" />
            </div>
            <div>
              <p className="text-balance text-xl font-black text-primary-foreground md:text-2xl">
                設置場所の写真を送るだけで、{lp.name}の概算をお出しします
              </p>
              <p className="mt-2 text-sm leading-relaxed text-primary-foreground/70">
                サイズがわからなくても大丈夫。正面から撮った写真があれば、ほとんどのケースで現地調査なしに概算をご案内できます。
              </p>
            </div>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row md:flex-col lg:flex-row">
            <LineButton label="LINEで写真を送る" location={`lp-mid:${lp.slug}`} />
            <Link
              href={`${ROUTES.contact}?st=${encodeURIComponent(lp.name)}`}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-bold text-accent-foreground shadow-md shadow-accent/30 transition-transform hover:-translate-y-0.5"
            >
              フォームで見積もり依頼
              <ArrowRight className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
