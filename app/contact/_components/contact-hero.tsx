import { PageHero } from "@/components/site/page-hero"

export function ContactHero() {
  return (
    <PageHero
      eyebrow="CONTACT"
      title="無料見積もり・ご相談フォーム"
      titleMin={1.25}
      lead={
        <>
          「どんな看板にするか決まっていない」「サイズがわからない」段階でも大丈夫です。わかる範囲でご記入いただければ、
          <strong className="font-bold text-primary">翌営業日まで</strong>
          に概算と最適なご提案をお返しします。
        </>
      }
      breadcrumbs={[{ label: "お問い合わせ・無料見積もり" }]}
      badges={["製作のみも大歓迎", "全国どこでも施工", "見積もり・相談は無料", "翌営業日までに返信"]}
      primary={null}
      lineLabel=""
      location="contact"
    />
  )
}
