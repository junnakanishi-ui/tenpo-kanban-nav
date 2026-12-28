import type { SignTypeLP } from "@/data/sign-types/lp-types"
import { EcSection } from "@/components/sign-type-lp/blocks"

export function LpEcLinks({ lp }: { lp: SignTypeLP }) {
  if (!lp.ec) return null
  return <EcSection title={lp.ec.title} lead={lp.ec.lead} items={lp.ec.items} st={lp.name} slug={lp.slug} />
}
