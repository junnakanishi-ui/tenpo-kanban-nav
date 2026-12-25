import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import type { GuideArticle } from "@/data/guides/types"
import { getGuideCategory } from "@/data/guides/categories"
import { guidePath } from "@/lib/routes"
import { Jp } from "@/components/site/jp"

export function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number)
  return `${y}年${m}月${d}日`
}

type Props = { article: GuideArticle; large?: boolean }

export function GuideCard({ article, large }: Props) {
  const cat = getGuideCategory(article.category)
  return (
    <Link
      href={guidePath(article.slug)}
      className={`group flex h-full flex-col overflow-hidden rounded-2xl bg-card ring-1 ring-border transition-shadow hover:shadow-lg hover:shadow-primary/10 ${large ? "md:flex-row" : ""}`}
    >
      <div className={`relative bg-muted ${large ? "aspect-[16/10] md:aspect-auto md:w-1/2" : "aspect-[16/10]"}`}>
        <Image
          src={article.hero.src}
          alt={article.hero.alt}
          fill
          sizes={large ? "(min-width: 768px) 600px, 100vw" : "(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"}
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {cat && (
          <span className="absolute left-3 top-3 rounded-full bg-accent px-2.5 py-1 text-[12px] font-bold text-accent-foreground shadow-sm">
            {cat.name}
          </span>
        )}
      </div>
      <div className={`flex flex-1 flex-col p-5 ${large ? "md:p-8" : ""}`}>
        <h3 className={`font-black leading-snug text-primary ${large ? "text-xl md:text-2xl" : "text-base"}`}><Jp>{article.title}</Jp></h3>
        <p className={`mt-2 flex-1 leading-relaxed text-muted-foreground ${large ? "text-sm md:text-base" : "line-clamp-3 text-sm"}`}>{article.description}</p>
        <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
          <time dateTime={article.updatedAt ?? article.publishedAt}>{formatDate(article.updatedAt ?? article.publishedAt)}</time>
          <span className="inline-flex items-center gap-1 font-bold text-primary">
            読む <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        </div>
      </div>
    </Link>
  )
}
