import { ArrowRight } from "lucide-react"
import { AnatomySection } from "@/components/explain/anatomy"
import { DayNight } from "@/components/explain/day-night"
import { SectionHeading, SplitSection } from "@/components/site/section-heading"
import { CtaLink } from "@/components/site/cta-link"
import { LineButton } from "@/components/site/line-button"
import { Jp } from "@/components/site/jp"
import { contactHref } from "@/lib/contact-href"
import { PRICE_ROWS } from "@/data/price-guide"
import { QUICK, getAnatomy, getDressSign } from "@/data/sign-explain"

/** 壁に付けない看板は「付けると」では伝わらないので、言い方を変える */
const PLACE: Record<string, string> = {
  "stand-sign": "お店の前に置くと、",
  "original-nobori": "お店の前に立てると、",
  "freestanding-sign": "お店の敷地に立てると、",
}

/** 同じ店に付けた、昼と夜の見え方 */
function LookSection({ slug }: { slug: string }) {
  const d = getDressSign(slug)
  if (!d) return null
  return (
    <section id="look" aria-labelledby="look-heading" className="scroll-mt-24 bg-background">
      <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-20">
        <SectionHeading id="look-heading" title={`${d.name}は、${PLACE[slug] ?? "お店に付けると"}こう見えます`} />
        <div className="mt-7 md:mt-9">
          <DayNight slug={slug} />
        </div>
        <p className="mt-6 text-base leading-[1.85] text-foreground">
          <span className="font-black text-primary">向いているのは、</span>
          {d.goodFor}。
        </p>
      </div>
    </section>
  )
}

/** 費用・納期・賃貸・許可・1枚からOKか、をひと目で */
function QuickAnswers({ slug }: { slug: string }) {
  const d = getDressSign(slug)
  const rows = QUICK[slug]
  const price = PRICE_ROWS.find((r) => r.slug === slug)
  if (!d || !rows) return null
  const items = [
    ...(price
      ? [
          { q: "いくらから？", short: price.production, detail: price.withInstall.startsWith("—") ? "工事がいらないので、取り付け費はかかりません。" : `取り付けまで頼む場合は、${price.withInstall}が目安です。` },
          { q: "いつ届く？", short: price.leadTime, detail: "デザインが決まってからの日数です。オープン日が決まっている方は、先にお知らせください。" },
        ]
      : []),
    ...rows,
  ]
  return (
    <section id="quick" aria-labelledby="quick-heading" className="scroll-mt-24 bg-secondary">
      <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-20">
        <SplitSection
          id="quick-heading"
          title={`${d.name}の、気になること早わかり`}
          lead="ここに無いことも、そのまま聞いてください。写真を1枚送っていただければ、お店に合わせてお答えします。"
          aside={
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <CtaLink
                href={contactHref({ st: d.name })}
                location={`quick:${slug}`}
                className="inline-flex min-h-[3.25rem] items-center justify-center gap-2 rounded-full bg-accent px-6 text-base font-bold text-accent-foreground shadow-md shadow-accent/30 transition-transform hover:-translate-y-0.5"
              >
                無料で見積もり・相談する
                <ArrowRight className="h-[18px] w-[18px]" strokeWidth={2.5} aria-hidden="true" />
              </CtaLink>
              <LineButton label="LINEで写真を送る" location={`quick:${slug}`} className="min-h-[3.25rem] text-base" />
            </div>
          }
        >
          <dl className="divide-y divide-primary/15 border-y border-primary/15">
            {items.map((i) => (
              <div key={i.q} className="grid gap-x-8 gap-y-1 py-5 sm:grid-cols-[13rem_minmax(0,1fr)] md:py-6">
                <dt className="text-base font-bold text-accent">
                  <Jp>{i.q}</Jp>
                </dt>
                <dd>
                  <p className="text-lg font-black leading-snug text-primary md:text-xl">
                    <Jp>{i.short}</Jp>
                  </p>
                  <p className="mt-1.5 text-base leading-[1.8] text-foreground">{i.detail}</p>
                </dd>
              </div>
            ))}
          </dl>
        </SplitSection>
      </div>
    </section>
  )
}

/** 看板ページの最初に置く「そもそもどんな看板か」。見え方 → つくり → 気になること の順 */
export function SignBasics({ slug }: { slug: string }) {
  const anatomy = getAnatomy(slug)
  return (
    <>
      <LookSection slug={slug} />
      {anatomy && <AnatomySection data={anatomy} />}
      <QuickAnswers slug={slug} />
    </>
  )
}
