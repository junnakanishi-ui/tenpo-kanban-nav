import { STAINLESS_FINISHES, STAINLESS_FINISH_ORDER, type StainlessFinish } from "@/data/simulators/stainless-letter"
import { PhotoRows } from "@/components/sign-type-lp/blocks"
import { SectionHeading } from "@/components/site/section-heading"

const FINISH_IMAGE_SLUG: Record<StainlessFinish, string> = {
  ヘアライン: "hairline",
  鏡面: "mirror",
  塗装: "paint",
  チタンゴールド: "titanium-gold",
}

export function FinishSection() {
  const finishById = Object.fromEntries(STAINLESS_FINISHES.map((f) => [f.id, f])) as Record<StainlessFinish, (typeof STAINLESS_FINISHES)[number]>

  return (
    <section id="finish" aria-labelledby="finish-heading" className="scroll-mt-20 bg-secondary">
      <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
        <SectionHeading id="finish-heading" title="仕上げは4種類。印象がこんなに変わります" lead="同じ文字でも、表面の仕上げで雰囲気もお手入れの仕方も変わります。" />
        <PhotoRows
          className="mt-9 md:mt-12"
          items={STAINLESS_FINISH_ORDER.map((id) => {
            const f = finishById[id]
            return {
              id,
              title: f.name,
              sub: f.scene,
              badge: f.badge,
              text: f.desc,
              note: `お手入れ：${f.maintenance}`,
              image: { src: `/images/sign-types/stainless-letter/finish-${FINISH_IMAGE_SLUG[id]}.jpg`, alt: `${f.name}仕上げのステンレス切文字` },
            }
          })}
        />
      </div>
    </section>
  )
}
