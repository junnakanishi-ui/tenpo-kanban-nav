import type { SignTypeLP } from "@/data/sign-types/lp-types"
import { PhotoCtaBand } from "@/components/site/page-cta"

export function LpMidCta({ lp }: { lp: SignTypeLP }) {
  return (
    <PhotoCtaBand
      title={`設置場所の写真を送るだけで、${lp.name}の概算をお出しします`}
      subtitle="サイズがわからなくても大丈夫。正面から撮った写真があれば、ほとんどのケースで現地調査なしに概算をご案内できます。"
      kind="lp-mid"
      location={lp.slug}
      st={lp.name}
    />
  )
}
