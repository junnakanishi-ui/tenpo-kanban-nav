import { ACRYLIC_VS_PLATE_CONCLUSION, ACRYLIC_VS_PLATE_ROWS } from "@/data/sign-types/acrylic-sign"
import { CompareTable, Conclusions } from "@/components/sign-type-lp/blocks"
import { SectionHeading } from "@/components/site/section-heading"

const COLUMN = { acrylic: 0, plate: 1 } as const

export function VsPlateSection() {
  const { acrylic, plate } = ACRYLIC_VS_PLATE_CONCLUSION

  return (
    <section id="vs-plate" aria-labelledby="vs-plate-heading" className="scroll-mt-20 bg-secondary">
      <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
        <SectionHeading
          id="vs-plate-heading"
          title="アクリルとプレート看板、どちらが合う？"
          lead="入口を上品に見せたいか、遠くから目立たせたいか。用途で選び方が変わります。"
        />
        <CompareTable
          className="mt-8 md:mt-10"
          headers={["アクリル看板", "アルミ複合板プレート"]}
          rows={ACRYLIC_VS_PLATE_ROWS.map((r) => ({ axis: r.axis, values: [r.acrylic, r.plate], winner: r.winner === "acrylic" || r.winner === "plate" ? COLUMN[r.winner] : null }))}
        />
        <Conclusions
          className="mt-10 md:mt-12"
          items={[
            { title: acrylic.title, points: acrylic.points },
            { title: plate.title, points: plate.points, href: plate.href, linkLabel: plate.linkLabel },
          ]}
        />
      </div>
    </section>
  )
}
