import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { LineButton } from "@/components/site/line-button"
import { contactHref } from "@/components/site/page-cta"
import { visual } from "@/lib/visual"

type Props = {
  title?: string
  subtitle?: string
  st?: string
  location: string
}

/** 記事本文の途中に挟む相談CTAカード（左に「店舗を撮って送る」写真） */
export function InlineCta({
  title = "看板のことで迷ったら、写真を送るだけで相談できます",
  subtitle = "店舗の写真と「こんな看板にしたい」の一言で、看板の種類・サイズ・概算金額を翌営業日までにお返しします。相談・見積もりは無料、製作のみのご依頼も全国施工も対応。",
  st,
  location,
}: Props) {
  const photo = visual("guide-inline-cta-photo")
  return (
    <aside aria-label="無料相談のご案内" className="my-10 overflow-hidden rounded-3xl bg-primary text-primary-foreground sm:flex">
      <div className="relative aspect-[16/9] bg-muted sm:aspect-auto sm:w-1/3 sm:shrink-0">
        <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1024px) 260px, (min-width: 640px) 33vw, 100vw" className="object-cover" />
      </div>
      <div className="flex-1 p-6 md:p-8">
        <p className="text-xs font-bold tracking-widest text-accent">FREE CONSULTATION</p>
        <p className="mt-2 text-balance text-lg font-black leading-snug md:text-xl">{title}</p>
        <p className="mt-2 text-sm leading-relaxed text-primary-foreground/75">{subtitle}</p>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <LineButton label="LINEで写真を送る" location={`inline:${location}`} />
          <Link
            href={contactHref({ st })}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-bold text-accent-foreground shadow-md shadow-accent/30 transition-transform hover:-translate-y-0.5"
          >
            フォームで無料見積もり
            <ArrowRight className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </aside>
  )
}
