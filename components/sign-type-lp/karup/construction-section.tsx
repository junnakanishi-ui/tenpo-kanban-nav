import { KARUP_CONSTRUCTION } from "@/data/sign-types/karup-letter"
import { InstallSection } from "@/components/sign-type-lp/install-section"

export function ConstructionSection() {
  return <InstallSection name="カルプ文字" slug="karup-letter" data={KARUP_CONSTRUCTION} />
}
