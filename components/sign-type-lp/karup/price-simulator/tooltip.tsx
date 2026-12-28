"use client"

import { useState } from "react"
import { HelpCircle } from "lucide-react"

type TooltipProps = {
  label: string
}

export function Tooltip({ label }: TooltipProps) {
  const [open, setOpen] = useState(false)

  return (
    <span className="relative inline-flex">
      {/* 選択肢の <button> の中に置かれるため、button の入れ子にならないよう span で実装する */}
      <span
        role="button"
        tabIndex={0}
        aria-label="補足説明"
        aria-expanded={open}
        className="inline-flex h-5 w-5 cursor-pointer items-center justify-center rounded-full text-muted-foreground transition hover:bg-muted hover:text-primary"
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        onClick={(e) => {
          e.stopPropagation()
          setOpen((v) => !v)
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault()
            e.stopPropagation()
            setOpen((v) => !v)
          }
        }}
      >
        <HelpCircle className="h-4 w-4" />
      </span>
      {open && (
        <span
          role="tooltip"
          className="absolute left-1/2 top-7 z-20 w-64 -translate-x-1/2 rounded-md bg-primary px-3 py-2 text-sm leading-relaxed text-primary-foreground shadow-lg"
        >
          {label}
        </span>
      )}
    </span>
  )
}
