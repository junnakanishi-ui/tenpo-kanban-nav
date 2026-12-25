import Image from "next/image"
import { ArrowRight, ExternalLink } from "lucide-react"
import type { SegmentCardData } from "@/data/sign-types/plate-sign"
import { Jp } from "@/components/site/jp"

type SegmentCardProps = {
  segment: SegmentCardData
  /** その看板の実例写真 */
  image: { src: string; alt: string }
}

export function SegmentCard({ segment, image }: SegmentCardProps) {
  const baseClasses =
    "flex flex-col overflow-hidden rounded-2xl border-[1.5px] transition-all"
  const featuredClasses = segment.isFeatured
    ? "border-primary bg-secondary/50 shadow-md"
    : "border-border bg-card hover:border-primary/50"

  return (
    <article className={`${baseClasses} ${featuredClasses}`}>
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover"
        />
        <span
          className={`absolute left-3 top-3 rounded-full px-3 py-1 text-[12px] font-bold tracking-wider ${
            segment.isFeatured
              ? "bg-accent text-accent-foreground"
              : "bg-primary/85 text-primary-foreground backdrop-blur"
          }`}
        >
          {segment.tagLabel}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5 md:p-6">
        <h3 className="mb-1.5 text-lg font-black leading-tight text-primary md:text-xl">
          <Jp>{segment.title}</Jp>
        </h3>
        <p
          className={`mb-4 text-sm font-bold ${
            segment.isFeatured ? "text-primary" : "text-muted-foreground"
          }`}
        >
          {segment.signName}
        </p>

        <ul className="mb-4 flex-1 space-y-1.5">
          {segment.features.map((feature, i) => (
            <li
              key={i}
              className="relative pl-5 text-sm leading-relaxed text-muted-foreground"
            >
              <span className="absolute left-0 font-black text-accent">✓</span>
              {feature}
            </li>
          ))}
        </ul>

        <div className="mb-3 flex items-baseline gap-1.5 border-t border-dashed border-border pt-3">
          <span className="text-xs text-muted-foreground">価格</span>
          <span className="text-xl font-black text-primary md:text-2xl">
            {segment.priceLabel}
          </span>
        </div>

        {segment.isFeatured ? (
          <div className="text-sm font-bold text-accent">{segment.ctaLabel}</div>
        ) : segment.ctaHref ? (
          <a
            href={segment.ctaHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-1 rounded-md border border-border px-3 py-2 text-sm font-bold text-primary transition-colors hover:border-primary hover:bg-secondary"
          >
            <span>{segment.ctaLabel}</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        ) : (
          <span className="inline-flex items-center gap-1 text-sm font-bold text-primary">
            <span>{segment.ctaLabel}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        )}
      </div>
    </article>
  )
}
