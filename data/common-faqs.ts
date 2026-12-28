import type { FaqItem } from "@/components/site/faq-list"
import { FIRST_QUESTIONS } from "@/data/first-questions"

type CommonId = (typeof FIRST_QUESTIONS)[number]["id"]

/** すでに同じことを聞いている質問があるか（あれば足さない） */
const ASKED: Record<string, RegExp> = {
  small: /1枚|小さな注文/,
  "lead-time": /いつごろ相談|いつ相談|納期|どれくらいかかり|どのくらいかかり|間に合い/,
  design: /ロゴ(データ)?(が|も)(ありま|な)|デザイン(データ)?が(な|無)|デザイン(だけ|から|は任せ)/,
  rental: /テナント|賃貸|借り|壁に穴/,
  permit: /許可|申請|条例/,
  payment: /支払/,
  warranty: /不具合|保証/,
  "old-sign": /古い看板|今ある看板/,
  measure: /サイズを測|測って|測り方|採寸/,
}

/**
 * ページごとのQ&Aのうしろに、どのページの人も気にすること（1枚だけでも頼めるか、支払い、賃貸など）を足す。
 * そのページのQ&Aですでに答えているものは足さない。id は data/first-questions.ts のもの。
 */
export function withCommonFaqs(
  faqs: FaqItem[],
  ids: CommonId[] = ["design", "rental", "lead-time", "permit", "payment", "old-sign", "warranty"],
): FaqItem[] {
  const asked = faqs.map((f) => f.question).join("\n")
  const common = ids
    .filter((id) => !ASKED[id]?.test(asked))
    .map((id) => FIRST_QUESTIONS.find((q) => q.id === id))
    .filter((q) => q !== undefined)
    .map((q) => ({ id: `common-${q.id}`, question: q.q, answer: `${q.short}${q.detail}` }))
  return [...faqs, ...common]
}
