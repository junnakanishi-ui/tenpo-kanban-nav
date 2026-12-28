import { ROUTES } from "@/lib/routes"

export type ContactParams = { st?: string; choice?: "製作のみ" | "製作＋施工" }

/** 問い合わせフォームへのURL。st＝選んでおく看板の種類、choice＝製作のみ／製作＋施工 */
export function contactHref({ st, choice }: ContactParams = {}): string {
  const p = new URLSearchParams()
  if (st) p.set("st", st)
  if (choice) p.set("choice", choice)
  const q = p.toString()
  return q ? `${ROUTES.contact}?${q}` : ROUTES.contact
}
