import { PageHero } from "@/components/site/page-hero"
import { ACRYLIC_HERO } from "@/data/sign-types/acrylic-sign"
import { PRICE_ROWS } from "@/data/price-guide"
import { ROUTES } from "@/lib/routes"

const price = PRICE_ROWS.find((r) => r.slug === "acrylic-sign")

export function Hero() {
  return (
    <PageHero
      eyebrow={ACRYLIC_HERO.label}
      kicker="アクリル看板"
      title={ACRYLIC_HERO.title}
      lead={ACRYLIC_HERO.summary}
      intro={ACRYLIC_HERO.subtitle}
      breadcrumbs={[{ label: "看板の種類", href: ROUTES.signTypes }, { label: "アクリル看板" }]}
      image={ACRYLIC_HERO.heroImage}
      facts={[
        { label: "価格目安（製作のみ）", value: price?.production ?? "約1.5万円〜" },
        { label: "施工込みの目安", value: price?.withInstall ?? "約5万円〜" },
        { label: "納期目安", value: price?.leadTime ?? "10〜14営業日" },
      ]}
      primary={{ label: "30秒で概算価格を見る", href: "#simulator" }}
      tertiary={{ label: "無料で見積もりを依頼する", href: `${ROUTES.contact}?st=${encodeURIComponent("アクリル看板")}` }}
      location="lp-hero:acrylic-sign"
    />
  )
}
