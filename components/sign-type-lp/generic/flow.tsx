import { ClipboardCheck, MessageSquareText, PenTool, Truck } from "lucide-react"
import { SectionHeading } from "./section-heading"

const STEPS = [
  {
    icon: MessageSquareText,
    title: "ご相談",
    time: "所要3分",
    description: "LINE・フォーム・電話のいずれかで。設置場所の写真と「だいたいのサイズ感」「業種」を送るだけでOKです。",
  },
  {
    icon: ClipboardCheck,
    title: "お見積もり・ご提案",
    time: "当日〜翌営業日",
    description: "写真をもとに仕様とサイズをご提案し、概算をお出しします。現地調査が必要な場合もご案内します（基本無料）。",
  },
  {
    icon: PenTool,
    title: "デザイン確認",
    time: "2〜5営業日",
    description: "デザイン案をメールやLINEでお送りします。文言・色・レイアウトの修正はご納得いくまで対応します。",
  },
  {
    icon: Truck,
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
        <ol className="mt-10 grid gap-4 md:mt-12 md:grid-cols-4">
          {STEPS.map((step, i) => {
            const Icon = step.icon
            return (
              <li key={step.title} className="relative rounded-2xl bg-card p-5 ring-1 ring-border md:p-6">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black tracking-widest text-accent">STEP {i + 1}</span>
                  <span className="rounded-full bg-secondary px-2 py-0.5 text-[11px] font-bold text-primary">{step.time}</span>
                </div>
                <div className="mt-4 flex h-11 w-11 items-center justify-center rounded-xl bg-secondary">
                  <Icon className="h-5 w-5 text-primary" aria-hidden="true" />
                </div>
                <h3 className="mt-3 text-lg font-black text-primary">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.description}</p>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
