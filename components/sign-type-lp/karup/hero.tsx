import { PageHero } from "@/components/site/page-hero"
import { KARUP_HERO } from "@/data/sign-types/karup-letter"
import { PRICE_ROWS } from "@/data/price-guide"
import { ROUTES } from "@/lib/routes"

const price = PRICE_ROWS.find((r) => r.slug === "karup-letter")

export function Hero() {
  return (
    <PageHero
      eyebrow={KARUP_HERO.label}
      kicker="カルプ文字"
      title={KARUP_HERO.title}
      lead={KARUP_HERO.summary}
      intro={KARUP_HERO.subtitle}
      breadcrumbs={[{ label: "看板の種類", href: ROUTES.signTypes }, { label: "カルプ文字" }]}
      image={KARUP_HERO.heroImage}
      facts={[
        { label: "価格目安（製作のみ）", value: price?.production ?? "39,160円〜（6文字・H200）" },
        { label: "施工込みの目安", value: price?.withInstall ?? "約7.8万円〜" },
        { label: "納期目安", value: price?.leadTime ?? "10〜14営業日" },
      ]}
      primary={{ label: "30秒で概算価格を見る", href: "#simulator" }}
      tertiary={{ label: "無料で見積もりを依頼する", href: `${ROUTES.contact}?st=${encodeURIComponent("カルプ文字")}` }}
      location="lp-hero:karup-letter"
    />
  )
}
