import Image from "next/image"
import { ArrowRight } from "lucide-react"
import { ContactChannels } from "@/components/site/contact-channels"
import { CtaLink } from "@/components/site/cta-link"
import { LineButton } from "@/components/site/line-button"
import { JpLines, jp } from "@/components/site/jp"
import { contactHref, type ContactParams } from "@/lib/contact-href"
import { visual } from "@/lib/visual"

export { contactHref }

type CtaProps = ContactParams & {
  title: string
  subtitle: string
  location: string
}

/** ページ末尾の相談欄（フォーム／LINE／電話と、送ったあとの流れ）。1ページに1つだけ置く */
export function PageCta(props: CtaProps) {
  return <ContactChannels {...props} />
}

type BandProps = ContactParams & {
  title: string
  subtitle: string
  location: string
  formLabel?: string
  /** 計測用の場所名の頭につける言葉 */
  kind?: string
}

/** ページ中ほどに挟む紺色の帯（写真を送るだけで相談できる、と伝える） */
export function PhotoCtaBand({ title, subtitle, location, formLabel = "フォームで無料見積もり", kind = "band", st, choice }: BandProps) {
  const photo = visual("common-photo-band")
  return (
    <section aria-label="写真で相談" className="bg-primary">
      <div className="mx-auto grid max-w-content items-stretch md:grid-cols-12">
        <div className="relative hidden min-h-[17rem] md:col-span-5 md:block">
          <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 768px) 40vw, 1px" className="object-cover" />
          <div className="absolute inset-y-0 right-0 w-1/3 bg-gradient-to-r from-transparent to-primary" aria-hidden="true" />
        </div>
        <div className="px-4 py-11 md:col-span-7 md:py-14 md:pl-10 md:pr-6">
          <p className="text-[1.375rem] font-black leading-snug text-primary-foreground md:text-[1.75rem]">
            <JpLines>{title}</JpLines>
          </p>
          <p className="jp mt-3 text-base leading-[1.85] text-primary-foreground/95">{jp(subtitle)}</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <LineButton label="LINEで写真を送る" location={`${kind}:${location}`} className="min-h-[3.25rem] text-base" />
            <CtaLink
              href={contactHref({ st, choice })}
              location={`${kind}:${location}`}
              className="inline-flex min-h-[3.25rem] items-center justify-center gap-2 rounded-full bg-accent px-7 text-base font-bold text-accent-foreground shadow-md shadow-accent/30 transition-transform hover:-translate-y-0.5"
            >
              {formLabel}
              <ArrowRight className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
            </CtaLink>
          </div>
        </div>
      </div>
    </section>
  )
}
