import { ArrowRight } from "lucide-react"
import { STAINLESS_FINISHES } from "@/data/simulators/stainless-letter"
import { Jp } from "@/components/site/jp"
import { SplitSection } from "@/components/site/section-heading"
import { CtaLink } from "@/components/site/cta-link"
import { LineButton } from "@/components/site/line-button"
import { contactHref } from "@/lib/contact-href"

const SPEC_ROWS = [
  { label: "文字高の目安", value: "H15mm以上（価格表はH80以下〜H500の6段階）" },
  { label: "最小線幅", value: "最も細い箇所で2mm以上（ボルト出しの場合は3.4mm以上）" },
  { label: "板厚", value: "3mm / 5mm（両面テープ式は3mmのみ）" },
  {
    label: "最大サイズの目安",
    value: "板厚0.8〜5mmで1500×3000mmまで製作可。500角を超える大型文字は箱文字を推奨",
  },
  { label: "書体", value: "角ゴシックが基準。書体・文字内容により製作可否・価格が変わります" },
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
                  {row.label === "最大サイズの目安" && (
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
