import { ChevronDown } from "lucide-react"
import { JsonLd, faqLd } from "@/components/seo/json-ld"
import { SectionHeading } from "@/components/sign-type-lp/generic/section-heading"

export type FaqItem = { id: string; question: string; answer: string }

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  return (
    <div className="space-y-3">
      {items.map((faq) => (
        <details key={faq.id} className="group rounded-2xl bg-card p-5 ring-1 ring-border md:p-6">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 [&::-webkit-details-marker]:hidden">
            <span className="text-left font-bold text-primary">{faq.question}</span>
            <ChevronDown
              className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-open:rotate-180"
              aria-hidden="true"
            />
          </summary>
          <p className="pt-4 leading-relaxed text-muted-foreground">{faq.answer}</p>
        </details>
      ))}
    </div>
  )
}

type SectionProps = {
  items: FaqItem[]
  id?: string
  eyebrow?: string
  title?: string
  lead?: string
  /** 構造化データを出力するか（ページ内で別途まとめて出す場合は false） */
  jsonLd?: boolean
}

export function FaqSection({
  items,
  id = "faq",
  eyebrow = "FAQ",
  title = "よくあるご質問",
  lead,
  jsonLd = true,
}: SectionProps) {
  if (items.length === 0) return null
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="bg-background">
      <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
        <SectionHeading id={`${id}-heading`} eyebrow={eyebrow} title={title} lead={lead} />
        <div className="mx-auto mt-10 max-w-4xl md:mt-12">
          <FaqAccordion items={items} />
        </div>
        {jsonLd && <JsonLd data={faqLd(items.map((f) => ({ q: f.question, a: f.answer })))} />}
      </div>
    </section>
  )
}
