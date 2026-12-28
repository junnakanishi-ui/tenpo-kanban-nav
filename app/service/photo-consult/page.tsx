import type { Metadata } from "next"
import Image from "next/image"
import { SITE_CONTACT } from "@/data/site-contact"
import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { PageHero } from "@/components/site/page-hero"
import { PageCta } from "@/components/site/page-cta"
import { FaqSection, type FaqItem } from "@/components/site/faq-list"
import { SectionHeading } from "@/components/site/section-heading"
import { PhotoColumns } from "@/components/sign-type-lp/blocks"
import { Band, RuledColumns } from "@/components/service/blocks"
import { ChatExample } from "@/components/explain/chat-example"
import { JsonLd, serviceLd } from "@/components/seo/json-ld"
import { photoGuideTips } from "@/data/photoGuideTips"
import { pageMetadata } from "@/lib/seo"
import { ROUTES } from "@/lib/routes"
import { visual } from "@/lib/visual"
import { Jp } from "@/components/site/jp"
import { withCommonFaqs } from "@/data/common-faqs"

export const metadata: Metadata = pageMetadata({
  title: "写真を送るだけで看板の提案と概算が届く｜無料・翌営業日まで・LINEでOK｜店舗看板ナビ",
  description:
    "店舗の写真をスマホで撮ってLINEかフォームで送るだけ。看板の種類・サイズ・デザインのご提案と、製作費・施工費の概算を翌営業日までにお返しします。現地調査なし・費用無料。設置場所の写真に看板を合成した完成イメージでデザインを確認できます。",
  path: ROUTES.photoConsult,
  image: "/images/hero/hero-photo-consult.jpg",
  imageAlt: "スマートフォンで店舗の写真を撮って看板の相談をするイメージ",
})

const STEPS = [
  { n: "01", title: "スマホで撮る", desc: "店舗の正面・設置したい場所・通りの様子を3枚。サイズは測らなくてもOKです。", img: { src: "/images/sign-types/plate-sign/preparation/scene-01-photo-place.jpg", alt: "スマートフォンで店舗の外観を撮影する手元" } },
  { n: "02", title: "LINEかフォームで送る", desc: "写真と「こんな看板にしたい」の一言を添えて送信。文言やロゴがあれば一緒に。", img: { src: "/images/sign-types/plate-sign/preparation/scene-03-design-memo.jpg", alt: "参考にしたい看板の写真と、「こんな看板にしたい」を書いたメモ" } },
  { n: "03", title: "提案と概算が届く", desc: "翌営業日までに、おすすめの看板・サイズ・デザインの方向性と概算金額をお返しします。", img: visual("photoconsult-step-proposal") },
]

