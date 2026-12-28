import Link from "@/components/site/link"
import { ArrowRight } from "lucide-react"
import { AnatomyFigure, SpecStrip } from "@/components/explain/anatomy"
import { DayNight } from "@/components/explain/day-night"
import { SignDresser } from "@/components/explain/sign-dresser"
import { dresserItems } from "@/components/explain/dresser-items"
import { SignMap } from "@/components/explain/sign-map"
import { ColorSamples } from "@/components/guide/color-samples"
import { FontSamples } from "@/components/guide/font-samples"
import { PairFigure } from "@/components/guide/pair-figure"
import { SpotFigure } from "@/components/guide/spot-figure"
import { getAnatomy, getDressSign } from "@/data/sign-explain"
import { signTypePath } from "@/lib/routes"
import type { FigureName } from "@/lib/markdown"

/**
 * 記事の本文に差し込む図。本文に次の行を書くと、その場所に出る。
 * [[map]] … お店のどこに、いくらの看板が付くか
 * [[look:slug]] … 同じ店に付けた、昼と夜の見え方
 * [[anatomy:slug]] … 各部の名前と仕様
 * [[colors]] … 背景の色×文字の色の見本
 * [[fonts]] … 書体の見本（立体文字の写真）
 * [[dresser]] / [[dresser:slug,slug]] / [[dresser:slug,slug:night]] … 看板の着せ替え
 * [[spots:名前]] … 1枚の絵の上に番号を置いて、どこに何が付くか（data/article-figures.ts）
 * [[pair:名前]] … 2枚を並べて見くらべる（data/article-figures.ts）
 */
export function ArticleFigure({ name, slugs, night, location }: { name: FigureName; slugs: string[]; night: boolean; location: string }) {
  if (name === "map") return <SignMap className="my-10" />
  if (name === "colors") return <ColorSamples />
  if (name === "fonts") return <FontSamples />
  if (name === "spots") return <SpotFigure name={slugs[0]} />
  if (name === "pair") return <PairFigure name={slugs[0]} />
  if (name === "look") {
    return (
      <div className="mt-6">
        <DayNight slug={slugs[0]} withText={false} sizes="(min-width: 1024px) 375px, (min-width: 768px) 46vw, 82vw" />
      </div>
    )
  }
  if (name === "dresser") {
    return (
      <div className="my-10">
        <SignDresser items={dresserItems(slugs.length > 0 ? slugs : undefined)} initial={slugs[0] ?? "set"} location={location} startNight={night} />
      </div>
    )
  }
  const data = getAnatomy(slugs[0])
  if (!data) return null
  return (
    <div className="my-10">
      <AnatomyFigure data={data} />
      <div className="mt-6">
        <SpecStrip specs={data.specs} />
      </div>
      <Link href={signTypePath(data.slug)} className="mt-4 inline-flex min-h-11 items-center gap-1.5 text-base font-bold text-primary underline underline-offset-4 hover:text-accent">
        {getDressSign(data.slug)?.name}の価格とデザイン例を見る
        <ArrowRight className="h-[18px] w-[18px]" aria-hidden="true" />
      </Link>
    </div>
  )
}
