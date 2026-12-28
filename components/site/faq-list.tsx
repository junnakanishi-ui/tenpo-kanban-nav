import { Plus } from "lucide-react"
import { JsonLd, faqLd } from "@/components/seo/json-ld"
import { SplitSection } from "@/components/site/section-heading"
import { LineButton } from "@/components/site/line-button"
import { Jp } from "@/components/site/jp"

export type FaqItem = { id: string; question: string; answer: string }

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  return (
    <div className="divide-y divide-border border-y border-border">
      {items.map((faq) => (
        <details key={faq.id} className="group">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-5 [&::-webkit-details-marker]:hidden md:py-6">
            <span className="text-left text-[17px] font-black leading-[1.6] text-primary md:text-xl">
              <Jp>{faq.question}</Jp>
            </span>
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-card text-primary ring-1 ring-border">
              <Plus className="h-5 w-5 transition-transform group-open:rotate-45" aria-hidden="true" />
            </span>
          </summary>
          <p className="pb-6 pr-4 text-base leading-[1.9] text-foreground md:pr-14 md:text-[17px]">{faq.answer}</p>
        </details>
      ))}
    </div>
  )
}

type SectionProps = {
  items: FaqItem[]
  id?: string
  title?: string
  lead?: string
  /** 構造化データを出力するか（ページ内で別途まとめて出す場合は false） */
  jsonLd?: boolean
  /** 計測用の場所名 */
  location?: string
  className?: string
}

/** よくある質問。左に見出しと「直接聞く」ボタン、右に質問の一覧 */
export function FaqSection({
  items,
  id = "faq",
  title = "よくあるご質問",
  lead = "ここに無いことも、そのまま聞いてください。",
  jsonLd = true,
  location,
  className = "bg-background",
}: SectionProps) {
  if (items.length === 0) return null
  // どのページにも出る共通の質問（data/common-faqs.ts）は、検索エンジン向けの情報には入れない
  const ownItems = items.filter((f) => !f.id.startsWith("common-"))
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className={`scroll-mt-20 ${className}`}>
      <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
        <SplitSection
          id={`${id}-heading`}
          title={title}
          lead={lead}
          aside={<LineButton label="LINEで質問する" location={location ?? id} className="min-h-[3.25rem]" />}
        >
          <FaqAccordion items={items} />
        </SplitSection>
        {jsonLd && ownItems.length > 0 && <JsonLd data={faqLd(ownItems.map((f) => ({ q: f.question, a: f.answer })))} />}
      </div>
    </section>
  )
}
