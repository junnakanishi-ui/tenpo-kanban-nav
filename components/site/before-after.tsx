import Image from "next/image"
import { cn } from "@/lib/utils"

type Img = { src: string; alt: string }

type BeforeAfterProps = {
  before: Img
  after: Img
  beforeLabel?: string
  afterLabel?: string
  className?: string
}

/** ビフォー・アフターを2枚並べて見せる */
export function BeforeAfter({ before, after, beforeLabel = "取り付け前", afterLabel = "取り付け後", className }: BeforeAfterProps) {
  return (
    <div className={cn("grid grid-cols-2 gap-2 sm:gap-3", className)}>
      {[
        { img: before, label: beforeLabel, tone: "bg-black/70" },
        { img: after, label: afterLabel, tone: "bg-accent text-accent-foreground" },
      ].map((x) => (
        <figure key={x.label} className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-muted ring-1 ring-border">
          <Image src={x.img.src} alt={x.img.alt} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
          <figcaption className={cn("absolute left-3 top-3 rounded-full px-3 py-1 text-sm font-black text-white", x.tone)}>
            {x.label}
          </figcaption>
        </figure>
      ))}
    </div>
  )
}
