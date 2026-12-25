import type { SignTypeLP } from "@/data/sign-types/lp-types"
import { PageHero } from "@/components/site/page-hero"
import { ROUTES } from "@/lib/routes"

export function LpHero({ lp }: { lp: SignTypeLP }) {
  const primaryHref = lp.estimate ? "#estimate" : lp.priceTable ? "#price" : "#price-examples"
  const contactHref = `${ROUTES.contact}?st=${encodeURIComponent(lp.name)}`

  return (
    <PageHero
      eyebrow={lp.nameEn}
      kicker={lp.name}
      title={lp.hero.title}
      lead={lp.hero.summary}
      intro={lp.hero.subtitle}
      breadcrumbs={[{ label: "看板の種類", href: ROUTES.signTypes }, { label: lp.name }]}
      image={lp.hero.image}
      badges={lp.hero.badges}
      facts={lp.hero.facts}
      primary={{ label: lp.estimate ? "30秒で概算価格を見る" : "価格の目安を見る", href: primaryHref }}
      lineLabel="LINEで写真を送って相談"
      tertiary={{ label: "無料で見積もりを依頼する", href: contactHref }}
      location={`lp-hero:${lp.slug}`}
    />
  )
}
