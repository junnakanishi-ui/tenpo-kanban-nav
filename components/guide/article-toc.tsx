import type { Heading } from "@/lib/markdown"

export function ArticleToc({ headings, className = "" }: { headings: Heading[]; className?: string }) {
  const h2s = headings.filter((h) => h.level === 2)
  if (h2s.length === 0) return null
  return (
    <nav aria-label="目次" className={`rounded-2xl bg-card p-5 ring-1 ring-border ${className}`}>
      <p className="text-xs font-bold tracking-widest text-accent">INDEX</p>
      <p className="mt-1 text-sm font-black text-primary">この記事の目次</p>
      <ol className="mt-3 space-y-1.5">
        {h2s.map((h, i) => (
          <li key={h.id}>
            <a href={`#${h.id}`} className="flex gap-2 text-sm leading-snug text-foreground/80 hover:text-primary">
              <span className="w-5 shrink-0 font-black text-accent">{String(i + 1).padStart(2, "0")}</span>
              <span>{h.text}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  )
}
