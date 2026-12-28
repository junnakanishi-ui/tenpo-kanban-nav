import Image from "next/image"
import { ArrowRight, Check, Mail, MessageCircle, Phone } from "lucide-react"
import { SITE_CONTACT } from "@/data/site-contact"
import { DRESS_SET } from "@/data/sign-explain"
import { CtaLink } from "@/components/site/cta-link"
import { TelLink } from "@/components/site/tel-link"
import { LineLink } from "@/components/site/line-button"
import { contactHref, type ContactParams } from "@/lib/contact-href"
import { Jp, JpLines, jp } from "@/components/site/jp"

type Props = ContactParams & {
  title?: string
  subtitle?: string
  /** 計測用の場所名（ページ名） */
  location?: string
}

const PROMISES = ["相談も見積もりも無料", "見積もりだけでもOK", "1枚だけ・製作だけも歓迎", "しつこい営業はしません"]

const STEPS = [
  { title: "写真やご希望を送る", desc: "お店の写真1枚と業種だけでも大丈夫。わからない項目は空けたままで送れます。" },
  { title: "おすすめと概算が届く", desc: "翌営業日までに、合いそうな看板と金額の目安をお返しします。" },
  { title: "納得してから作り始める", desc: "大きさやデザインを決めて、正式なお見積もりへ。ここまで費用はかかりません。" },
]

/**
 * ページの締めくくりの相談欄。フォーム・LINE・電話の3つを、迷わず押せる大きさで並べる。
 * 送ったあとどうなるか（3ステップ）まで見せて、「問い合わせるのが面倒・こわい」をなくす。
 */
export function ContactChannels({
  title = "まずは、気軽に聞いてみてください。",
  subtitle = "お店の業種と、だいたいの大きさがわかれば概算をお出しできます。まだ何も決まっていなくても大丈夫です。",
  location = "common",
  st,
  choice,
}: Props) {
  return (
    <section id="contact-channels" aria-labelledby="contact-channels-heading" className="relative overflow-hidden bg-primary">
      {/* 看板のある夜の店 */}
      <div className="relative aspect-[16/10] w-full lg:absolute lg:right-0 lg:top-0 lg:aspect-auto lg:h-[34rem] lg:w-[56%]" aria-hidden="true">
        <Image src={DRESS_SET.night.src} alt="" fill sizes="(min-width: 1024px) 56vw, 100vw" className="object-cover object-[60%_40%]" />
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/15 to-transparent lg:hidden" />
        <div className="absolute inset-0 hidden bg-gradient-to-r from-primary via-primary/40 to-transparent lg:block" />
        <div className="absolute inset-x-0 bottom-0 hidden h-1/2 bg-gradient-to-t from-primary to-transparent lg:block" />
      </div>

      <div className="relative mx-auto max-w-content px-4 pb-14 md:px-6 md:pb-24 lg:pt-24">
        <div className="-mt-10 lg:mt-0 lg:max-w-[38rem]">
          <h2 id="contact-channels-heading" className="text-[1.75rem] font-black text-primary-foreground md:text-[2.5rem]">
            <JpLines>{title}</JpLines>
          </h2>
          <p className="jp mt-4 text-base text-primary-foreground/95 md:text-[17px]">{jp(subtitle)}</p>
          <ul className="mt-5 grid gap-x-6 gap-y-2 sm:grid-cols-2">
            {PROMISES.map((p) => (
              <li key={p} className="flex items-center gap-2 text-base font-bold text-primary-foreground">
                <Check className="h-5 w-5 shrink-0 text-accent" strokeWidth={3} aria-hidden="true" />
                {p}
              </li>
            ))}
          </ul>
        </div>

        {/* 3つの窓口 */}
        <ul className="mt-9 grid gap-3 md:mt-12 md:grid-cols-3 md:gap-5">
          <li>
            <CtaLink
              href={contactHref({ st, choice })}
              location={`final:${location}`}
              className="group flex h-full flex-col rounded-2xl bg-accent p-5 text-accent-foreground transition-transform hover:-translate-y-0.5 md:p-7"
            >
              <span className="flex items-center gap-2.5 text-xl font-black md:text-[1.375rem]">
                <Mail className="h-6 w-6 shrink-0" aria-hidden="true" />
                フォームで相談
                <ArrowRight className="ml-auto h-5 w-5 transition-transform group-hover:translate-x-1" strokeWidth={2.5} aria-hidden="true" />
              </span>
              <span className="jp mt-2 text-base font-medium leading-relaxed">{jp("写真も一緒に送れます。24時間いつでも受付、翌営業日までにお返事します。")}</span>
            </CtaLink>
          </li>
          <li>
            <LineLink
              location={`final:${location}`}
              className="group flex h-full flex-col rounded-2xl bg-[#06C755] p-5 text-white transition-transform hover:-translate-y-0.5 md:p-7"
            >
              <span className="flex items-center gap-2.5 text-xl font-black md:text-[1.375rem]">
                <MessageCircle className="h-6 w-6 shrink-0" aria-hidden="true" />
                LINEで相談
                <ArrowRight className="ml-auto h-5 w-5 transition-transform group-hover:translate-x-1" strokeWidth={2.5} aria-hidden="true" />
              </span>
              <span className="jp mt-2 text-base font-medium leading-relaxed text-[#0b1f38] [text-shadow:none]">{jp("スマホで撮った写真をそのまま送るだけ。友だち追加だけでもどうぞ。")}</span>
            </LineLink>
          </li>
          <li>
            <TelLink
              location={`final:${location}`}
              className="group flex h-full flex-col rounded-2xl bg-card p-5 text-primary transition-transform hover:-translate-y-0.5 md:p-7"
            >
              <span className="flex items-center gap-2.5 text-xl font-black md:text-[1.375rem]">
                <Phone className="h-6 w-6 shrink-0" aria-hidden="true" />
                {SITE_CONTACT.telDisplay}
              </span>
              <span className="jp mt-2 text-base font-medium leading-relaxed text-foreground">
                {jp("すぐに聞きたい方はお電話で。")}
                <wbr />
                <span className="whitespace-nowrap">{SITE_CONTACT.hours.tel}</span>
                {jp("に受け付けています。")}
              </span>
            </TelLink>
          </li>
        </ul>

        {/* 送ったあとの流れ */}
        <div className="mt-10 border-t border-primary-foreground/20 pt-8 md:mt-14 md:pt-10">
          <h3 className="text-lg font-black text-primary-foreground md:text-xl">
            <Jp>送ったあとは、こう進みます</Jp>
          </h3>
          <ol className="mt-5 grid gap-5 md:grid-cols-3 md:gap-8">
            {STEPS.map((s, i) => (
              <li key={s.title} className="flex gap-4">
                <span
                  aria-hidden="true"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-accent text-lg font-black text-accent"
                >
                  {i + 1}
                </span>
                <div>
                  <p className="text-lg font-black leading-snug text-primary-foreground">
                    <Jp>{s.title}</Jp>
                  </p>
                  <p className="jp mt-1.5 text-base leading-[1.8] text-primary-foreground/95">{jp(s.desc)}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
