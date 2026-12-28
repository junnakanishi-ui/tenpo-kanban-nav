import { jp } from "@/components/site/jp"
import type { Heading } from "@/lib/markdown"

export function ArticleToc({ headings, className = "" }: { headings: Heading[]; className?: string }) {
  const h2s = headings.filter((h) => h.level === 2)
  if (h2s.length === 0) return null
  return (
    <nav aria-label="目次" className={`rounded-2xl bg-card p-5 ring-1 ring-border md:p-6 ${className}`}>
      <p className="text-lg font-black text-primary">目次</p>
      <ol className="mt-3 space-y-2.5">
        {h2s.map((h, i) => (
          <li key={h.id}>
            <a href={`#${h.id}`} className="flex gap-2.5 text-[15px] leading-[1.6] text-foreground hover:text-primary hover:underline hover:underline-offset-4 md:text-base">
              <span className="w-5 shrink-0 text-right font-black text-accent">{i + 1}</span>
              <span className="jp">{jp(h.text)}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  )
}
