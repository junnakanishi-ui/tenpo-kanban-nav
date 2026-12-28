import { KARUP_FAQS } from "@/data/sign-types/karup-letter"
import { FaqSection as SharedFaqSection } from "@/components/site/faq-list"

export function FaqSection() {
  return <SharedFaqSection items={KARUP_FAQS} title="カルプ文字の、よくあるご質問" location="lp-faq:karup-letter" className="bg-secondary" />
}
