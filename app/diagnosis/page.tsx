import type { Metadata } from "next"
import Link from "@/components/site/link"
import { ArrowRight } from "lucide-react"
import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { PageHero } from "@/components/site/page-hero"
import { PageCta } from "@/components/site/page-cta"
import { FaqSection, type FaqItem } from "@/components/site/faq-list"
import { SectionHeading, SplitSection } from "@/components/site/section-heading"
import { Band } from "@/components/service/blocks"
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
          title={"30秒 看板診断。\nお店に合う看板がわかる。"}
          lead="場所・目的・予算の3つに答えるだけ。合う看板の種類と価格の目安がその場でわかり、そのまま無料の見積もりへ進めます。"
          breadcrumbs={[{ label: "30秒 看板診断" }]}
          badges={["質問は3つだけ", "結果はその場で表示", "そのまま無料見積もりへ"]}
          primary={{ label: "診断をはじめる", href: "#diagnosis" }}
          location="diagnosis"
        />

        <Band labelledBy="quiz-heading">
          <SectionHeading id="quiz-heading" title="3つ選ぶだけで、わかります" lead="まよったら、いちばん近いもので大丈夫です。" />
          <div className="mt-8 md:mt-10">
            <DiagnosisQuiz />
          </div>
        </Band>

        <Band labelledBy="industry-heading" tone="tint">
          <SplitSection id="industry-heading" title="業種から選びたい方へ" lead="同じ業種のお店が、どんな看板を組み合わせているかが見られます。">
            <ul className="grid gap-x-8 border-t border-border sm:grid-cols-2">
              {industries.map((i) => (
                <li key={i.slug} className="border-b border-border">
                  <Link href={industryPath(i.slug)} className="group flex min-h-14 items-center justify-between gap-3 text-[17px] font-bold text-primary">
                    <span className="group-hover:underline group-hover:underline-offset-4">{i.name}</span>
                    <ArrowRight className="h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </SplitSection>
        </Band>

        <FaqSection items={FAQS} title="看板診断の、よくあるご質問" location="diagnosis-faq" />

        <PageCta
          title="診断より確実なのは、写真を送ること。"
          subtitle="設置場所の写真と業種、予算感をお送りいただければ、翌営業日までに「この場所にはこの看板」を具体的にご提案します。"
          location="diagnosis"
        />
      </main>
      <SiteFooter />
    </div>
  )
}
