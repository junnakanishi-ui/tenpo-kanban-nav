"use client"

import { WORK_CATEGORIES, type WorkCategory } from "@/data/sign-types/plate-sign"

type TabNavProps = {
  activeCategory: WorkCategory | "all"
  onCategoryChange: (category: WorkCategory | "all") => void
}

export function TabNav({ activeCategory, onCategoryChange }: TabNavProps) {
  return (
    <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 [scrollbar-width:none] md:mx-0 md:flex-wrap md:overflow-visible md:px-0 md:pb-0" role="group" aria-label="業種でしぼり込む">
      {WORK_CATEGORIES.map((category) => {
        const isActive = activeCategory === category.id
        return (
          <button
            key={category.id}
            type="button"
            aria-pressed={isActive}
            onClick={() => onCategoryChange(category.id)}
            className={`inline-flex min-h-12 shrink-0 items-center rounded-full border-2 px-5 text-base font-bold transition-colors ${
              isActive ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-primary hover:border-primary"
            }`}
          >
            {category.label}
          </button>
        )
      })}
    </div>
  )
}
