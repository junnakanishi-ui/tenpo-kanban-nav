import { PageHero } from "@/components/site/page-hero"
import { HeroCollage } from "@/components/site/hero-collage"
import { PRICE_ROWS } from "@/data/price-guide"
import { ROUTES } from "@/lib/routes"

const price = PRICE_ROWS.find((r) => r.slug === "plate-sign")

/** プレート看板LPのヒーロー */
export function Hero() {
  return (
    <PageHero
      eyebrow="PLATE SIGN"
      kicker="アルミ複合板プレート看板"
      title={"業界トップクラスの\n価格に挑戦中！"}
      lead="店舗看板・会社看板・案内看板の定番、アルミ複合板のプレート看板。デザイン・製作から全国の施工まで一気通貫で、製作のみのご注文も歓迎です。"
      breadcrumbs={[{ label: "看板の種類", href: ROUTES.signTypes }, { label: "プレート看板" }]}
      media={
        <HeroCollage
          main={{
            src: "/images/sign-types/plate-sign/hero/hero-04-salon.jpg",
            alt: "hair atelier Tsumugiの横長プレート看板。美容室のファサードに設置",
            label: "美容室",
          }}
          subs={[
            {
              src: "/images/sign-types/plate-sign/hero/hero-06-dental.jpg",
              alt: "さくら歯科クリニックのプレート看板。淡いブルーと桜マーク",
              label: "クリニック",
            },
            {
              src: "/images/sign-types/plate-sign/hero/hero-03-ramen.jpg",
              alt: "らーめん 鶏白湯 ことぶきのプレート看板。赤枠の中に毛筆風文字",
              label: "飲食店",
            },
          ]}
        />
      }
      facts={[
        { label: "価格目安（製作のみ）", value: price?.production ?? "6,800円〜" },
        { label: "製作実績", value: "年間7,000件以上" },
        { label: "デザイン実績", value: "年間2,000件以上" },
      ]}
      primary={{ label: "30秒で概算価格を見る", href: "#simulator" }}
      tertiary={{ label: "無料で見積もりを依頼する", href: `${ROUTES.contact}?st=${encodeURIComponent("プレート看板")}` }}
      location="lp-hero:plate-sign"
    />
  )
}
