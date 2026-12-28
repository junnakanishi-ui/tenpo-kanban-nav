import { EC_LINKS } from "@/data/guides/ec-links"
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
