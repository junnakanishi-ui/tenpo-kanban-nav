import { ArrowRight } from "lucide-react"
import { STAINLESS_FINISHES } from "@/data/simulators/stainless-letter"
import { Jp } from "@/components/site/jp"
import { SplitSection } from "@/components/site/section-heading"
import { CtaLink } from "@/components/site/cta-link"
import { LineButton } from "@/components/site/line-button"
import { contactHref } from "@/lib/contact-href"

const SPEC_ROWS = [
  { label: "文字の高さ", value: "1.5cm以上（価格の目安は8cm以下〜50cmの6段階）" },
  { label: "いちばん細い線", value: "2mm以上（裏に付けたボルトで留めるときは3.4mm以上）" },
  { label: "文字の厚み", value: "3mmか5mm（両面テープで貼るときは3mmだけ）" },
  {
    label: "作れる大きさ",
    value: "横300×縦150cmの板に収まるまで。1文字が50cmを超えるときは、軽くて丈夫な箱型の文字をおすすめします",
  },
  { label: "書体", value: "好きな書体で作れます（価格の目安は、太さのそろったゴシック体のもの）" },
] as const

export function SpecRangeSection() {
  const maintenanceFinishes = STAINLESS_FINISHES.filter((f) =>
    ["ヘアライン", "鏡面", "塗装", "チタンゴールド"].includes(f.id)
  )

  return (
    <section id="specifications" aria-labelledby="specifications-heading" className="scroll-mt-20 bg-background">
      <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
        <SplitSection
          id="specifications-heading"
          title="作れる大きさと、お手入れの仕方"
          lead="ロゴのデータがなくても作れます。「社名だけ入れたい」「雰囲気はこんな感じ」という段階で、お気軽にご相談ください。"
          aside={<LineButton label="LINEで相談する" location="lp-spec:stainless-letter" className="min-h-[3.25rem]" />}
        >
          <dl className="divide-y divide-border border-y border-border">
            {SPEC_ROWS.map((row) => (
              <div key={row.label} className="grid gap-x-8 gap-y-1 py-5 sm:grid-cols-[11rem_minmax(0,1fr)]">
                <dt className="text-base font-bold text-accent">{row.label}</dt>
                <dd className="text-base font-bold leading-[1.8] text-primary md:text-[17px]">
                  {row.value}
                  {row.label === "作れる大きさ" && (
                    <CtaLink
                      href={contactHref({ st: "ステンレス切文字" })}
                      location="lp-spec:stainless-letter"
                      className="mt-1 flex min-h-11 items-center gap-1.5 text-base font-bold text-primary underline underline-offset-4 hover:text-accent"
                    >
                      大きな文字を相談する
                      <ArrowRight className="h-[18px] w-[18px]" aria-hidden="true" />
                    </CtaLink>
                  )}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-[15px] leading-[1.8] text-foreground">書体・文字の内容・付ける場所によって、作れるかどうかと価格が変わります。</p>

          <h3 className="mt-10 text-xl font-black text-primary md:text-[1.375rem]">
            <Jp>仕上げ別のお手入れ</Jp>
          </h3>
          <dl className="mt-4 divide-y divide-border border-y border-border">
            {maintenanceFinishes.map((finish) => (
              <div key={finish.id} className="grid gap-x-8 gap-y-1 py-4 sm:grid-cols-[11rem_minmax(0,1fr)]">
                <dt className="text-base font-bold text-primary">{finish.name}</dt>
                <dd className="text-base leading-[1.8] text-foreground">{finish.maintenance}</dd>
              </div>
            ))}
          </dl>
        </SplitSection>
      </div>
    </section>
  )
}
