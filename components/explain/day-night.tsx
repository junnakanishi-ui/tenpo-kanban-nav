import Image from "next/image"
import { dressImage, getDressSign } from "@/data/sign-explain"

/** 同じ店に付けた看板の、昼と夜の見え方。スマホは横にずらして見る */
export function DayNight({ slug, withText = true, sizes }: { slug: string; withText?: boolean; sizes?: string }) {
  const d = getDressSign(slug)
  if (!d) return null
  const shots = [
    { time: "昼", src: dressImage(slug, "day"), alt: d.alt, text: d.what },
    { time: "夜", src: dressImage(slug, "night"), alt: d.altNight, text: d.night },
  ]
  return (
    <ul className={`swipe grid gap-5 md:grid-cols-2 ${withText ? "md:gap-7" : "md:gap-4"}`}>
      {shots.map((s) => (
        <li key={s.time}>
          <figure>
            <div className={`relative aspect-[4/3] overflow-hidden rounded-2xl bg-muted ${withText ? "md:rounded-3xl" : ""}`}>
              <Image src={s.src} alt={s.alt} fill sizes={sizes ?? "(min-width: 1024px) 590px, (min-width: 640px) 50vw, 82vw"} className="object-cover" />
              {!withText && <TimeBadge time={s.time} className="absolute left-3 top-3 shadow-lg" />}
            </div>
            {withText && (
              <figcaption className="mt-4 flex gap-3">
                <TimeBadge time={s.time} className="mt-0.5" />
                <span className="text-base leading-[1.8] text-foreground">{s.text}</span>
              </figcaption>
            )}
          </figure>
        </li>
      ))}
    </ul>
  )
}

function TimeBadge({ time, className = "" }: { time: string; className?: string }) {
  return (
    <span
      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-base font-black tracking-normal ${
        time === "昼" ? "bg-accent text-accent-foreground" : "bg-primary text-primary-foreground"
      } ${className}`.trim()}
    >
      {time}
    </span>
  )
}
