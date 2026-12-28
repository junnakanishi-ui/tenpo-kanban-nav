import type { Metadata } from "next"
import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { Breadcrumbs } from "@/components/site/breadcrumbs"
import { pageMetadata } from "@/lib/seo"
import { COMPANY_NAME } from "@/data/company"
import { SITE_CONTACT } from "@/data/site-contact"
import { Jp } from "@/components/site/jp"

export const metadata: Metadata = pageMetadata({
  title: "プライバシーポリシー｜店舗看板ナビ",
  description:
    "店舗看板ナビ（運営：株式会社トレード）における個人情報の取り扱い方針です。お問い合わせフォーム・LINE・電話でお預かりした情報の利用目的と管理方法を定めています。",
  path: "/privacy",
  noindex: true,
})

const SECTIONS: { title: string; body: string[] }[] = [
  {
    title: "1. 個人情報の定義",
    body: [
      "本ポリシーにおける個人情報とは、お名前、メールアドレス、電話番号、住所、店舗名・法人名、お送りいただいた写真・デザインデータなど、特定の個人または事業者を識別できる情報を指します。",
    ],
  },
  {
    title: "2. 取得する情報と取得方法",
    body: [
      "お問い合わせフォーム、公式LINE、お電話、メールを通じて、お客様ご自身にご入力・ご提供いただいた情報を取得します。",
      "お問い合わせフォームに添付いただいた写真は、ご提案とお見積もりのために使用します。フォームの送信時には、ご相談内容をより正しく理解するため、最初にご覧になったページと、当サイトに来られた経路（検索・広告など）をあわせて記録します。",
      "また、サービス向上のため、アクセス解析ツールによりCookie等を用いた閲覧情報（閲覧ページ、滞在時間、流入元など）を統計的に取得することがあります。これらの情報から個人を特定することはありません。",
    ],
  },
  {
    title: "3. 利用目的",
    body: [
      "お見積もり・ご提案・ご質問への回答など、お問い合わせへの対応のため。",
      "看板の製作・配送・施工のご契約およびその履行、アフターフォローのため。",
      "当社および当社グループが提供する看板関連サービスのご案内のため。",
      "サイトの改善および統計データの作成のため。",
    ],
  },
  {
    title: "4. 第三者への提供",
    body: [
      "次の場合を除き、ご本人の同意なく個人情報を第三者に提供することはありません。",
      "・施工・配送の実施に必要な範囲で、当社グループ会社および協力施工店・運送会社に共有する場合",
      "・法令に基づき開示が求められた場合",
    ],
  },
  {
    title: "5. 安全管理",
    body: [
      "取得した個人情報は、不正アクセス・紛失・漏えい等を防止するため、適切な安全管理措置を講じて管理します。",
    ],
  },
  {
    title: "6. 開示・訂正・削除のご請求",
    body: [
      "ご本人から個人情報の開示・訂正・利用停止・削除のご請求があった場合は、ご本人であることを確認のうえ、合理的な範囲で速やかに対応します。",
    ],
  },
  {
    title: "7. お問い合わせ窓口",
    body: [
      `${COMPANY_NAME}　店舗看板ナビ運営事務局`,
      `電話：${SITE_CONTACT.telDisplay}（${SITE_CONTACT.hours.tel}）`,
      "お問い合わせフォーム：https://www.tenpo-kanban-navi.com/contact",
    ],
  },
  {
    title: "8. 本ポリシーの変更",
    body: [
      "本ポリシーの内容は、法令の改正やサービス内容の変更に応じて、予告なく改定することがあります。改定後の内容は本ページに掲載した時点で効力を生じます。",
    ],
  },
]

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main>
        <section className="bg-background">
          <div className="mx-auto max-w-3xl px-4 py-10 md:px-6 md:py-14">
            <Breadcrumbs items={[{ label: "プライバシーポリシー" }]} className="mb-6" />
            <h1 className="text-2xl font-black text-primary md:text-4xl"><Jp>プライバシーポリシー</Jp></h1>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              {COMPANY_NAME}（以下「当社」）は、当社が運営する「店舗看板ナビ」においてお客様からお預かりする個人情報について、以下のとおり取り扱います。
            </p>
            <div className="mt-10 space-y-8">
              {SECTIONS.map((s) => (
                <section key={s.title}>
                  <h2 className="text-lg font-bold text-primary"><Jp>{s.title}</Jp></h2>
                  <div className="mt-2 space-y-2 text-sm leading-relaxed text-foreground">
                    {s.body.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                </section>
              ))}
            </div>
            <p className="mt-10 text-sm text-muted-foreground">制定日：2025年4月1日</p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
