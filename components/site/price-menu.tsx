import Image from "next/image"
import Link from "@/components/site/link"
import { ArrowRight } from "lucide-react"
import { PRICE_ROWS } from "@/data/price-guide"
import { signTypes } from "@/data/signTypes"
import { ROUTES, signTypePath } from "@/lib/routes"
import { Jp } from "@/components/site/jp"
import { SplitSection } from "@/components/site/section-heading"
import { CtaLink } from "@/components/site/cta-link"

/** 看板の値段を、お品書きのように1枚で見せる区画 */
export function PriceMenu({ location = "home" }: { location?: string }) {
  return (
    <section id="price-menu" aria-labelledby="price-menu-heading" className="scroll-mt-20 bg-secondary">
      <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
        <SplitSection
          id="price-menu-heading"
          title="看板の値段、ざっくりこのくらい"
          lead="製作だけなら数千円から。取り付けまで頼んでも、4万円台から始められます。大きさと付ける場所で変わるので、正確な金額は写真を見てお出しします。"
          aside={
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <CtaLink
                href={ROUTES.contact}
                location={`price-menu:${location}`}
                className="inline-flex min-h-[3.25rem] items-center justify-center gap-2 rounded-full bg-accent px-6 text-base font-bold text-accent-foreground shadow-md shadow-accent/30 transition-transform hover:-translate-y-0.5"
              >
                うちの店ならいくらか聞く
                <ArrowRight className="h-[18px] w-[18px]" strokeWidth={2.5} aria-hidden="true" />
              </CtaLink>
              <Link
                href={ROUTES.price}
                className="inline-flex min-h-[3.25rem] items-center justify-center gap-2 rounded-full bg-card px-6 text-base font-bold text-primary ring-1 ring-primary/25 transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                自分で試算してみる
              </Link>
            </div>
          }
        >
          <ul className="overflow-hidden rounded-2xl bg-card ring-1 ring-border md:rounded-3xl">
            {PRICE_ROWS.map((r) => {
              const photo = signTypes.find((s) => s.slug === r.slug)
              return (
              <li key={r.slug} className="border-b border-border last:border-b-0">
                <Link
                  href={signTypePath(r.slug)}
                  className="group grid grid-cols-[5.5rem_minmax(0,1fr)] items-center gap-x-4 px-3 py-3 transition-colors hover:bg-secondary/60 sm:grid-cols-[7rem_minmax(0,1fr)_auto] md:px-4"
                >
                  <span className="relative row-span-2 block aspect-[4/3] overflow-hidden rounded-xl bg-muted sm:row-span-1">
                    {photo && <Image src={photo.img} alt={photo.alt} fill sizes="112px" className="object-cover" />}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[1.0625rem] font-black leading-snug text-primary group-hover:underline group-hover:underline-offset-4 md:text-lg">
                      <Jp>{r.name}</Jp>
                    </span>
                    <span className="hidden text-sm text-foreground sm:block">{r.note}</span>
                  </span>
                  <span className="col-start-2 mt-1 flex flex-wrap gap-x-5 gap-y-0.5 sm:col-start-3 sm:mt-0 sm:grid sm:grid-cols-[8.5rem_8.5rem] sm:gap-3 sm:text-right">
                    <span className="block">
                      <span className="mr-1.5 text-sm text-foreground sm:mr-0 sm:block">製作だけ</span>
                      <span className="text-base font-black text-primary md:text-lg">{r.from}</span>
                    </span>
                    <span className="block">
                      <span className="mr-1.5 text-sm text-foreground sm:mr-0 sm:block">取り付けまで</span>
                      <span className="text-base font-black text-primary md:text-lg">{r.fromTotal ?? "工事不要"}</span>
                    </span>
                  </span>
                </Link>
              </li>
              )
            })}
          </ul>
          <p className="mt-4 text-sm leading-relaxed text-foreground">
            税込の目安です。カルプ文字・ステンレス切文字・チャンネル文字は、高さ20cmの文字を6つ並べた場合の金額です。
          </p>
        </SplitSection>
      </div>
    </section>
  )
}
