import Image from "next/image"
import { ArrowRight } from "lucide-react"
import { CtaLink } from "@/components/site/cta-link"
import { LineButton } from "@/components/site/line-button"
import { Jp } from "@/components/site/jp"
import { contactHref } from "@/lib/contact-href"
import { visual } from "@/lib/visual"

type Props = {
  title?: string
  subtitle?: string
  st?: string
  location: string
}

/** 記事本文の途中に挟む相談の案内（左に「店舗を撮って送る」写真） */
export function InlineCta({
  title = "迷ったら、お店の写真を送ってみませんか",
  subtitle = "写真と「こんな看板にしたい」のひとことで、合いそうな看板と金額の目安を翌営業日までにお返しします。見積もりだけでも大丈夫です。",
  st,
  location,
}: Props) {
  const photo = visual("guide-inline-cta-photo")
  return (
    <aside aria-label="無料相談のご案内" className="my-12 overflow-hidden rounded-3xl bg-primary text-primary-foreground sm:flex">
      <div className="relative aspect-[16/9] bg-muted sm:aspect-auto sm:w-[38%] sm:shrink-0">
        <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1024px) 300px, (min-width: 640px) 38vw, 94vw" className="object-cover" />
      </div>
      <div className="flex-1 p-6 md:p-8">
        <p className="text-[1.375rem] font-black leading-[1.45] md:text-2xl">
          <Jp>{title}</Jp>
        </p>
        <p className="mt-3 text-base leading-[1.8] text-primary-foreground/95">{subtitle}</p>
        <div className="mt-5 flex flex-col gap-3 xl:flex-row xl:flex-wrap">
          <LineButton label="LINEで写真を送る" location={`inline:${location}`} className="min-h-[3.25rem]" />
          <CtaLink
            href={contactHref({ st })}
            location={`inline:${location}`}
            className="inline-flex min-h-[3.25rem] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-accent px-6 text-base font-bold text-accent-foreground transition-transform hover:-translate-y-0.5"
          >
            フォームで無料見積もり
            <ArrowRight className="h-[18px] w-[18px]" strokeWidth={2.5} aria-hidden="true" />
          </CtaLink>
        </div>
      </div>
    </aside>
  )
}
