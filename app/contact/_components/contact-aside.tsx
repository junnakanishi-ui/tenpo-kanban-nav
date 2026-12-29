import Image from "next/image"
import { Phone } from "lucide-react"
import { SITE_CONTACT } from "@/data/site-contact"
import { DRESS_SET } from "@/data/sign-explain"
import { LineButton } from "@/components/site/line-button"
import { TelLink } from "@/components/site/tel-link"
import { Jp } from "@/components/site/jp"

const STEPS = [
  { title: "内容を読んで、お調べします", desc: "写真や大きさから、合いそうな看板を考えます。" },
  { title: "おすすめと金額の目安が届く", desc: "翌営業日までに、メールかお電話でお返事します。" },
  { title: "気に入ったら、次へ", desc: "大きさやデザインを決めて、正式なお見積もりに進みます。ここまで無料です。" },
]

/** 問い合わせフォームの横（スマホでは下）に置く、送ったあとの流れと、フォーム以外の窓口 */
export function ContactAside() {
  return (
    <aside aria-label="送ったあとの流れと、ほかの相談方法" className="space-y-5 lg:sticky lg:top-24">
      <div className="overflow-hidden rounded-2xl bg-card ring-1 ring-border">
        <div className="relative aspect-[16/9] bg-muted">
          <Image src={DRESS_SET.day.src} alt={DRESS_SET.day.alt} fill sizes="(min-width: 1024px) 380px, 94vw" className="object-cover" />
        </div>
        <div className="p-5 md:p-6">
          <h2 className="text-xl font-black text-primary">
            <Jp>送ったあとは、こう進みます</Jp>
          </h2>
          <ol className="mt-4 space-y-4">
            {STEPS.map((s, i) => (
              <li key={s.title} className="flex gap-3.5">
                <span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent text-base font-black text-accent-foreground">
                  {i + 1}
                </span>
                <div>
                  <p className="text-[1.0625rem] font-black leading-snug text-primary">
                    <Jp>{s.title}</Jp>
                  </p>
                  <p className="mt-1 text-base leading-[1.7] text-foreground">{s.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <div className="rounded-2xl bg-card p-5 ring-1 ring-border md:p-6">
        <h2 className="text-xl font-black text-primary">
          <Jp>書くのが面倒なら、こちらでも</Jp>
        </h2>
        <LineButton label="LINEで写真を送る" location="contact-aside" className="mt-4 min-h-[3.25rem] w-full" />
        <TelLink
          location="contact-aside"
          ariaLabel={`電話で相談する ${SITE_CONTACT.telDisplay}`}
          className="mt-3 flex min-h-[3.25rem] items-center justify-center gap-2 rounded-full bg-card text-xl font-black text-primary ring-1 ring-primary/30 transition-colors hover:bg-secondary"
        >
          <Phone className="h-5 w-5 text-accent" aria-hidden="true" />
          {SITE_CONTACT.telDisplay}
        </TelLink>
        <p className="mt-2 text-center text-[15px] text-foreground">電話受付は{SITE_CONTACT.hours.tel}</p>
      </div>
    </aside>
  )
}
