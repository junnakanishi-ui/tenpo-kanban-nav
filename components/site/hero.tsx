import { PageHero } from "@/components/site/page-hero"
import { HeroCollage } from "@/components/site/hero-collage"
import { ROUTES } from "@/lib/routes"

/** トップページのヒーロー */
export function Hero() {
  return (
    <PageHero
      kicker="店舗看板の製作・全国施工"
      title={"お店に合う看板が、\nはじめてでもすぐわかる。"}
      lead="どんな看板があって、いくらで、どう付けるのか。写真で見くらべながら選べます。1枚だけの製作も、取り付けまでも、お店の写真1枚から無料でご相談ください。"
      media={
        <HeroCollage
          main={{
            src: "/images/hero/hero-storefront-main.jpg",
            alt: "カフェの店舗外観に設置された正面看板",
            label: "お店の正面の看板",
          }}
          subs={[
            { src: "/images/hero/hero-dimensional-letter.jpg", alt: "サロンの壁面に設置された立体文字の看板", label: "立体文字" },
            { src: "/images/hero/hero-promotion-sign.jpg", alt: "飲食店の店頭に掲げられた店頭幕とスタンド看板", label: "店頭幕・スタンド" },
          ]}
        />
      }
      badges={["1枚だけでも歓迎", "全国どこでも取り付け", "写真1枚で相談OK"]}
      facts={[
        { label: "製作だけなら", value: "6,800円〜（プレート看板）" },
        { label: "見積もり・相談", value: "無料（翌営業日までに返信）" },
        { label: "取り付け", value: "全国47都道府県" },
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
