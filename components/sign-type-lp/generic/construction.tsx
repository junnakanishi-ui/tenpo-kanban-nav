import type { SignTypeLP } from "@/data/sign-types/lp-types"
import { InstallSection } from "@/components/sign-type-lp/install-section"

export function LpConstruction({ lp }: { lp: SignTypeLP }) {
  return <InstallSection name={lp.name} slug={lp.slug} data={lp.construction} fees={lp.construction.feeNotes} />
}
