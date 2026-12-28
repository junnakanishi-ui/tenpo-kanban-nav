import type { SignTypeLP } from "@/data/sign-types/lp-types"
import { RelatedSigns } from "@/components/sign-type-lp/blocks"

export function LpRelated({ lp }: { lp: SignTypeLP }) {
  return <RelatedSigns slugs={lp.related} className={lp.ec ? "bg-background" : "bg-secondary"} />
}
