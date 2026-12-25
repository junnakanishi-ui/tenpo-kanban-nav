import { PageHero } from "@/components/site/page-hero"
import { HeroCollage } from "@/components/site/hero-collage"
import { SITE_CONTACT } from "@/data/site-contact"
import { ROUTES } from "@/lib/routes"

/** トップページのヒーロー */
export function Hero() {
  return (
    <PageHero
      eyebrow="STORE SIGNAGE"
      kicker="店舗看板の製作・全国施工"
      title={"お店に合う看板が、\nはじめてでもすぐわかる。"}
      lead="看板の種類・価格・付け方を、はじめての方にもわかりやすく整理しました。製作のみも全国の施工込みも、写真1枚から無料でご相談いただけます。"
      media={
        <HeroCollage
          main={{
            src: "/images/hero/hero-storefront-main.jpg",
            alt: "カフェの店舗外観に設置されたファサード看板の提案例",
            label: "店舗正面の看板",
          }}
          subs={[
            { src: "/images/hero/hero-dimensional-letter.jpg", alt: "サロンの壁面に設置された立体文字看板の提案例", label: "立体文字" },
            { src: "/images/hero/hero-promotion-sign.jpg", alt: "飲食店の店頭に掲げられた店頭幕の提案例", label: "店頭幕・スタンド" },
          ]}
        />
      }
      badges={["製作のみも大歓迎", "全国どこでも施工", "写真1枚から相談OK"]}
      facts={[
        { label: "対応エリア", value: "全国47都道府県" },
        { label: "お見積もりの目安", value: SITE_CONTACT.hours.estimate },
        { label: "対応している看板", value: "11種類以上" },
      ]}
      primary={{ label: "無料で見積もり・相談する", href: ROUTES.contact }}
      tertiary={[
        { label: "30秒で看板診断", href: ROUTES.diagnosis },
        { label: "料金の目安を見る", href: ROUTES.price },
      ]}
      wideText
      background="hero-gradient"
      location="home"
    />
  )
}
