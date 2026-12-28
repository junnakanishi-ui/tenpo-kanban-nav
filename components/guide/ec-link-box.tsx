import Image from "next/image"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import { EcLink } from "@/components/guide/ec-link"
import { CtaLink } from "@/components/site/cta-link"
import { LineButton } from "@/components/site/line-button"
import { Jp } from "@/components/site/jp"
import type { GuideEcLink } from "@/data/guides/types"
import { DRESS_SET, dressImage, getDressSign } from "@/data/sign-explain"
import { getPriceRow } from "@/data/price-guide"
import { signTypes } from "@/data/signTypes"
import { contactHref } from "@/lib/contact-href"
import { visual } from "@/lib/visual"

type Props = {
  /** 先頭の1つを大きく見せ、残りは文字のリンクで並べる */
  links: GuideEcLink[]
  location: string
  /** 記事が扱う看板の種類（問い合わせフォームの選択肢の名前）。省略時は、先頭の商品から決める */
  st?: string
}

/**
 * 記事を読んだ人の次の一歩を2つ並べる。
 * 「材料だけ買いたい人」はサインシティへ、「作ってほしい人」は相談へ。
 */
export function EcLinkBox({ links, location, st }: Props) {
  if (links.length === 0) return null
  const [main, ...rest] = links
  const photo = main.photo ?? visual("guide-ec-materials")
  const sign = signTypes.find((t) => t.name === st) ?? signTypes.find((t) => t.slug === main.sign)
  const from = sign ? getPriceRow(sign.slug)?.from : undefined
  // 記事の写真と重ならないように、その看板を付けたお店の画像を使う
  const dress = sign ? getDressSign(sign.slug) : undefined
  const orderPhoto = dress ? { src: dressImage(dress.slug, "day"), alt: dress.alt } : DRESS_SET.day

  return (
    <aside aria-label="材料の購入と、看板の製作のご案内" className="my-12 grid gap-4 md:grid-cols-2 md:gap-5">
      {/* 買う */}
      <div className="flex flex-col overflow-hidden rounded-3xl bg-card ring-1 ring-border">
        <div className="relative aspect-[16/10] bg-muted">
          <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1024px) 390px, (min-width: 768px) 46vw, 94vw" className="object-cover" />
        </div>
        <div className="flex flex-1 flex-col p-5 md:p-6">
          <p className="text-[1.375rem] font-black leading-[1.45] text-primary">
            <Jp>{`${main.item}の購入はこちら！`}</Jp>
          </p>
          <p className="mt-2 text-lg font-black text-accent">ネット最安に挑戦中です！</p>
          <p className="mt-2 text-base leading-[1.8] text-foreground">{main.note}</p>
          <div className="mt-auto pt-5">
            <EcLink
              href={main.href}
              location={`ecbox:${location}`}
              className="inline-flex min-h-[3.25rem] w-full items-center justify-center gap-2 rounded-full bg-primary px-5 text-base font-bold text-primary-foreground transition-transform hover:-translate-y-0.5"
            >
              通販サインシティで見る
              <ArrowUpRight className="h-[18px] w-[18px]" aria-hidden="true" />
            </EcLink>
            {rest.length > 0 && (
              <ul className="mt-4 divide-y divide-border border-t border-border">
                {rest.map((l) => (
                  <li key={l.href + l.label}>
                    <EcLink href={l.href} location={`ecbox:${location}`} className="group flex min-h-12 items-center justify-between gap-3 py-2.5 text-base font-bold text-primary">
                      <span className="group-hover:underline group-hover:underline-offset-4">{l.item}</span>
                      <ArrowUpRight className="h-[18px] w-[18px] shrink-0 text-accent" aria-hidden="true" />
                    </EcLink>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>

      {/* 作ってもらう */}
      <div className="flex flex-col overflow-hidden rounded-3xl bg-primary text-primary-foreground">
        <div className="relative aspect-[16/10] bg-muted">
          <Image
            src={orderPhoto.src}
            alt={orderPhoto.alt}
            fill
            sizes="(min-width: 1024px) 390px, (min-width: 768px) 46vw, 94vw"
            className="object-cover object-[50%_35%]"
          />
        </div>
        <div className="flex flex-1 flex-col p-5 md:p-6">
          <p className="text-[1.375rem] font-black leading-[1.45]">
            <Jp>{`${sign ? sign.name : "看板"}の製作なら、お気軽にお問い合わせください！`}</Jp>
          </p>
          {from && <p className="mt-2 text-lg font-black text-accent">{from}</p>}
          <p className="mt-2 text-base leading-[1.8] text-primary-foreground/95">
            デザイン作りも、届けるだけも、取り付けまでも。1枚から承ります。お店の写真を送っていただければ、翌営業日までに金額の目安をお返しします。
          </p>
          <div className="mt-auto flex flex-col gap-2.5 pt-5">
            <CtaLink
              href={contactHref({ st: sign?.name ?? st })}
              location={`ecbox:${location}`}
              className="inline-flex min-h-[3.25rem] w-full items-center justify-center gap-2 rounded-full bg-accent px-5 text-base font-bold text-accent-foreground transition-transform hover:-translate-y-0.5"
            >
              無料で見積もりを頼む
              <ArrowRight className="h-[18px] w-[18px]" strokeWidth={2.5} aria-hidden="true" />
            </CtaLink>
            <LineButton label="LINEで写真を送る" location={`ecbox:${location}`} className="min-h-[3.25rem] w-full" />
          </div>
        </div>
      </div>
    </aside>
  )
}
