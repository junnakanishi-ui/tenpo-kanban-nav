import type { SignTypeLP } from "@/data/sign-types/lp-types"
import { ContactChannels } from "@/components/site/contact-channels"

/** 看板ページの締めくくり（相談欄） */
export function LpFinalCta({ lp }: { lp: SignTypeLP }) {
  return <ContactChannels title={lp.finalCta.title} subtitle={lp.finalCta.subtitle} location={`lp:${lp.slug}`} st={lp.name} />
}
