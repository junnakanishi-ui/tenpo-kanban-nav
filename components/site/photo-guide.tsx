import Image from "next/image"
import Link from "@/components/site/link"
import { ArrowRight } from "lucide-react"
import { photoGuideTips } from "@/data/photoGuideTips"
import { ROUTES } from "@/lib/routes"
import { Jp } from "@/components/site/jp"
import { SectionHeading } from "@/components/site/section-heading"
import { LineButton } from "@/components/site/line-button"
import { ChatExample } from "@/components/explain/chat-example"

/** 写真を送るだけで相談できることを、やりとりの例と撮り方で見せる */
export function PhotoGuide() {
  return (
    <section id="photo-guide" aria-labelledby="photo-heading" className="scroll-mt-20 bg-background">
      <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-16">
          <div className="lg:col-span-7">
            <SectionHeading
              id="photo-heading"
              title="お店の写真を送るだけ。あとは待つだけ"
              lead="サイズがわからなくても、何を付けたいか決まっていなくても大丈夫。スマホで撮った写真があれば、合う看板と金額の目安を翌営業日までにお返しします。"
            />
            <h3 className="mt-9 text-xl font-black text-primary md:mt-11">
              <Jp>この3枚があると、話が早く進みます</Jp>
            </h3>
            <ol className="mt-4 divide-y divide-border border-y border-border">
              {photoGuideTips.map((tip, i) => (
                <li key={tip.title} className="grid grid-cols-[7.5rem_minmax(0,1fr)] items-center gap-4 py-4 sm:grid-cols-[13rem_minmax(0,1fr)] sm:gap-7">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-muted md:rounded-2xl">
                    <Image src={tip.img} alt={tip.alt} fill sizes="(min-width: 640px) 208px, 120px" className="object-cover" />
                  </div>
                  <div>
                    <p className="text-lg font-black leading-snug text-primary md:text-xl">
                      <Jp>{`${i + 1}. ${tip.title}`}</Jp>
                    </p>
                    <p className="mt-1.5 text-base leading-[1.75] text-foreground">{tip.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <LineButton label="LINEで写真を送る" location="photo-guide:home" className="min-h-[3.25rem] text-base" />
              <Link href={ROUTES.photoConsult} className="inline-flex min-h-11 items-center justify-center gap-1.5 text-base font-bold text-primary underline underline-offset-4 hover:text-accent sm:px-3">
                写真の撮り方をくわしく見る
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
          <ChatExample className="lg:col-span-5" />
        </div>
      </div>
    </section>
  )
}
