import type { SignTypeLP } from "@/data/sign-types/lp-types"
import { FaqSection } from "@/components/site/faq-list"
import { withCommonFaqs } from "@/data/common-faqs"

export function LpFaq({ lp }: { lp: SignTypeLP }) {
  // 置くだけの看板には、採寸や取り付けの質問は足さない
  const common = lp.construction.noWork ? ["design", "payment"] : ["design", "measure", "payment", "warranty"]
  return <FaqSection items={withCommonFaqs(lp.faqs, common)} title={`${lp.name}の、よくあるご質問`} location={`lp-faq:${lp.slug}`} />
}
