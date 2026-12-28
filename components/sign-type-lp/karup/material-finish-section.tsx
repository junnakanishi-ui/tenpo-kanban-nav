import { KARUP_COLORS } from "@/data/simulators/karup-letter"
import { KARUP_COLOR_IMAGES, KARUP_FINISH_SHOWCASE } from "@/data/sign-types/karup-letter"
import { PhotoColumns } from "@/components/sign-type-lp/blocks"
import { Jp } from "@/components/site/jp"
import { SectionHeading } from "@/components/site/section-heading"

export function MaterialFinishSection() {
  return (
    <section id="material-finish" aria-labelledby="material-finish-heading" className="scroll-mt-20 bg-secondary">
      <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
        <SectionHeading
          id="material-finish-heading"
          title="色は白と黒の2つから。好きな色にも仕上げられます"
          lead="もとになる板は白か黒。そのまま使うことも、色のシートを貼ることも、好きな色に塗ることもできます。"
        />
        <PhotoColumns
          cols={2}
          className="mt-8 md:mt-10"
          items={KARUP_COLORS.map((c) => ({
            id: c.id,
            title: c.name,
            text: c.description,
            tags: c.recommendedFor,
            image: { src: KARUP_COLOR_IMAGES[c.id].imagePath, alt: KARUP_COLOR_IMAGES[c.id].imageAlt },
          }))}
        />

        <h3 className="mt-14 text-[1.375rem] font-black leading-snug text-primary md:mt-20 md:text-[1.75rem]">
          <Jp>仕上げは3種類から選べます</Jp>
        </h3>
        <PhotoColumns
          className="mt-6 md:mt-8"
          items={KARUP_FINISH_SHOWCASE.map((f) => ({ id: f.id, title: f.name, text: f.description, image: { src: f.imagePath, alt: f.imageAlt } }))}
        />
      </div>
    </section>
  )
}
