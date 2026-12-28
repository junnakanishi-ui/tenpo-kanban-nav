import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { PageHero } from "@/components/site/page-hero"
import { PageCta } from "@/components/site/page-cta"
import { Jp } from "@/components/site/jp"
import { DRESS_SET, dressImage, getDressSign } from "@/data/sign-explain"
import { PRICE_ROWS } from "@/data/price-guide"
import { ROUTES } from "@/lib/routes"

export const metadata: Metadata = {
  title: "ページが見つかりません｜店舗看板ナビ",
  description: "お探しのページは見つかりませんでした。看板の種類・業種・料金から探せます。",
}

const look = (slug: string) => ({ src: dressImage(slug, "day"), alt: getDressSign(slug)?.alt ?? "" })

const WAYS = [
  { href: ROUTES.signTypes, title: "看板の種類から探す", text: `${PRICE_ROWS.length}種類の見た目と値段を、写真で見くらべられます。`, image: look("channel-letter") },
  { href: ROUTES.price, title: "予算から探す", text: "看板だけの値段と、取り付けまでの目安がわかります。", image: look("plate-sign") },
  { href: ROUTES.industries, title: "業種から探す", text: "飲食店・美容室・医院など、お店に合う組み合わせを紹介します。", image: { src: "/images/industries/restaurant.jpg", alt: "看板が付いた飲食店の外観" } },
]

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main>
        <PageHero
          title={"ページが\n見つかりませんでした"}
          lead="場所が変わったか、なくなったページのようです。下から探すか、そのままご質問ください。"
          image={{ src: DRESS_SET.day.src, alt: DRESS_SET.day.alt, priority: true }}
          primary={{ label: "看板について相談する", href: ROUTES.contact }}
          location="404-hero"
        />
        <section aria-labelledby="ways-heading" className="bg-background">
          <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-20">
            <h2 id="ways-heading" className="text-[1.5rem] font-black leading-snug text-primary md:text-[2rem]">
              <Jp>こちらから探せます</Jp>
            </h2>
            <ul className="mt-7 grid gap-6 md:grid-cols-3 md:gap-7">
              {WAYS.map((w) => (
                <li key={w.href}>
                  <Link href={w.href} className="group block">
                    <span className="relative block aspect-[4/3] overflow-hidden rounded-2xl bg-secondary">
                      <Image src={w.image.src} alt={w.image.alt} fill sizes="(min-width: 768px) 32vw, 92vw" className="object-cover transition duration-500 group-hover:scale-[1.03]" />
                    </span>
                    <span className="mt-4 flex items-center gap-1.5 text-xl font-black text-primary underline-offset-4 group-hover:underline">
                      {w.title}
                      <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
                    </span>
                    <span className="mt-1.5 block text-base leading-[1.8] text-foreground">{w.text}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <PageCta title="探しものが見つからないときは、聞いてください。" subtitle="看板の種類や値段のことなら、どんな小さな質問でもお答えします。お店の写真を送るだけでも大丈夫です。" location="404-cta" />
      </main>
      <SiteFooter />
    </div>
  )
}
