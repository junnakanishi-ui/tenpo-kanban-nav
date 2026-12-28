import type { Metadata } from "next"
import Image from "next/image"
import Link from "@/components/site/link"
import { ArrowRight, Phone } from "lucide-react"
import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { SITE_CONTACT } from "@/data/site-contact"
import { DRESS_SET } from "@/data/sign-explain"
import { pageMetadata } from "@/lib/seo"
import { ROUTES } from "@/lib/routes"
import { LineButton } from "@/components/site/line-button"
import { TelLink } from "@/components/site/tel-link"
import { ThanksTracker } from "./thanks-tracker"
import { Jp } from "@/components/site/jp"

export const metadata: Metadata = pageMetadata({
  title: "送信完了｜店舗看板ナビ",
  description: "お問い合わせありがとうございます。担当者より翌営業日までにご連絡いたします。",
  path: ROUTES.contactThanks,
  noindex: true,
})

const NEXT = [
  { label: "看板の種類と値段を見くらべる", href: ROUTES.signTypes },
  { label: "同じ業種のお店の看板を見る", href: ROUTES.industries },
  { label: "目立つ看板デザインのコツを読む", href: "/guide/sign-design-tips" },
]

export default function ContactThanksPage() {
  return (
    <div className="min-h-screen bg-background">
      <ThanksTracker />
      <SiteHeader />
      <main>
        <section aria-labelledby="thanks-heading" className="bg-secondary">
          <div className="mx-auto max-w-3xl px-4 py-10 md:px-6 md:py-16">
            <div className="overflow-hidden rounded-3xl bg-card ring-1 ring-border">
              <div className="relative aspect-[16/9] bg-muted">
                <Image src={DRESS_SET.day.src} alt={DRESS_SET.day.alt} fill preload fetchPriority="high" sizes="(min-width: 768px) 720px, 94vw" className="object-cover" />
              </div>
              <div className="p-6 md:p-10">
                <h1 id="thanks-heading" className="text-[1.625rem] font-black text-primary md:text-4xl">
                  <Jp>送信できました。ありがとうございます！</Jp>
                </h1>
                <p className="mt-4 text-base leading-[1.9] text-foreground md:text-[17px]">
                  <strong className="font-bold text-primary">翌営業日まで</strong>
                  に、担当者からお返事します。確認のメールもお送りしました。届かないときは、迷惑メールのフォルダを見てみてください。
                </p>

                <div className="mt-8 rounded-2xl bg-secondary p-5 md:p-7">
                  <h2 className="text-xl font-black text-primary">
                    <Jp>写真をまだ送っていない方へ</Jp>
                  </h2>
                  <p className="mt-2 text-base leading-[1.8] text-foreground">
                    看板を付けたい場所の写真があると、金額をより正確にお出しできます。LINEなら、撮った写真をそのまま送れます。
                  </p>
                  <LineButton label="LINEで写真を送る" location="thanks" className="mt-4 min-h-[3.25rem] w-full sm:w-auto sm:px-9" />
                </div>

                <p className="mt-7 text-base text-foreground">
                  お急ぎの方は、お電話でどうぞ。
                  <TelLink location="thanks" className="ml-1 inline-flex items-center gap-1.5 text-lg font-black text-primary">
                    <Phone className="h-[18px] w-[18px] text-accent" aria-hidden="true" />
                    {SITE_CONTACT.telDisplay}
                  </TelLink>
                  （{SITE_CONTACT.hours.tel}）
                </p>

                <h2 className="mt-9 text-xl font-black text-primary">
                  <Jp>お返事を待つあいだに</Jp>
                </h2>
                <ul className="mt-3 divide-y divide-border border-y border-border">
                  {NEXT.map((n) => (
                    <li key={n.href}>
                      <Link href={n.href} className="group flex items-center justify-between gap-4 py-4 text-base font-bold text-primary">
                        <Jp>{n.label}</Jp>
                        <ArrowRight className="h-5 w-5 shrink-0 text-accent transition-transform group-hover:translate-x-1" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
