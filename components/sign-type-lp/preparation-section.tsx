import { ArrowRight } from "lucide-react"
import { PhotoColumns } from "@/components/sign-type-lp/blocks"
import { SectionHeading } from "@/components/site/section-heading"
import { CtaLink } from "@/components/site/cta-link"
import { LineButton } from "@/components/site/line-button"
import { contactHref } from "@/lib/contact-href"

const IMG = "/images/sign-types/plate-sign/preparation"

const ITEMS = [
  {
    id: "photo",
    image: { src: `${IMG}/scene-01-photo-place.jpg`, alt: "スマホで店舗の壁を撮影しているところ" },
    badge: "あると助かります",
    title: "付けたい場所の写真",
    text: "スマホで撮った1〜2枚で大丈夫です。壁や入口の様子がわかると、付けられるかどうかをすぐにお答えできます。",
    note: "お店の全体が入った1枚と、近くで撮った1枚があれば十分です。",
  },
  {
    id: "size",
    image: { src: `${IMG}/scene-02-size-measure.jpg`, alt: "手で「1mくらい」と大きさを示しているところ" },
    badge: "だいたいでOK",
    title: "おおよその大きさ",
    text: "「横1mくらい、縦50cmくらい」で金額の目安をお出しできます。1cm単位の正確さはいりません。",
    note: "少し大きさが変わっても、金額は大きく変わりません。",
  },
  {
    id: "image",
    image: { src: `${IMG}/scene-03-design-memo.jpg`, alt: "手書きのメモと、参考にしたい看板の写真" },
    badge: "あれば",
    title: "イメージや、今の看板",
    text: "「こんな感じにしたい」という参考の画像や、いま付いている看板の写真があれば一緒に送ってください。",
    note: "手書きのメモをスマホで撮ったものでも大丈夫です。",
  },
]

export default function PreparationSection() {
  return (
    <section aria-labelledby="preparation-heading" className="bg-background">
      <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
        <SectionHeading
          id="preparation-heading"
          title="スマホの写真と、だいたいの大きさだけで大丈夫"
          lead="「正確に測らないと」と気にしなくて大丈夫です。写真がなくてもご相談いただけますし、必要なら無料で現地を見に伺います。"
        />
        <PhotoColumns className="mt-8 md:mt-10" items={ITEMS} />
        <div className="mt-9 flex flex-col gap-3 sm:flex-row md:mt-12">
          <CtaLink
            href={contactHref({ st: "プレート看板" })}
            location="lp-prepare:plate-sign"
            className="inline-flex min-h-[3.25rem] items-center justify-center gap-2 rounded-full bg-accent px-7 text-base font-bold text-accent-foreground shadow-md shadow-accent/30 transition-transform hover:-translate-y-0.5"
          >
            写真を送って見積もりを頼む
            <ArrowRight className="h-[18px] w-[18px]" strokeWidth={2.5} aria-hidden="true" />
          </CtaLink>
          <LineButton label="LINEで写真を送る" location="lp-prepare:plate-sign" className="min-h-[3.25rem]" />
        </div>
      </div>
    </section>
  )
}
