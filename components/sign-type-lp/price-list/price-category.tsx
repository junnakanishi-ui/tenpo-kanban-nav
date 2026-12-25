import type { ReactNode } from "react"
import { PriceRow } from "./price-row"
import type { PriceListCategoryConfig } from "@/data/sign-types/plate-sign"
import { Jp } from "@/components/site/jp"

type PriceCategoryProps = {
  category: PriceListCategoryConfig
}

function renderNote(text: string): ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*)/g)
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className="text-primary">
          {part.slice(2, -2)}
        </strong>
      )
    }
    return <span key={i}>{part}</span>
  })
}

export function PriceCategory({ category }: PriceCategoryProps) {
  return (
    <div className="mb-9 last:mb-0">
      <div className="mb-4 border-l-4 border-accent pl-3">
        <h3 className="text-base font-black text-primary md:text-lg">
          <Jp>{category.title}</Jp>
        </h3>
        <p className="text-xs text-muted-foreground">{category.description}</p>
      </div>

      <div className="overflow-hidden rounded-2xl bg-card ring-1 ring-border">
        <div className="hidden border-b border-border bg-secondary/50 md:grid md:grid-cols-[2fr_1fr_1fr_2.5fr_auto] md:items-center md:gap-4 md:px-5 md:py-3">
          <div className="text-[12px] font-bold tracking-widest text-muted-foreground">
            サイズ
          </div>
          <div className="text-[12px] font-bold tracking-widest text-muted-foreground">
            製作のみ（税込）
          </div>
          <div className="text-[12px] font-bold tracking-widest text-muted-foreground">
            製作+施工（税込）
          </div>
          <div className="text-[12px] font-bold tracking-widest text-muted-foreground">
            用途例
          </div>
          <div></div>
        </div>

        <ul className="divide-y divide-border">
          {category.items.map((item, index) => (
            <li key={`${item.width}-${item.height}-${index}`}>
              <PriceRow item={item} />
            </li>
          ))}
        </ul>

        {category.note && (
          <div className="border-t border-dashed border-border bg-background px-5 py-4 text-xs leading-relaxed text-muted-foreground">
            {renderNote(category.note)}
          </div>
        )}
      </div>
    </div>
  )
}
