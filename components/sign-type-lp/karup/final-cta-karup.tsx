import { KARUP_FINAL_CTA } from "@/data/sign-types/karup-letter"
import { ContactChannels } from "@/components/site/contact-channels"

export function FinalCtaKarup() {
  return <ContactChannels title={KARUP_FINAL_CTA.title} subtitle={KARUP_FINAL_CTA.subtitle} location="lp:karup-letter" st="カルプ文字" />
}
