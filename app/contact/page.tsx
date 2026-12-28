import type { Metadata } from 'next'
import { SiteHeader } from '@/components/site/site-header'
import { SiteFooter } from '@/components/site/site-footer'
import { ContactForm } from '@/components/contact/contact-form'
import { ContactHero } from './_components/contact-hero'
import { ContactAside } from './_components/contact-aside'
import { FirstQuestions } from '@/components/site/first-questions'
import { pageMetadata } from '@/lib/seo'
import { ROUTES } from '@/lib/routes'
import {
  decodeAcrylicParams,
  decodeKarupParams,
  decodeStainlessParams,
  decodeSimulatorParams,
  decodeGenericParams,
  inquiryTypeFromChoice,
} from '@/lib/simulator-params'
import type { ContactFormValues } from '@/types/contact'

export const metadata: Metadata = pageMetadata({
  title: 'お問い合わせ・無料見積もり｜店舗看板ナビ',
  description:
    '店舗看板の無料見積もり・ご相談はこちら。製作のみ・製作＋施工どちらも全国対応。お店の写真を添付して送るだけで、翌営業日までに合う看板と金額の目安をお返しします。LINEでの写真相談も受付中。',
  path: ROUTES.contact,
  noindex: true,
})

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}) {
  const sp = await searchParams
  const stRaw = sp['st']
  const stVal = Array.isArray(stRaw) ? stRaw[0] : stRaw
  const simulatorData =
    stVal === 'アクリル看板'
      ? decodeAcrylicParams(sp)
      : stVal === 'カルプ文字'
        ? decodeKarupParams(sp)
        : stVal === 'ステンレス切文字'
          ? decodeStainlessParams(sp)
          : (decodeSimulatorParams(sp) ?? decodeGenericParams(sp))

  // st / choice だけのリンク（業種ページ・サービスページのCTA）は
  // 看板の種類とご希望をプリセットするだけで、シミュレーター結果カードは出さない
  const hasDetail =
    !!simulatorData &&
    Object.entries(simulatorData).some(
      ([key, value]) => value !== undefined && key !== 'signType' && key !== 'choice'
    )

  const defaultValues: Partial<ContactFormValues> | undefined = simulatorData
    ? {
        signType: simulatorData.signType,
        inquiryType: inquiryTypeFromChoice(simulatorData.choice),
        ...(hasDetail ? { simulatorData } : {}),
      }
    : undefined

  return (
    <>
      <SiteHeader />
      <main>
        <ContactHero />
        <section aria-label="入力フォーム" className="bg-muted/50">
          <div className="mx-auto grid max-w-content gap-8 px-4 py-8 md:px-6 md:py-14 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-8">
              <ContactForm defaultValues={defaultValues} />
            </div>
            <div className="lg:col-span-4">
              <ContactAside />
            </div>
          </div>
        </section>
        <FirstQuestions
          title="送る前に、気になること"
          only={["estimate-only", "undecided", "measure", "small", "price", "lead-time", "design", "payment"]}
          location="contact"
          className="bg-background"
        />
      </main>
      <SiteFooter />
    </>
  )
}
