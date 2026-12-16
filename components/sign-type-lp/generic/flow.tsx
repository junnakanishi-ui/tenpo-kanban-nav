import { PhotoCard } from "@/components/site/photo-card"
import { visual } from "@/lib/visual"
import { SectionHeading } from "./section-heading"

const STEPS = [
  {
    slot: "lp-flow-consult",
    title: "ご相談",
    time: "所要3分",
    description: "LINE・フォーム・電話のいずれかで。設置場所の写真と「だいたいのサイズ感」「業種」を送るだけでOKです。",
  },
  {
    slot: "lp-flow-estimate",
    title: "お見積もり・ご提案",
    time: "当日〜翌営業日",
    description: "写真をもとに仕様とサイズをご提案し、概算をお出しします。現地調査が必要な場合もご案内します（基本無料）。",
  },
  {
    slot: "lp-flow-design",
    title: "デザイン確認",
    time: "2〜5営業日",
    description: "デザイン案をメールやLINEでお送りします。文言・色・レイアウトの修正はご納得いくまで対応します。",
  },
  {
    slot: "lp-flow-make-install",
    title: "製作・お届け／施工",
    time: "仕様により1〜4週間",
    description: "製作のみは全国へ発送。施工込みの場合は各地の職人が取付まで対応し、完了写真をお送りします。",
  },
] as const

export function LpFlow() {
  return (
    <section id="flow" aria-labelledby="flow-heading" className="bg-muted/50">
      <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
        <SectionHeading
          id="flow-heading"
          eyebrow="FLOW"
          title="ご依頼の流れ"
          lead="来店や打ち合わせは不要。写真とメッセージのやり取りだけで、デザインから施工まで完結します。"
        />
        <ol className="mt-10 grid gap-4 sm:grid-cols-2 md:mt-12 lg:grid-cols-4">
          {STEPS.map((step, i) => (
            <li key={step.title} className="flex">
              <PhotoCard
                image={visual(step.slot)}
                title={step.title}
                badge={`STEP ${i + 1}`}
                caption={step.time}
                className="w-full"
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
              >
                {step.description}
              </PhotoCard>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
