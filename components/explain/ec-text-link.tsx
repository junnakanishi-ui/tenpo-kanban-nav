import { ArrowUpRight } from "lucide-react"
import { EcLink } from "@/components/guide/ec-link"
import { EC_LINKS } from "@/data/guides/ec-links"

/** 「材料・既製品だけ欲しい」人をサインシティへ案内する、1行のテキストリンク */
export function EcTextLink({ ecKey, place, className = "" }: { ecKey: string; place: string; className?: string }) {
  const link = EC_LINKS[ecKey as keyof typeof EC_LINKS]
  if (!link) return null
  return (
    <EcLink
      href={link.href}
      location={`text:${place}`}
      className={`inline-flex items-center gap-1.5 font-bold text-primary underline underline-offset-4 hover:text-accent ${className}`}
    >
      {link.item}だけ欲しい方はサインシティへ（ネット最安挑戦中）
      <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
    </EcLink>
  )
}
