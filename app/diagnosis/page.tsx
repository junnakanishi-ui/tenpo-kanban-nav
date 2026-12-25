import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { ContactChannels } from "@/components/site/contact-channels"
import { PageHero } from "@/components/site/page-hero"
import { PageCta } from "@/components/site/page-cta"
import { FaqSection, type FaqItem } from "@/components/site/faq-list"
import { SectionHeading } from "@/components/sign-type-lp/generic/section-heading"
import { DiagnosisQuiz } from "@/components/diagnosis/diagnosis-quiz"
import { industries } from "@/data/industries"
import { pageMetadata } from "@/lib/seo"
import { ROUTES, industryPath } from "@/lib/routes"

export const metadata: Metadata = pageMetadata({
  title: "30秒 看板診断｜設置場所・目的・予算からあなたのお店に合う看板がわかる｜店舗看板ナビ",
  description:
    "看板を付けたい場所・目的・予算の3つに答えるだけで、おすすめの店舗看板（プレート看板・突き出し看板・チャンネル文字・ウィンドウサイン・スタンド看板・店頭幕・のぼり・自立看板など）と価格目安がわかります。結果からそのまま無料見積もりへ。",
  path: ROUTES.diagnosis,
})

const FAQS: FaqItem[] = [
  { id: "accuracy", question: "診断結果はどのくらい当てになりますか？", answer: "設置場所・目的・予算から一般的に相性の良い看板を選んでいます。建物の形や通りの状況で最適解は変わるので、写真を送っていただければ具体的にご提案します。" },
  { id: "multiple", question: "複数の看板を組み合わせた方がいいですか？", answer: "多くの店舗では「壁面の店名看板＋通りからの視認性を上げる突き出し看板やスタンド看板」の組み合わせが効果的です。まとめてご依頼いただくとデザインのトーンが揃い、施工費も1回分で済みます。" },
  { id: "next", question: "診断のあとはどうすればいいですか？", answer: "「この結果で見積もりを依頼する」からフォームへ進むと、診断内容が自動で入ります。設置場所の写真を添えていただければ、翌営業日までに概算をお返しします。LINEで写真を送っていただいても構いません。" },
]

export default function DiagnosisPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main>
        <PageHero
          eyebrow="30 SEC DIAGNOSIS"
          title={"30秒 看板診断。\nお店に合う看板がわかる。"}
          lead="場所・目的・予算の3つに答えるだけ。合う看板の種類と価格の目安がその場でわかり、そのまま無料の見積もりへ進めます。"
          breadcrumbs={[{ label: "30秒 看板診断" }]}
          badges={["質問は3つだけ", "結果はその場で表示", "そのまま無料見積もりへ"]}
          primary={{ label: "診断をはじめる", href: "#diagnosis" }}
          location="diagnosis"
        />

        <section aria-labelledby="quiz-heading" className="bg-muted/50">
          <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
            <SectionHeading id="quiz-heading" eyebrow="QUESTIONS" title="3つの質問に答えてください" lead="迷ったら「いちばん近いもの」で大丈夫です。" />
            <div className="mt-10 md:mt-12">
              <DiagnosisQuiz />
            </div>
          </div>
        </section>

        <section aria-labelledby="industry-heading" className="bg-background">
          <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
            <SectionHeading id="industry-heading" eyebrow="BY INDUSTRY" title="業種から看板を選ぶ" lead="同じ業種のお店がどんな看板を組み合わせているか、業種別ページでご覧いただけます。" />
            <ul className="mt-10 grid grid-cols-2 gap-3 md:mt-12 md:grid-cols-3 md:gap-4">
              {industries.map((i) => (
                <li key={i.slug}>
                  <Link href={industryPath(i.slug)} className="flex items-center justify-between rounded-2xl bg-card p-4 text-sm font-bold text-primary ring-1 ring-border transition-colors hover:bg-secondary">
                    {i.name}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <FaqSection items={FAQS} lead="看板診断についてよく寄せられる質問" />

        <PageCta
          title="診断より確実なのは、写真を送ること。"
          subtitle="設置場所の写真と業種、予算感をお送りいただければ、翌営業日までに「この場所にはこの看板」を具体的にご提案します。"
          location="diagnosis"
        />
        <ContactChannels />
      </main>
      <SiteFooter />
    </div>
  )
}
