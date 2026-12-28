import Image from "next/image"

type Shot = { src: string; alt: string; label?: string }

function Label({ children }: { children: string }) {
  return (
    <figcaption className="absolute left-3 top-3 rounded-full bg-card/95 px-3 py-1 text-xs font-bold text-primary shadow-sm">
      {children}
    </figcaption>
  )
}

/** ヒーロー用の写真3枚組（大きい1枚＋下に2枚）。事例を複数見せたいページで使う */
export function HeroCollage({ main, subs }: { main: Shot; subs: [Shot, Shot] }) {
  return (
    <div className="grid grid-cols-2 gap-3 md:gap-4">
      <figure className="relative col-span-2 aspect-[16/10] overflow-hidden rounded-3xl bg-muted shadow-xl shadow-primary/10">
        <Image src={main.src} alt={main.alt} fill preload fetchPriority="high" sizes="(min-width: 1024px) 600px, 100vw" className="object-cover" />
        {main.label && <Label>{main.label}</Label>}
      </figure>
      {subs.map((s) => (
        <figure key={s.src} className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-muted shadow-lg shadow-primary/10">
          <Image src={s.src} alt={s.alt} fill sizes="(min-width: 1024px) 300px, 50vw" className="object-cover" />
          {s.label && <Label>{s.label}</Label>}
        </figure>
      ))}
    </div>
  )
}
