import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Camera, MessageCircle, Send, Sparkles, Mail } from "lucide-react"
import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { ContactChannels } from "@/components/site/contact-channels"
import { PageHero } from "@/components/site/page-hero"
import { PageCta } from "@/components/site/page-cta"
import { FaqSection, type FaqItem } from "@/components/site/faq-list"
import { LineButton } from "@/components/site/line-button"
import { SectionHeading } from "@/components/sign-type-lp/generic/section-heading"
import { JsonLd, serviceLd } from "@/components/seo/json-ld"
import { photoGuideTips } from "@/data/photoGuideTips"
import { SITE_CONTACT } from "@/data/site-contact"
import { pageMetadata } from "@/lib/seo"
import { ROUTES } from "@/lib/routes"

export const metadata: Metadata = pageMetadata({
  title: "写真を送るだけで看板の提案と概算が届く｜無料・翌営業日まで・LINEでOK｜店舗看板ナビ",
  description:
    "店舗の写真をスマホで撮ってLINEかフォームで送るだけ。看板の種類・サイズ・デザインのご提案と、製作費・施工費の概算を翌営業日までにお返しします。現地調査なし・費用無料。設置場所の写真に看板を合成した完成イメージでデザインを確認できます。",
  path: ROUTES.photoConsult,
  image: "/images/hero/hero-photo-consult.jpg",
  imageAlt: "スマートフォンで店舗の写真を撮って看板の相談をするイメージ",
})

const STEPS = [
  { icon: Camera, n: "01", title: "スマホで撮る", desc: "店舗の正面・設置したい場所・通りの様子を3枚。サイズは測らなくてもOKです。" },
  { icon: Send, n: "02", title: "LINEかフォームで送る", desc: "写真と「こんな看板にしたい」の一言を添えて送信。文言やロゴがあれば一緒に。" },
  { icon: Sparkles, n: "03", title: "提案と概算が届く", desc: "翌営業日までに、おすすめの看板・サイズ・デザインの方向性と概算金額をお返しします。" },
]

const YOU_GET = [
  { title: "おすすめの看板の種類とサイズ", desc: "建物・通り・業種に合わせて「この壁にはW1800のプレート看板」「2階ならφ600のLED突き出し」のように具体的にご提案。" },
  { title: "製作費＋施工費の概算", desc: "製作のみ・施工込みの両方の金額。高所作業車や申請の要否もこの時点でお伝えします。" },
  { title: "合成イメージでデザイン確認", desc: "ご注文前のデザイン案は、お送りいただいた写真に看板を合成した完成イメージでご確認いただけます。" },
  { title: "文言・レイアウトのアドバイス", desc: "「営業時間は入れた方がいい」「文字はこの大きさで」など、集客目線でのアドバイスも添えます。" },
]

const EXTRA = [
  { title: "おおよそのサイズ", desc: "メジャーで測れれば幅・高さを。無理なら写真にドアや窓が写っていれば推定できます。" },
  { title: "載せたい文言・ロゴ", desc: "店名・業種・営業時間・電話番号。ロゴデータ（AI・PDF・PNG）があれば添付を。" },
  { title: "好きな看板の写真", desc: "「こんな雰囲気で」という参考写真やお店のインスタ。当サイトの事例写真でもOK。" },
  { title: "予算感とオープン日", desc: "「5万円以内」「3月オープン」など。プランと納期を合わせてご提案します。" },
]

