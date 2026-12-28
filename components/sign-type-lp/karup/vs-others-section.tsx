import { KARUP_VS_CONCLUSION, KARUP_VS_ROWS } from "@/data/sign-types/karup-letter"
import { CompareTable, Conclusions } from "@/components/sign-type-lp/blocks"
import { SectionHeading } from "@/components/site/section-heading"

const COLUMN = { karup: 0, stainless: 1, acrylic: 2 } as const

export function VsOthersSection() {
  const { karup, others } = KARUP_VS_CONCLUSION

  return (
    <section id="vs-others" aria-labelledby="vs-others-heading" className="scroll-mt-20 bg-background">
      <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
        <SectionHeading
          id="vs-others-heading"
          title="カルプ・ステンレス・アクリル、文字看板の違い"
          lead="立体文字は、素材で価格も質感も持ちも変わります。"
        />
        <CompareTable
          className="mt-8 md:mt-10"
          headers={["カルプ文字", "ステンレス切文字", "アクリル切文字"]}
          rows={KARUP_VS_ROWS.map((r) => ({ axis: r.axis, values: [r.karup, r.stainless, r.acrylic], winner: r.winner ? COLUMN[r.winner] : null }))}
        />
        <Conclusions
          className="mt-10 md:mt-12"
          items={[
            { title: karup.title, points: karup.points },
            ...others.map((o) => ({ title: o.title, points: o.points, href: o.href, linkLabel: o.linkLabel })),
          ]}
        />
      </div>
    </section>
  )
}
