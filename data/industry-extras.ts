import type { FaqItem } from "@/components/site/faq-list"
import { EC_LINKS } from "@/data/guides/ec-links"
import { FIRST_QUESTIONS } from "@/data/first-questions"
import type { LpEcItem } from "@/data/sign-types/lp-types"

/** 業種ごとの、できあいで買える看板（通販サインシティ） */
const EC_PICKS: Record<string, (keyof typeof EC_LINKS)[]> = {
  restaurant: ["nobori", "standA", "lightingStand"],
  "beauty-salon": ["standA", "glass", "posterFrame"],
  "osteopathic-clinic": ["nobori", "standA", "lightingStand"],
  "medical-clinic": ["wallsign", "glass", "parkingSign"],
  "real-estate": ["nobori", "posterFrame", "parkingSign"],
  "cram-school": ["nobori", "standA", "posterFrame"],
  office: ["wallsign", "glass", "floorsign"],
  "factory-warehouse": ["koujiyouhin", "alumiboard", "magnet"],
  cafe: ["blackboard", "standA", "nobori"],
  izakaya: ["lightingStand", "nobori", "blackboard"],
  ramen: ["nobori", "lightingStand", "curtain"],
  bakery: ["standA", "blackboard", "nobori"],
  "bar-snack": ["lightingStand", "blackboard", "wallsign"],
  dental: ["wallsign", "glass", "parkingSign"],
  "music-school": ["nobori", "wallsign", "standA"],
}

export function industryEcItems(slug: string): LpEcItem[] {
  return (EC_PICKS[slug] ?? ["nobori", "standA"]).map((k) => {
    const l = EC_LINKS[k] as { item: string; note: string; href: string; photo?: { src: string; alt: string } }
    return { name: l.item, description: l.note, url: l.href, image: l.photo }
  })
}

/** どの業種でも聞かれること。その業種のFAQですでに答えているものは出さない */
export function withCommonFaqs(faqs: FaqItem[]): FaqItem[] {
  const asked = faqs.map((f) => f.question).join()
  const skip: Record<string, RegExp> = {
    rental: /テナント|賃貸|壁に穴/,
    "lead-time": /いつごろ相談|いつ相談/,
    small: /予算が限られ|小さな店/,
  }
  const common = ["small", "rental", "lead-time", "permit"]
    .filter((id) => !skip[id]?.test(asked))
    .map((id) => FIRST_QUESTIONS.find((q) => q.id === id))
    .filter((q) => q !== undefined)
    .map((q) => ({ id: `common-${q.id}`, question: q.q, answer: `${q.short}${q.detail}` }))
  return [...faqs, ...common]
}
