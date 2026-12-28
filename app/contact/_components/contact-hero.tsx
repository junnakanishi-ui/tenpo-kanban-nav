import { PageHero } from "@/components/site/page-hero"

export function ContactHero() {
  return (
    <PageHero
      title="無料見積もり・ご相談フォーム"
      titleMin={1.25}
      lead={
        <>
          書くのは1〜2分。必ず入れていただくのは、お名前・メール・都道府県の3つだけです。
          <strong className="font-bold text-primary">翌営業日まで</strong>
          に、合う看板と金額の目安をお返しします。
        </>
      }
      breadcrumbs={[{ label: "お問い合わせ・無料見積もり" }]}
      badges={["見積もり・相談は無料", "1枚だけでも歓迎", "まだ決まっていなくてもOK"]}
      primary={null}
      lineLabel=""
      location="contact"
    />
  )
}
