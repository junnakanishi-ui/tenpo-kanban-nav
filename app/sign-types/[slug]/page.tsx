import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { SignTypeLpPage } from "@/components/sign-type-lp/generic/lp-page"
import { LP_SLUGS, getLp } from "@/data/sign-types/lp"
import { pageMetadata } from "@/lib/seo"
import { signTypePath } from "@/lib/routes"

export const dynamicParams = false

export function generateStaticParams() {
  return LP_SLUGS.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const lp = getLp(slug)
  if (!lp) return {}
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
  return <SignTypeLpPage lp={lp} />
}