const FAQS: FaqItem[] = [
  {
    id: "free",
    question: "写真相談に費用はかかりますか？",
    answer: "無料です。ご提案と概算をご覧いただいたうえで、ご注文いただかなくても構いません。しつこい営業もしません。",
  },
  {
    id: "no-size",
    question: "サイズを測っていなくても相談できますか？",
    answer:
      "はい。写真にドア・窓・ブロックなど基準になるものが写っていれば、おおよそのサイズを推定して概算をお出しします。正式なお見積もりの前に、採寸のポイントをご案内します。",
  },
  {
    id: "line",
    question: "LINEで送るのとフォームで送るのは何が違いますか？",
    answer:
      "どちらも同じ担当者が対応します。スマホの写真をそのまま送れるLINEが手軽でおすすめです。フォームは詳しい内容を書いて送りたい方や、ギガファイル便でロゴデータなどを添付したい方に向いています。",
  },
  {
    id: "reply",
    question: "返信はいつ届きますか？",
    answer: "翌営業日までにお返しします。営業時間内（平日9:00〜18:00）のLINEは当日中にお答えすることがほとんどです。",
  },
  {
    id: "not-decided",
    question: "どんな看板がいいか全く決まっていません。",
    answer:
      "そのままご相談ください。写真と業種、ざっくりの予算がわかれば、こちらから「この場所ならこの看板」をご提案します。迷っている方は「30秒 看板診断」も参考にしてください。",
  },
  {
    id: "privacy",
    question: "送った写真はどう扱われますか？",
    answer:
      "お見積もりとご提案のためだけに使用し、第三者に提供することはありません。施工事例としてサイトに掲載する場合は、必ず事前にご了承をいただきます。",
  },
]

