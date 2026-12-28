import { ACRYLIC_FAQS } from "@/data/sign-types/acrylic-sign"
import { FaqSection as SharedFaqSection } from "@/components/site/faq-list"

export function FaqSection() {
  return <SharedFaqSection items={ACRYLIC_FAQS} title="アクリル看板の、よくあるご質問" location="lp-faq:acrylic-sign" className="bg-secondary" />
}
