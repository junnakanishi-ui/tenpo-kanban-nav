import Link from "@/components/site/link"
import { ArrowRight } from "lucide-react"
import { INSTALLATION_FEES } from "@/data/installation-fees"
import { DiyOrPro, type Choice } from "@/components/sign-type-lp/blocks"
import { SectionHeading } from "@/components/site/section-heading"
import { CtaLink } from "@/components/site/cta-link"
import { Jp } from "@/components/site/jp"
import { contactHref } from "@/lib/contact-href"
import { ROUTES } from "@/lib/routes"

type Checklist = { title: string; items: readonly string[] } & ({ image: { src: string; alt: string } } | { imagePath: string; imageAlt: string })

type Props = {
  /** 看板の名前（問い合わせフォームで選んでおく種類） */
  name: string
  slug: string
  data: {
    lead: string
    diyOk: Checklist
    proRecommend: Checklist
    /** 工事がいらない看板（のぼり・スタンド）だけ */
    noWork?: { heading: string; costTitle: string; costText: string }
  }
  /** 省略時は全国共通の取り付け費の目安 */
  fees?: readonly { label: string; value: string }[]
  className?: string
}

const toChoice = (c: Checklist): Choice => ({
  title: c.title,
  items: c.items,
  image: "image" in c ? c.image : { src: c.imagePath, alt: c.imageAlt },
})

/** 「自分で付ける？ お任せする？」と、取り付け費の目安。工事がいらない看板では、旗や本体のほかにかかる費用だけを出す */
export function InstallSection({ name, slug, data, fees = INSTALLATION_FEES, className = "bg-background" }: Props) {
  const { noWork } = data
  return (
    <section id="installation" aria-labelledby="installation-heading" className={`scroll-mt-20 ${className}`}>
      <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
        <SectionHeading id="installation-heading" title={noWork?.heading ?? "自分で付ける？ お任せする？"} lead={data.lead} />
        <DiyOrPro
          className="mt-8 md:mt-10"
          diy={toChoice(data.diyOk)}
          pro={toChoice(data.proRecommend)}
          badges={noWork ? ["工事いらず", "当社にお任せ"] : undefined}
        />

        <div className="mt-10 grid gap-6 md:mt-14 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <h3 className="text-[1.375rem] font-black leading-snug text-primary md:text-2xl">
              <Jp>{noWork?.costTitle ?? "取り付けにかかる費用の目安"}</Jp>
            </h3>
            <p className="mt-3 text-base leading-[1.85] text-foreground">
              {noWork?.costText ?? "北海道から沖縄まで、各地の職人が伺います。離島や遠い場所は、交通費を先にご案内します。"}
            </p>
            <CtaLink
              href={contactHref({ st: name, choice: noWork ? "製作のみ" : "製作＋施工" })}
              location={`lp-install:${slug}`}
              className="mt-5 inline-flex min-h-[3.25rem] items-center justify-center gap-2 rounded-full bg-accent px-6 text-base font-bold text-accent-foreground shadow-md shadow-accent/30 transition-transform hover:-translate-y-0.5"
            >
              {noWork ? "見積もり・相談する" : "取り付け込みで相談する"}
              <ArrowRight className="h-[18px] w-[18px]" strokeWidth={2.5} aria-hidden="true" />
            </CtaLink>
            {!noWork && (
              <p className="mt-2">
                <Link href={ROUTES.installation} className="inline-flex min-h-11 items-center gap-1.5 text-base font-bold text-primary underline underline-offset-4 hover:text-accent">
                  全国の取り付けについて
                  <ArrowRight className="h-[18px] w-[18px]" aria-hidden="true" />
                </Link>
              </p>
            )}
          </div>
          <dl className="divide-y divide-border border-y border-border lg:col-span-8">
            {fees.map((f) => (
              <div key={f.label} className="grid gap-x-8 gap-y-0.5 py-4 sm:grid-cols-[2fr_3fr] sm:items-baseline">
                <dt className="text-base text-foreground">{f.label}</dt>
                <dd className="text-[17px] font-black text-primary sm:text-right">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
