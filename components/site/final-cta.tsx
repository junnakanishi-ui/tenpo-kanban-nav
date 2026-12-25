import Image from "next/image"
import { ArrowRight, Calculator, Camera } from "lucide-react"
import { visual } from "@/lib/visual"
import { Jp } from "@/components/site/jp"

export function FinalCta() {
  const photo = visual("home-final-cta")
  return (
    <section id="final-cta" aria-labelledby="final-cta-heading">
      <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-20">
        <div className="relative overflow-hidden rounded-[2rem] bg-primary px-6 py-12 text-primary-foreground md:px-12 md:py-16 lg:px-14 lg:py-16">
          <div
            aria-hidden="true"
            className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-accent/30 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-sub/20 blur-3xl"
          />
          <div className="relative grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <p className="eyebrow">GET STARTED</p>
              <h2
                id="final-cta-heading"
                className="mt-3 text-balance text-3xl font-black leading-tight md:text-5xl lg:text-[42px]"
              >
                <Jp>まずは30秒の看板診断から、
                <br className="hidden md:block" />
                はじめませんか？</Jp>
              </h2>
              <p className="mt-5 text-pretty text-base leading-relaxed opacity-90 md:text-lg">
                業種と設置場所をお選びいただくだけで、あなたのお店にぴったりの看板候補と概算価格がわかります。
                診断・お見積もりはすべて無料、しつこい営業はいたしません。
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a
                  href="/diagnosis"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-bold text-accent-foreground shadow-lg transition-transform hover:scale-[1.02] md:text-base"
                >
                  30秒で看板診断する
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="/price"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-background/10 px-6 py-3.5 text-sm font-bold text-primary-foreground backdrop-blur-sm ring-1 ring-primary-foreground/30 hover:bg-background/20 md:text-base"
                >
                  <Calculator className="h-4 w-4" aria-hidden="true" />
                  概算価格を確認する
                </a>
                <a
                  href="/service/photo-consult"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-background px-6 py-3.5 text-sm font-bold text-primary hover:scale-[1.02] md:text-base"
                >
                  <Camera className="h-4 w-4" aria-hidden="true" />
                  写真を送って相談する
                </a>
              </div>
            </div>
            <figure className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-primary-foreground/10 ring-1 ring-primary-foreground/15 lg:col-span-5">
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent px-5 pb-4 pt-12 text-sm font-bold text-white">
                看板が付くと、お店の「はじまり」が通りに伝わります。
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  )
}
