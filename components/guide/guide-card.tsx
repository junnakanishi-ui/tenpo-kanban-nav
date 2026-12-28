import Image from "next/image"
import Link from "@/components/site/link"
import type { GuideArticle } from "@/data/guides/types"
import { getGuideCategory } from "@/data/guides/categories"
import { guidePath } from "@/lib/routes"
import { Jp } from "@/components/site/jp"

export function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number)
  return `${y}年${m}月${d}日`
}

type Props = {
  article: GuideArticle
  /** スマホで、写真を左に小さく置いた行にする（記事がたくさん並ぶ一覧用） */
  compact?: boolean
}

/** 記事の題名は「｜」の前を大きく、後ろを説明として出す */
export function GuideCard({ article, compact }: Props) {
  const cat = getGuideCategory(article.category)
  const [head, sub] = article.title.split("｜")
  return (
    <Link href={guidePath(article.slug)} className={`group h-full ${compact ? "grid grid-cols-[7rem_minmax(0,1fr)] items-start gap-4 sm:flex sm:flex-col sm:gap-0" : "flex flex-col"}`}>
      <span className={`relative block overflow-hidden bg-muted ${compact ? "aspect-[4/3] rounded-xl sm:aspect-[3/2] sm:w-full sm:rounded-2xl" : "aspect-[3/2] rounded-2xl"}`}>
        <Image
          src={article.hero.src}
          alt={article.hero.alt}
          fill
          sizes={`(min-width: 1280px) 395px, (min-width: 1024px) 32vw, (min-width: 640px) 47vw, ${compact ? "112px" : "94vw"}`}
          className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        />
      </span>
      <span className={`block min-w-0 ${compact ? "sm:mt-4" : "mt-4"}`}>
        {cat && <span className="block text-[15px] font-bold leading-snug text-accent">{cat.name}</span>}
        <h3 className={`mt-1 font-black leading-[1.5] text-primary group-hover:underline group-hover:underline-offset-4 ${compact ? "text-[17px] sm:text-lg md:text-xl" : "text-lg md:text-xl"}`}>
          <Jp>{head}</Jp>
        </h3>
        <span className={`mt-1.5 text-[15px] leading-[1.75] text-foreground md:text-base ${compact ? "hidden sm:line-clamp-3" : "line-clamp-3"}`}><Jp>{sub ?? article.summary[0] ?? article.description}</Jp></span>
        <time dateTime={article.updatedAt ?? article.publishedAt} className={`mt-2 text-[15px] text-foreground ${compact ? "hidden sm:block" : "block"}`}>
          {formatDate(article.updatedAt ?? article.publishedAt)}
        </time>
      </span>
    </Link>
  )
}
