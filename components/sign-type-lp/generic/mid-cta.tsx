import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import type { SignTypeLP } from "@/data/sign-types/lp-types"
import { LineButton } from "@/components/site/line-button"
import { ROUTES } from "@/lib/routes"
import { visual } from "@/lib/visual"

export function LpMidCta({ lp }: { lp: SignTypeLP }) {
  const photo = visual("lp-midcta-photo")
  return (
    <section aria-label="写真で相談" className="bg-primary">
      <div className="mx-auto max-w-content px-4 py-10 md:px-6 md:py-14">
        <div className="grid items-center gap-6 md:grid-cols-[1fr_auto]">
          <div className="flex items-center gap-5">
            <div className="relative hidden aspect-[4/3] w-36 shrink-0 overflow-hidden rounded-xl ring-1 ring-white/20 sm:block lg:w-44">
              <Image src={photo.src} alt={photo.alt} fill sizes="176px" className="object-cover" />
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
