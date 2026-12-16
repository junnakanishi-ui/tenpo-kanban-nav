import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Wrench } from "lucide-react"
import type { GuideArticle, GuideServiceLink } from "@/data/guides/types"
import { signTypes } from "@/data/signTypes"
import { industries } from "@/data/industries"
import { GuideCard } from "@/components/guide/guide-card"
import { industryPath, signTypePath } from "@/lib/routes"

type Props = {
  related: NonNullable<GuideArticle["related"]>
  relatedArticles: GuideArticle[]
}

export function RelatedSignTypes({ slugs }: { slugs: string[] }) {
  const items = slugs.map((s) => signTypes.find((t) => t.slug === s)).filter((t): t is NonNullable<typeof t> => Boolean(t))
  if (items.length === 0) return null
  return (
    <section aria-labelledby="related-signs" className="mt-12">
      <p className="text-xs font-bold tracking-widest text-accent">SIGN TYPES</p>
      <h2 id="related-signs" className="mt-1 text-xl font-black text-primary">
        この記事に関連する看板の種類
      </h2>
      <p className="mt-2 text-sm text-muted-foreground">価格の目安・事例・サイズの選び方を、看板の種類ごとに詳しく解説しています。</p>
      <ul className="mt-5 grid gap-4 sm:grid-cols-2">
        {items.map((t) => (
          <li key={t.slug}>
            <Link href={signTypePath(t.slug)} className="group flex gap-4 rounded-2xl bg-card p-3 ring-1 ring-border transition-colors hover:bg-secondary">
              <div className="relative h-24 w-32 shrink-0 overflow-hidden rounded-xl bg-muted">
                <Image src={t.img} alt={t.alt} fill sizes="128px" className="object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
              <div className="flex min-w-0 flex-1 flex-col py-1">
                <p className="font-black text-primary">{t.name}</p>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted-foreground">{t.desc}</p>
                <p className="mt-auto pt-1 text-xs font-bold text-accent">{t.price}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function RelatedIndustries({ slugs }: { slugs: string[] }) {
  const items = slugs.map((s) => industries.find((t) => t.slug === s)).filter((t): t is NonNullable<typeof t> => Boolean(t))
  if (items.length === 0) return null
  return (
    <section aria-labelledby="related-industries" className="mt-12">
      <p className="text-xs font-bold tracking-widest text-accent">INDUSTRIES</p>
      <h2 id="related-industries" className="mt-1 text-xl font-black text-primary">
        業種別の看板ガイド
      </h2>
      <ul className="mt-5 flex flex-wrap gap-2">
        {items.map((i) => (
          <li key={i.slug}>
            <Link href={industryPath(i.slug)} className="inline-flex items-center gap-1.5 rounded-full bg-card px-4 py-2 text-sm font-bold text-primary ring-1 ring-border hover:bg-secondary">
              {i.name}の看板
              <ArrowRight className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function RelatedServices({ services }: { services: GuideServiceLink[] }) {
  if (services.length === 0) return null
  return (
    <section aria-labelledby="related-services" className="mt-12">
      <p className="text-xs font-bold tracking-widest text-accent">SERVICES</p>
      <h2 id="related-services" className="mt-1 text-xl font-black text-primary">
        関連するサービス
      </h2>
      <ul className="mt-5 grid gap-3 sm:grid-cols-2">
        {services.map((s) => (
          <li key={s.href}>
            <Link href={s.href} className="flex h-full items-start gap-3 rounded-2xl bg-card p-4 ring-1 ring-border transition-colors hover:bg-secondary">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-secondary">
                <Wrench className="h-4 w-4 text-primary" aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm font-black text-primary">{s.label}</p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{s.desc}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function RelatedGuides({ articles }: { articles: GuideArticle[] }) {
  if (articles.length === 0) return null
  return (
    <section aria-labelledby="related-guides" className="mt-12">
      <p className="text-xs font-bold tracking-widest text-accent">RELATED ARTICLES</p>
      <h2 id="related-guides" className="mt-1 text-xl font-black text-primary">
        あわせて読みたい記事
      </h2>
      <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {articles.map((a) => (
          <li key={a.slug}>
            <GuideCard article={a} />
          </li>
        ))}
      </ul>
    </section>
  )
}

export function RelatedSection({ related, relatedArticles }: Props) {
  return (
    <>
      {related.signTypes && <RelatedSignTypes slugs={related.signTypes} />}
      {related.services && <RelatedServices services={related.services} />}
      {related.industries && <RelatedIndustries slugs={related.industries} />}
      <RelatedGuides articles={relatedArticles} />
    </>
  )
}
