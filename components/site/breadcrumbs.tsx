import Link from "@/components/site/link"
import { ChevronRight } from "lucide-react"
import { JsonLd, breadcrumbLd, type BreadcrumbItem } from "@/components/seo/json-ld"

type Props = {
  items: BreadcrumbItem[]
  className?: string
}

/** パンくずリスト（表示 + BreadcrumbList 構造化データ） */
export function Breadcrumbs({ items, className = "" }: Props) {
  const all: BreadcrumbItem[] = [{ label: "ホーム", href: "/" }, ...items]
  return (
    <nav aria-label="パンくずリスト" className={className}>
      <JsonLd data={breadcrumbLd(all)} />
      <ol className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
        {all.map((item, i) => {
          const last = i === all.length - 1
          return (
            <li key={`${item.label}-${i}`} className="flex items-center gap-1.5">
              {item.href && !last ? (
                <Link href={item.href} className="hover:text-primary">
                  {item.label}
                </Link>
              ) : (
                <span className={last ? "font-bold text-primary" : undefined} aria-current={last ? "page" : undefined}>
                  {item.label}
                </span>
              )}
              {!last && <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
