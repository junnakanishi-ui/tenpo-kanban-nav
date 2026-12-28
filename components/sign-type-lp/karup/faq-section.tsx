import { KARUP_FAQS } from "@/data/sign-types/karup-letter"
import { FaqSection as SharedFaqSection } from "@/components/site/faq-list"
import { withCommonFaqs } from "@/data/common-faqs"

export function FaqSection() {
  return <SharedFaqSection items={withCommonFaqs(KARUP_FAQS, ["design", "measure", "payment", "warranty"])} title="カルプ文字の、よくあるご質問" location="lp-faq:karup-letter" className="bg-secondary" />
}
