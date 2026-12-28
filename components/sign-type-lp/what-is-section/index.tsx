import { ArrowRight, Calculator } from "lucide-react"
import { PLATE_SIGN_WHAT_IS_FEATURES } from "@/data/sign-types/plate-sign"
import { PhotoColumns } from "@/components/sign-type-lp/blocks"
import { SectionHeading } from "@/components/site/section-heading"

export function WhatIsSection() {
  return (
    <section id="what-is" aria-labelledby="what-is-heading" className="scroll-mt-20 bg-background">
      <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
        <SectionHeading
          id="what-is-heading"
          title="アルミ複合板プレート看板とは？"
          lead="薄いアルミの板で樹脂をはさんだ「アルミ複合板」に、印刷したシートや色つきのシートを貼って仕上げる、いちばん定番の平らな看板です。店舗・会社・案内の看板まで、幅広く使われています。"
        />
        <PhotoColumns
          className="mt-8 md:mt-10"
          items={PLATE_SIGN_WHAT_IS_FEATURES.map((f) => ({ id: f.id, title: f.title, text: f.description, image: { src: f.imagePath, alt: f.imageAlt } }))}
        />
        <a
          href="#simulator"
          className="mt-9 inline-flex min-h-[3.25rem] items-center gap-2 rounded-full bg-primary px-7 text-base font-bold text-primary-foreground transition-transform hover:-translate-y-0.5"
        >
          <Calculator className="h-5 w-5" aria-hidden="true" />
          自分のサイズの金額を見る
          <ArrowRight className="h-[18px] w-[18px]" aria-hidden="true" />
        </a>
      </div>
    </section>
  )
}