const YOU_GET = [
  { title: "おすすめの看板の種類とサイズ", desc: "建物・通り・業種に合わせて「この壁には幅180cmのプレート看板」「2階なら直径60cmのLED突き出し」のように具体的にご提案。" },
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
      "どちらも同じ担当者が対応します。どちらでも写真を送れます。スマホの写真をそのまま送れるLINEがいちばん手軽です。フォームは、くわしい内容を書いて送りたい方や、メールで返事がほしい方に向いています。写真は5枚まで付けられます。",
  },
  {
    id: "reply",
    question: "返信はいつ届きますか？",
    answer: `翌営業日までにお返しします。営業時間内（${SITE_CONTACT.hours.tel}）のLINEは当日中にお答えすることがほとんどです。`,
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
          title={"写真を送るだけで、\n看板の提案と概算が届く。"}
          lead="店舗の写真をスマホで撮って、LINEかフォームで送るだけ。おすすめの看板と、製作費・施工費の概算を翌営業日までにお返しします。"
          intro="店舗の写真をスマホで撮って、LINEかフォームで送るだけ。おすすめの看板の種類・サイズと、製作費・施工費の概算を翌営業日までにお返しします。サイズを測っていなくても大丈夫、現地調査も不要です。"
          breadcrumbs={[{ label: "写真を送って相談" }]}
          image={{ src: "/images/hero/hero-photo-consult.jpg", alt: "スマートフォンで店舗の写真を撮って看板の相談をするイメージ" }}
          badges={["相談・概算 無料", "翌営業日までに返信", "サイズ未計測でもOK"]}
          primary={{ label: "フォームで写真を送る", href: ROUTES.contact }}
          lineLabel="LINEで写真を送る"
          location="photo-consult"
        />

        {/* やりとりの例 */}
        <Band labelledBy="steps-heading">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
            <div className="lg:col-span-7">
              <SectionHeading id="steps-heading" title="写真1枚と、ひとことで大丈夫です" lead="「ここに付けたい」「だいたいいくら？」だけで通じます。看板の種類や大きさは、こちらからご提案します。" />
              <ol className="mt-7 space-y-6 md:mt-9 md:space-y-7">
                {STEPS.map((s, i) => (
                  <li key={s.n} className="grid grid-cols-[7rem_minmax(0,1fr)] items-start gap-4 sm:grid-cols-[13rem_minmax(0,1fr)] sm:gap-6">
                    <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-muted md:rounded-2xl">
                      <Image src={s.img.src} alt={s.img.alt} fill sizes="(min-width: 640px) 208px, 112px" className="object-cover" />
                    </div>
                    <div>
                      <h3 className="flex items-start gap-2.5 text-lg font-black leading-snug text-primary md:text-xl">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent text-lg leading-none tracking-normal text-accent-foreground">{i + 1}</span>
                        <span className="pt-0.5">
                          <Jp>{s.title}</Jp>
                        </span>
                      </h3>
                      <p className="mt-2 text-base leading-[1.8] text-foreground">{s.desc}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <ChatExample className="mx-auto w-full max-w-md lg:col-span-5" />
          </div>
        </Band>

        {/* 撮り方 */}
        <Band id="how-to-shoot" labelledBy="shoot-heading" tone="tint">
          <SectionHeading id="shoot-heading" title="この3枚があると、金額がほぼ決まります" lead="スマホで十分です。明るい時間に、なるべく正面から撮ってください。1枚しかなくても送っていただいて大丈夫です。" />
          <PhotoColumns className="mt-8 md:mt-10" items={photoGuideTips.map((t, i) => ({ id: t.title, title: t.title, badge: `${i + 1}枚目`, text: t.desc, image: { src: t.img, alt: t.alt } }))} />
          <div className="mt-12 md:mt-16">
            <h3 className="text-[1.375rem] font-black leading-snug text-primary md:text-[1.75rem]">
              <Jp>あるともっと早いもの（なくても大丈夫）</Jp>
            </h3>
            <RuledColumns className="mt-6" groups={EXTRA.map((e) => ({ title: e.title, text: e.desc }))} />
          </div>
        </Band>

        {/* 届くもの */}
        <Band labelledBy="get-heading">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-14">
            <div className="lg:sticky lg:top-28 lg:col-span-6">
              <div className="relative aspect-[3/2] overflow-hidden rounded-2xl bg-muted md:rounded-3xl">
                <Image src="/images/sign-types/channel-letter/flow-ar.jpg" alt="お店の写真に看板をはめ込んだ、できあがりの画像を見ているところ" fill sizes="(min-width: 1280px) 600px, (min-width: 1024px) 48vw, 94vw" className="object-cover" />
              </div>
            </div>
            <div className="lg:col-span-6">
              <h2 id="get-heading" className="text-[1.625rem] font-black leading-[1.4] text-primary md:text-[2rem]">
                <Jp>翌営業日までに、ここまでお返しします</Jp>
              </h2>
              <ul className="mt-5 divide-y divide-border border-y border-border">
                {YOU_GET.map((y) => (
                  <li key={y.title} className="py-5">
                    <h3 className="text-lg font-black leading-snug text-primary md:text-xl">
                      <Jp>{y.title}</Jp>
                    </h3>
                    <p className="mt-1.5 text-base leading-[1.85] text-foreground">{y.desc}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Band>

        <FaqSection items={withCommonFaqs(FAQS, ["design", "rental", "payment"])} title="写真での相談、よくあるご質問" location="photo-consult-faq" className="bg-secondary" />

        <PageCta
          title="まずは写真を1枚、送ってみてください。"
          subtitle="「何を作ればいいかわからない」段階で大丈夫です。写真と業種がわかれば、こちらからご提案します。"
          location="photo-consult"
        />
      </main>
      <SiteFooter />
    </div>
  )
}
