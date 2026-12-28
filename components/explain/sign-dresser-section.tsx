import { SectionHeading } from "@/components/site/section-heading"
import { SignDresser } from "@/components/explain/sign-dresser"
import { dresserItems } from "@/components/explain/dresser-items"

type Props = {
  id?: string
  title: string
  lead?: string
  /** 出す看板を絞る（省略時は全部） */
  only?: string[]
  initial?: string
  location: string
  className?: string
}

/** 看板の着せ替えの区画。並べる看板は components/explain/dresser-items.ts */
export function SignDresserSection({ id = "dresser", title, lead, only, initial = "plate-sign", location, className = "bg-background" }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className={`scroll-mt-20 ${className}`}>
      <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-20">
        <SectionHeading id={`${id}-heading`} title={title} lead={lead} />
        <div className="mt-7 md:mt-9">
          <SignDresser items={dresserItems(only)} initial={initial} location={location} />
        </div>
      </div>
    </section>
  )
}
