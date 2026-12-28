import type { SignTypeLP } from "@/data/sign-types/lp-types"
import { FaqSection } from "@/components/site/faq-list"

export function LpFaq({ lp }: { lp: SignTypeLP }) {
  return <FaqSection items={lp.faqs} title={`${lp.name}の、よくあるご質問`} location={`lp-faq:${lp.slug}`} />
}
