import type { SignTypeLP } from "@/data/sign-types/lp-types"
import { PROJECTING_SIGN_LP } from "./projecting-sign"
import { CHANNEL_LETTER_LP } from "./channel-letter"
import { LED_SIGN_LP } from "./led-sign"
import { STOREFRONT_BANNER_LP } from "./storefront-banner"
import { WINDOW_SIGN_LP } from "./window-sign"
import { STAND_SIGN_LP } from "./stand-sign"
import { FREESTANDING_SIGN_LP } from "./freestanding-sign"
import { ORIGINAL_NOBORI_LP } from "./original-nobori"

const LPS: SignTypeLP[] = [
  CHANNEL_LETTER_LP,
  LED_SIGN_LP,
  PROJECTING_SIGN_LP,
  STOREFRONT_BANNER_LP,
  WINDOW_SIGN_LP,
  STAND_SIGN_LP,
  FREESTANDING_SIGN_LP,
  ORIGINAL_NOBORI_LP,
]

export const SIGN_TYPE_LPS: Record<string, SignTypeLP> = Object.fromEntries(LPS.map((lp) => [lp.slug, lp]))
export const LP_SLUGS = LPS.map((lp) => lp.slug)

export function getLp(slug: string): SignTypeLP | undefined {
  return SIGN_TYPE_LPS[slug]
}
