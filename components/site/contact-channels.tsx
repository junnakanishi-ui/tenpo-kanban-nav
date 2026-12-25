import Image from "next/image"
import { Phone, MessageCircle, Mail } from "lucide-react"
import { SITE_CONTACT } from "@/data/site-contact"
import { visual } from "@/lib/visual"
import { Jp } from "@/components/site/jp"

const CHANNELS = [
  {
    id: "tel",
    icon: Phone,
    img: "common-contact-tel",
    title: "電話で相談",
    description:
      "その場でサクッと聞きたい方向け。サイズや業種を教えていただければ、すぐに概算をお伝えできます。",
    action: SITE_CONTACT.telDisplay,
    buttonLabel: "電話で相談する",
    href: SITE_CONTACT.telHref,
    tone: "accent" as const,
    isExternal: false,
  },
  {
    id: "line",
    icon: MessageCircle,
    img: "common-contact-line",
    title: "LINEで相談",
    description:
      "写真をそのまま送れて便利。「こんな看板にしたい」「この場所に付けたい」を画像で共有できます。",
    action: "公式LINEを追加して相談",
    buttonLabel: "LINEで相談する",
    href: SITE_CONTACT.lineUrl,
    tone: "line" as const,
    isExternal: true,
  },
  {
    id: "form",
    icon: Mail,
    img: "common-contact-form",
    title: "フォームで相談",
    description:
      "詳しく書いて送りたい方向け。シミュレーションの結果と合わせて送ると、よりスムーズにご対応できます。",
    action: "24時間いつでも送信OK",
    buttonLabel: "問い合わせフォームへ",
    href: SITE_CONTACT.contactPath,
    tone: "white" as const,
    isExternal: false,
  },
] as const

const HOURS = [
  { label: "電話受付", value: SITE_CONTACT.hours.tel },
  { label: "LINE・フォーム", value: SITE_CONTACT.hours.lineForm },
  { label: "見積もり目安", value: SITE_CONTACT.hours.estimate },
] as const

function getButtonStyle(tone: "accent" | "line" | "white") {
  switch (tone) {
    case "accent":
      return "bg-accent text-accent-foreground hover:bg-accent/90"
    case "line":
      return "bg-[#06C755] text-white hover:bg-[#05a847]"
    case "white":
      return "bg-card text-primary hover:bg-secondary"
  }
}

export function ContactChannels() {
  return (
    <section id="contact-channels" aria-labelledby="contact-channels-heading" className="bg-primary">
      <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">CONTACT</p>
          <h2
            id="contact-channels-heading"
            className="mt-3 text-balance text-2xl font-black text-primary-foreground md:text-4xl"
          >
            <Jp>専門知識を持ったスタッフが
            <br className="hidden md:block" />
            随時ご対応！</Jp>
          </h2>
          <p className="mt-4 leading-relaxed text-primary-foreground/90">
            <span className="font-bold text-primary-foreground">大体のサイズと業種さえ教えていただければ</span>
            、概算をすぐにお出しできます。
            <br className="hidden sm:block" />
            電話・LINE・フォームからお気軽にどうぞ。
          </p>
        </div>

        <ul className="mt-10 grid gap-4 md:mt-12 md:grid-cols-3 md:gap-5">
          {CHANNELS.map((ch) => {
            const Icon = ch.icon
            const img = visual(ch.img)
            const buttonClass = `mt-5 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold transition-colors ${getButtonStyle(ch.tone)}`
            return (
              <li
                key={ch.id}
                className="group flex flex-col overflow-hidden rounded-3xl bg-primary-foreground/[0.06] text-center ring-1 ring-primary-foreground/10 transition-all hover:-translate-y-0.5 hover:bg-primary-foreground/10"
              >
                <div className="relative aspect-[16/9] overflow-hidden bg-primary-foreground/10 md:aspect-[3/2]">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover transition duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6 md:p-7">
                  <h3 className="text-xl font-bold text-primary-foreground"><Jp>{ch.title}</Jp></h3>
                  <p className="mt-3 text-sm leading-relaxed text-primary-foreground/90 md:min-h-[72px]">{ch.description}</p>
                  <p className="mt-auto pt-4 text-base font-bold text-primary-foreground md:text-lg">{ch.action}</p>
                  {ch.isExternal ? (
                    <a href={ch.href} target="_blank" rel="noopener noreferrer" className={buttonClass}>
                      <Icon className="h-4 w-4" aria-hidden="true" />
                      {ch.buttonLabel}
                    </a>
                  ) : (
                    <a href={ch.href} className={buttonClass}>
                      <Icon className="h-4 w-4" aria-hidden="true" />
                      {ch.buttonLabel}
                    </a>
                  )}
                </div>
              </li>
            )
          })}
        </ul>

        <ul className="mt-10 grid gap-3 sm:grid-cols-3 sm:gap-4 md:mt-12">
          {HOURS.map((h) => (
            <li
              key={h.label}
              className="rounded-2xl bg-primary-foreground/[0.04] px-4 py-3.5 text-center ring-1 ring-primary-foreground/[0.08]"
            >
              <div className="text-xs font-bold tracking-widest text-primary-foreground/90">{h.label}</div>
              <div className="mt-1 text-sm font-bold text-primary-foreground/90">{h.value}</div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