export default function PhotoConsultPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <JsonLd
        data={serviceLd({
          name: "写真を送って看板相談（無料）",
          description: metadata.description ?? "",
          path: ROUTES.photoConsult,
          image: "/images/hero/hero-photo-consult.jpg",
        })}
      />
      <main>
        <PageHero
          eyebrow="PHOTO CONSULT"
          title={"写真を送るだけで、\n看板の提案と概算が届く。"}
          lead="店舗の写真をスマホで撮って、LINEかフォームで送るだけ。おすすめの看板の種類・サイズと、製作費・施工費の概算を翌営業日までにお返しします。サイズを測っていなくても大丈夫、現地調査も不要です。"
          breadcrumbs={[{ label: "写真を送って相談" }]}
          image={{ src: "/images/hero/hero-photo-consult.jpg", alt: "スマートフォンで店舗の写真を撮って看板の相談をするイメージ" }}
          badges={["相談・概算 無料", "翌営業日までに返信", "サイズ未計測でもOK"]}
          primary={{ label: "フォームで写真を送る", href: ROUTES.contact }}
          lineLabel="LINEで写真を送る"
          location="photo-consult"
        />

        {/* 3ステップ */}
        <section aria-labelledby="steps-heading" className="bg-background">
          <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
            <SectionHeading id="steps-heading" eyebrow="3 STEPS" title="相談は3ステップ、所要時間は3分" />
            <ol className="mt-10 grid gap-5 md:mt-12 md:grid-cols-3">
              {STEPS.map((s) => (
                <li key={s.n} className="rounded-2xl bg-card p-6 ring-1 ring-border">
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary">
                      <s.icon className="h-6 w-6 text-primary" aria-hidden="true" />
                    </div>
                    <span className="text-3xl font-black text-accent">{s.n}</span>
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-primary">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 撮り方 */}
        <section id="how-to-shoot" aria-labelledby="shoot-heading" className="bg-muted/50">
          <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
            <SectionHeading
              id="shoot-heading"
              eyebrow="PHOTO GUIDE"
              title="この3枚があれば、ほぼ正確に概算できます"
              lead="スマホで十分です。明るい時間帯に、なるべく正面から撮ってください。"
            />
            <ol className="mt-10 grid gap-5 md:mt-12 md:grid-cols-3">
              {photoGuideTips.map((tip, i) => (
                <li key={tip.title} className="overflow-hidden rounded-2xl bg-card ring-1 ring-border">
                  <div className="relative aspect-[4/3] bg-muted">
                    <Image src={tip.img} alt={tip.alt} fill sizes="(min-width: 768px) 400px, 100vw" className="object-cover" />
                    <span className="absolute left-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-accent text-sm font-black text-accent-foreground shadow-md">{i + 1}</span>
                  </div>
                  <div className="p-5">
                    <h3 className="font-bold text-primary">{tip.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{tip.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-8 rounded-2xl bg-card p-6 ring-1 ring-border md:p-8">
              <p className="font-bold text-primary">あるとさらにスムーズ（なくてもOK）</p>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {EXTRA.map((e) => (
                  <li key={e.title} className="rounded-xl bg-muted/60 p-4">
                    <p className="text-sm font-bold text-primary">{e.title}</p>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{e.desc}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 届くもの */}
        <section aria-labelledby="get-heading" className="bg-background">
          <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
            <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-14">
              <div className="grid grid-cols-2 gap-3">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-muted">
                  <Image src="/images/sign-types/channel-letter/flow-design.jpg" alt="店舗写真に看板を合成したデザイン案" fill sizes="(min-width: 1024px) 300px, 50vw" className="object-cover" />
                </div>
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-muted">
                  <Image src="/images/sign-types/channel-letter/flow-ar.jpg" alt="スマートフォンで看板の完成イメージを確認する様子" fill sizes="(min-width: 1024px) 300px, 50vw" className="object-cover" />
                </div>
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-muted">
                  <Image src="/images/sign-types/storefront-banner/consult.jpg" alt="看板の相談をする担当者" fill sizes="(min-width: 1024px) 300px, 50vw" className="object-cover" />
                </div>
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-muted">
                  <Image src="/images/sign-types/window-sign/flow-consult.jpg" alt="図面を見ながら看板のサイズを検討する様子" fill sizes="(min-width: 1024px) 300px, 50vw" className="object-cover" />
                </div>
              </div>
              <div>
                <p className="text-sm font-bold tracking-widest text-accent">YOU GET</p>
                <h2 id="get-heading" className="mt-3 text-2xl font-black text-primary md:text-4xl">翌営業日までに届くもの</h2>
                <ul className="mt-6 space-y-3">
                  {YOU_GET.map((y) => (
                    <li key={y.title} className="rounded-2xl bg-card p-4 ring-1 ring-border">
                      <p className="font-bold text-primary">{y.title}</p>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{y.desc}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 送る方法 */}
        <section id="send" aria-labelledby="send-heading" className="bg-primary">
          <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
            <SectionHeading id="send-heading" eyebrow="SEND" title="写真を送る方法を選んでください" lead="どちらも同じ担当者が対応します。24時間受付。" dark />
            <div className="mx-auto mt-10 grid max-w-4xl gap-5 md:mt-12 md:grid-cols-2">
              <div className="rounded-3xl bg-card p-6 ring-1 ring-border md:p-8">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#06C755]/10">
                    <MessageCircle className="h-6 w-6 text-[#06C755]" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-black text-primary">LINEで送る（おすすめ）</h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  友だち追加して、写真と一言を送るだけ。スマホの写真をそのまま送れるので一番手軽です。やりとりもLINEで完結します。
                </p>
                <div className="mt-5">
                  <LineButton label="LINEで写真を送る" location="photo-consult-send" className="w-full" />
                </div>
                <p className="mt-2 text-center text-xs text-muted-foreground">{SITE_CONTACT.hours.lineForm}</p>
              </div>
              <div className="rounded-3xl bg-card p-6 ring-1 ring-border md:p-8">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-secondary">
                    <Mail className="h-6 w-6 text-primary" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-black text-primary">フォームで送る</h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  詳しい内容を書いて送りたい方に。写真やロゴデータはギガファイル便のURLを貼り付けて添付できます。メールでお返事します。
                </p>
                <Link
                  href={ROUTES.contact}
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-bold text-accent-foreground shadow-md shadow-accent/30 transition-transform hover:-translate-y-0.5"
                >
                  問い合わせフォームへ
                  <ArrowRight className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
                </Link>
                <p className="mt-2 text-center text-xs text-muted-foreground">所要時間 約2分・添付はギガファイル便URLで</p>
              </div>
            </div>
            <p className="mt-6 text-center text-sm text-primary-foreground/70">
              お電話でも承ります：{SITE_CONTACT.telDisplay}（{SITE_CONTACT.hours.tel}）
            </p>
          </div>
        </section>

        <FaqSection items={FAQS} lead="写真相談についてよく寄せられる質問にお答えします" />

        <PageCta
          title="まずは写真を1枚、送ってみてください。"
          subtitle="「何を作ればいいかわからない」段階で大丈夫です。写真と業種がわかれば、こちらからご提案します。"
          formLabel="フォームで写真を送る"
          lineLabel="LINEで写真を送る"
          location="photo-consult"
        />
        <ContactChannels />
      </main>
      <SiteFooter />
    </div>
  )
}
