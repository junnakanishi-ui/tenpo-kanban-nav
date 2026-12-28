import { ACRYLIC_CONSTRUCTION } from "@/data/sign-types/acrylic-sign"
import { InstallSection } from "@/components/sign-type-lp/install-section"

export function ConstructionSection() {
  return <InstallSection name="アクリル看板" slug="acrylic-sign" data={ACRYLIC_CONSTRUCTION} />
}
