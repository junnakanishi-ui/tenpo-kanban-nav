import { ChevronDown } from "lucide-react"
import type { SignTypeLP } from "@/data/sign-types/lp-types"
import { JsonLd, faqLd } from "@/components/seo/json-ld"
import { SectionHeading } from "./section-heading"

export function LpFaq({ lp }: { lp: SignTypeLP }) {
  if (lp.faqs.length === 0) return null
  return (
    <section id="faq" aria-labelledby="faq-heading" className="bg-background">
      <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
        <SectionHeading
          id="faq-heading"
          eyebrow="FAQ"
          title="よくあるご質問"
          lead={`${lp.name}についてよく寄せられる質問にお答えします`}
        />
        <div className="mx-auto mt-10 max-w-4xl space-y-3 md:mt-12">
          {lp.faqs.map((faq) => (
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
        <JsonLd data={faqLd(lp.faqs.map((f) => ({ q: f.question, a: f.answer })))} />
      </div>
    </section>
  )
}
