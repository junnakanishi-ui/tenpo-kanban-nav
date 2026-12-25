import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, Camera, CheckCircle2, MessageCircle, Phone } from "lucide-react"
import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { SITE_CONTACT } from "@/data/site-contact"
import { pageMetadata } from "@/lib/seo"
import { ROUTES } from "@/lib/routes"
import { ThanksTracker } from "./thanks-tracker"
import { Jp } from "@/components/site/jp"

export const metadata: Metadata = pageMetadata({
  title: "送信完了｜店舗看板ナビ",
  description: "お問い合わせありがとうございます。担当者より翌営業日までにご連絡いたします。",
  path: ROUTES.contactThanks,
  noindex: true,
})

export default function ContactThanksPage() {
  return (
    <div className="min-h-screen bg-background">
      <ThanksTracker />
      <SiteHeader />
      <main>
        <section className="bg-muted/30">
          <div className="mx-auto max-w-3xl px-4 py-14 md:px-6 md:py-20">
            <div className="rounded-3xl bg-card p-8 text-center ring-1 ring-border md:p-12">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-accent/15">
                <CheckCircle2 className="h-9 w-9 text-accent" aria-hidden="true" />
              </div>
              <p className="mt-6 eyebrow">THANK YOU</p>
              <h1 className="mt-2 text-2xl font-black text-primary md:text-3xl"><Jp>送信が完了しました</Jp></h1>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                お問い合わせありがとうございます。内容を確認のうえ、担当者より
                <strong className="font-bold text-primary">翌営業日まで</strong>
                にご連絡いたします。
                <br />
                ご入力いただいたメールアドレス宛に自動返信メールをお送りしました。届かない場合は迷惑メールフォルダをご確認ください。
              </p>

              <div className="mt-8 rounded-2xl bg-secondary p-5 text-left md:p-6">
                <p className="flex items-center gap-2 text-sm font-bold text-primary">
                  <Camera className="h-4 w-4 text-accent" aria-hidden="true" />
                  お見積もりを早く・正確にするために
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  設置予定の場所の写真（正面・設置面のアップ・周辺の様子）があると、現地調査なしで概算をお出しできる場合が多くなります。
                  写真は公式LINEから送るのがいちばん簡単です。
                </p>
                <a
                  href={SITE_CONTACT.lineUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#06C755] px-5 py-3 text-sm font-bold text-white hover:bg-[#05a847]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  LINEで写真を送る
                </a>
              </div>

              <p className="mt-8 text-sm text-muted-foreground">
                お急ぎの場合はお電話でも承ります。
                <a href={SITE_CONTACT.telHref} className="ml-1 inline-flex items-center gap-1 font-bold text-primary">
                  <Phone className="h-4 w-4 text-accent" aria-hidden="true" />
                  {SITE_CONTACT.telDisplay}
                </a>
                <span className="ml-1 text-xs">（{SITE_CONTACT.hours.tel}）</span>
              </p>

              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Link
                  href={ROUTES.signTypes}
                  className="inline-flex items-center gap-1.5 rounded-full bg-card px-6 py-3 text-sm font-bold text-primary ring-1 ring-border hover:bg-background"
                >
                  他の看板も見てみる
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link href="/" className="text-sm font-bold text-primary hover:underline">
                  トップページへ戻る
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
