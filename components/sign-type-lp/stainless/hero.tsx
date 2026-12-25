import { PageHero } from "@/components/site/page-hero"
import { PRICE_ROWS } from "@/data/price-guide"
import { ROUTES } from "@/lib/routes"

const price = PRICE_ROWS.find((r) => r.slug === "stainless-letter")

export function Hero() {
  return (
    <PageHero
      eyebrow="STAINLESS LETTER"
      kicker="ステンレス切文字看板"
      title={"金属の質感が生む、\nワンランク上の高級感。"}
      lead="SUS304のステンレス切文字を、ヘアライン・鏡面・塗装・チタンゴールドから選べます。デザイン・製作から全国の取付施工まで対応します。"
      intro="屋外の店舗ファサード・社名サインとしての耐久性と重厚感に加え、オフィスやショールームの内装ロゴ掲示など、屋内の装飾サインとしても人気です。SUS304製のヘアライン・鏡面・塗装・チタンゴールドから選べ、デザイン・製作から全国の取付施工まで対応します。"
      breadcrumbs={[{ label: "看板の種類", href: ROUTES.signTypes }, { label: "ステンレス切文字" }]}
      image={{
        src: "/images/sign-types/stainless-letter/hero.jpg",
        alt: "モダンな建物ファサードに取り付けられたヘアライン仕上げのステンレス切文字看板。金属の質感が高級感を演出する店舗サインの事例",
      }}
      facts={[
        { label: "価格目安（製作のみ）", value: price?.production ?? "46,860円〜（6文字・H200）" },
        { label: "施工込みの目安", value: price?.withInstall ?? "約8.5万円〜" },
        { label: "納期目安", value: price?.leadTime ?? "2〜3週間" },
      ]}
      primary={{ label: "30秒で概算価格を見る", href: "#simulator" }}
      tertiary={{ label: "無料で見積もりを依頼する", href: `${ROUTES.contact}?st=${encodeURIComponent("ステンレス切文字")}` }}
      location="lp-hero:stainless-letter"
    />
  )
}
