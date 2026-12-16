import { ArrowUpRight, ShoppingCart } from "lucide-react"
import { EcLink } from "@/components/guide/ec-link"
import type { GuideEcLink } from "@/data/guides/types"

type Props = {
  links: GuideEcLink[]
  location: string
  title?: string
  lead?: string
}

/** 買うだけで良い資材・既製品をサインシティ（EC）へ送客するボックス */
export function EcLinkBox({
  links,
  location,
  title = "資材・既製品だけ欲しい方は、看板通販サインシティで",
  lead = "当サイトの運営会社が運営する看板通販。ネット最安値に挑戦中、法人・個人どちらも1点から購入できます。",
}: Props) {
  if (links.length === 0) return null
  return (
    <aside aria-label="看板通販サインシティのご案内" className="my-10 rounded-3xl bg-card p-6 ring-2 ring-accent/60 md:p-8">
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-accent/15">
          <ShoppingCart className="h-5 w-5 text-accent" aria-hidden="true" />
        </div>
        <div>
          <p className="text-xs font-bold tracking-widest text-accent">ONLINE SHOP</p>
          <p className="text-base font-black text-primary md:text-lg">{title}</p>
        </div>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{lead}</p>
      <ul className="mt-5 grid gap-3 sm:grid-cols-2">
        {links.map((l) => (
          <li key={l.href + l.label}>
            <EcLink
              href={l.href}
              location={`ecbox:${location}`}
              className="group flex h-full flex-col rounded-2xl bg-muted/50 p-4 ring-1 ring-border transition-colors hover:bg-secondary"
            >
              <span className="flex items-start justify-between gap-2">
                <span className="text-sm font-bold text-primary">{l.label}</span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
              </span>
              <span className="mt-1 text-xs leading-relaxed text-muted-foreground">{l.note}</span>
            </EcLink>
          </li>
        ))}
      </ul>
    </aside>
  )
}
