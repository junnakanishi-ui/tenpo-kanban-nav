"use client"

import { useMemo, useState } from "react"
import { Plus } from "lucide-react"
import { PLATE_SIGN_WORK_EXAMPLES, type WorkCategory } from "@/data/sign-types/plate-sign"
import { SectionHeading } from "@/components/site/section-heading"
import { TabNav } from "./tab-nav"
import { WorkCard } from "./work-card"

/** 最初に見せる枚数。先頭の2枚を大きく、残りを3列で並べる */
const FIRST = 8

export function WorksGallery() {
  const [activeCategory, setActiveCategory] = useState<WorkCategory | "all">("all")
  const [showAll, setShowAll] = useState(false)

  const works = useMemo(
    () => (activeCategory === "all" ? PLATE_SIGN_WORK_EXAMPLES : PLATE_SIGN_WORK_EXAMPLES.filter((w) => w.category === activeCategory)),
    [activeCategory],
  )
  const shown = showAll ? works : works.slice(0, FIRST)

  return (
    <section id="works" aria-labelledby="works-heading" className="scroll-mt-20 bg-secondary">
      <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
        <SectionHeading
          id="works-heading"
          title="こんなプレート看板、どうですか？"
          lead="業種でしぼって、自分のお店に近い雰囲気を探せます。気に入ったものがあれば「この感じで」と伝えていただくだけで大丈夫です。"
        />
        <div className="mt-7 md:mt-9">
          <TabNav
            activeCategory={activeCategory}
            onCategoryChange={(c) => {
              setActiveCategory(c)
              setShowAll(false)
            }}
          />
        </div>
        <ul className={`mt-6 gap-y-8 md:mt-8 md:gap-y-10 ${works.length === 2 || works.length === 4 ? "cards-2 max-sm:grid-cols-2" : "mosaic"}`}>
          {shown.map((work) => (
            <WorkCard key={work.id} work={work} />
          ))}
        </ul>
        {works.length > shown.length && (
          <button
            type="button"
            onClick={() => setShowAll(true)}
            className="mt-9 inline-flex min-h-[3.25rem] items-center justify-center gap-2 rounded-full border-2 border-primary bg-card px-7 text-base font-bold text-primary transition-colors hover:bg-primary hover:text-primary-foreground max-sm:w-full"
          >
            <Plus className="h-5 w-5" aria-hidden="true" />
            ほかの看板も見る（あと{works.length - shown.length}枚）
          </button>
        )}
      </div>
    </section>
  )
}
