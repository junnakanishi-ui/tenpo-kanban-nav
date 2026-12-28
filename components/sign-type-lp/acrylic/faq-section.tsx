import { ACRYLIC_FAQS } from "@/data/sign-types/acrylic-sign"
import { FaqSection as SharedFaqSection } from "@/components/site/faq-list"
import { withCommonFaqs } from "@/data/common-faqs"

export function FaqSection() {
  return <SharedFaqSection items={withCommonFaqs(ACRYLIC_FAQS, ["design", "measure", "payment", "warranty"])} title="アクリル看板の、よくあるご質問" location="lp-faq:acrylic-sign" className="bg-secondary" />
}
