import { track } from "@vercel/analytics"

type EventProps = Record<string, string | number | boolean>

/**
 * コンバージョン計測用の軽量ラッパー。
 * Vercel Analytics のカスタムイベントと、gtag（GA4 を導入した場合）に同じイベントを送る。
 */
export function trackEvent(name: string, props?: EventProps): void {
  try {
    track(name, props)
  } catch {
    // analytics が無効でも UI を止めない
  }
  if (typeof window !== "undefined") {
    const w = window as unknown as { gtag?: (...args: unknown[]) => void }
    if (typeof w.gtag === "function") {
      w.gtag("event", name, props ?? {})
    }
  }
}
