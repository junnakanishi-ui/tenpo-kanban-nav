import Image from "next/image"
import Link from "@/components/site/link"
import { ArrowRight } from "lucide-react"
import { industries } from "@/data/industries"
import { ROUTES } from "@/lib/routes"
import { visualOr } from "@/lib/visual"
import { Jp } from "@/components/site/jp"
import { SectionHeading } from "@/components/site/section-heading"

/** 大きな写真で見せる業種の数（残りは文字の一覧にする） */
const PHOTO_COUNT = 6

/** 業種から選ぶ。よく相談のある6業種を大きな写真で、残りは名前とおすすめの一覧で */
export function Industries() {
  const photos = industries.slice(0, PHOTO_COUNT)
  const rest = industries.slice(PHOTO_COUNT)
  return (
    <section id="industries" aria-labelledby="industries-heading" className="scroll-mt-20 bg-background">
      <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
        <SectionHeading
          id="industries-heading"
          title="同じ業種のお店は、どうしてる？"
          lead="業種によって、効く看板の組み合わせは変わります。あなたのお店に近いものから見てください。"
        />
        <ul className="mt-8 grid grid-cols-2 gap-3 md:mt-10 md:grid-cols-3 md:gap-5">
          {photos.map((item) => {
            const img = visualOr(`industry-${item.slug}`, { src: item.img, alt: item.alt })
            return (
              <li key={item.slug}>
                <Link href={item.href} className="group relative block aspect-[4/5] overflow-hidden rounded-2xl bg-muted sm:aspect-[4/3] md:rounded-3xl">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(min-width: 1280px) 390px, (min-width: 768px) 32vw, 46vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-primary via-primary/45 via-35% to-transparent to-75%" />
                  <span className="absolute inset-x-0 bottom-0 block p-3.5 text-primary-foreground md:p-6">
                    <span className="block text-lg font-black leading-snug md:text-2xl">
                      <Jp>{item.name}</Jp>
                    </span>
                    <span className="mt-1 hidden text-base font-medium leading-relaxed sm:block">{item.recommend}</span>
                  </span>
                </Link>
              </li>
            )
          })}
        </ul>
        <ul className="mt-8 grid gap-x-10 border-t border-border md:mt-10 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((item) => (
            <li key={item.slug} className="border-b border-border">
              <Link href={item.href} className="group flex items-center justify-between gap-4 py-4">
                <span className="min-w-0">
                  <span className="block text-lg font-black leading-snug text-primary group-hover:underline group-hover:underline-offset-4">
                    <Jp>{item.name}</Jp>
                  </span>
                  <span className="mt-1 block text-[15px] leading-relaxed text-foreground">{item.recommend}</span>
                </span>
                <ArrowRight className="h-5 w-5 shrink-0 text-accent transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-6">
          <Link href={ROUTES.industries} className="inline-flex min-h-11 items-center gap-1.5 text-base font-bold text-primary underline underline-offset-4 hover:text-accent">
            業種別の看板をすべて見る
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </p>
      </div>
    </section>
  )
}
