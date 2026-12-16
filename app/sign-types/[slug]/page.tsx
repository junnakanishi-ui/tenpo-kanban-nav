import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { SignTypeLpPage } from "@/components/sign-type-lp/generic/lp-page"
import { LP_SLUGS, getLp } from "@/data/sign-types/lp"
import { pageMetadata } from "@/lib/seo"
import { signTypePath } from "@/lib/routes"
import { visualOr } from "@/lib/visual"
import type { SignTypeLP } from "@/data/sign-types/lp-types"

/** 生成画像（public/images/visual/hero-<slug>.jpg）があればヒーロー画像を差し替える */
function withVisualHero(lp: SignTypeLP): SignTypeLP {
  return { ...lp, hero: { ...lp.hero, image: visualOr(`hero-${lp.slug}`, lp.hero.image) } }
}

export const dynamicParams = false

export function generateStaticParams() {
  return LP_SLUGS.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const found = getLp(slug)
  if (!found) return {}
  const lp = withVisualHero(found)
  return pageMetadata({
    title: lp.meta.title,
    description: lp.meta.description,
    path: signTypePath(lp.slug),
    image: lp.hero.image.src,
    imageAlt: lp.hero.image.alt,
  })
}

export default async function SignTypeLpRoute({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const lp = getLp(slug)
  if (!lp) notFound()
  return <SignTypeLpPage lp={withVisualHero(lp)} />
}
