import { SiteHeader } from "@/components/site/site-header"
import { Hero } from "@/components/site/hero"
import { SignDresserSection } from "@/components/explain/sign-dresser-section"
import { SignTypes } from "@/components/site/sign-types"
import { StartHere } from "@/components/site/start-here"
import { PriceMenu } from "@/components/site/price-menu"
import { Industries } from "@/components/site/industries"
import { ServiceTypes } from "@/components/site/service-types"
import { PhotoGuide } from "@/components/site/photo-guide"
import { FirstQuestions } from "@/components/site/first-questions"
import { CommonMistakes } from "@/components/site/common-mistakes"
import { MaintenanceTeaser } from "@/components/site/maintenance-teaser"
import { WhyUs } from "@/components/site/why-us"
import { GuideTeaser } from "@/components/site/guide-teaser"
import { EcBand } from "@/components/site/ec-band"
import { ContactChannels } from "@/components/site/contact-channels"
import { SiteFooter } from "@/components/site/site-footer"

/**
 * トップページ。はじめて看板を頼む人が、上から読むだけで
 * 「付けるとどう変わる → 何がある → 迷ったら → いくら → 似た店 → 頼み方 → 送り方 → 疑問」と進めるように並べている。
 */
export default function Page() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main>
        <Hero />
        <SignDresserSection
          title="看板を付けると、お店はこう変わります"
          lead="ボタンで看板を選ぶと、同じお店の写真が変わります。値段の目安と、届くまでの日数もその場でわかります。"
          location="home"
        />
        <SignTypes />
        <StartHere />
        <PriceMenu />
        <Industries />
        <ServiceTypes />
        <PhotoGuide />
        <FirstQuestions
          only={["price", "small", "lead-time", "undecided", "design", "rental", "permit", "diy", "area", "old-sign", "payment", "estimate-only"]}
        />
        <CommonMistakes />
        <MaintenanceTeaser />
        <WhyUs />
        <EcBand />
        <GuideTeaser />
        <ContactChannels location="home" />
      </main>
      <SiteFooter />
    </div>
  )
}
