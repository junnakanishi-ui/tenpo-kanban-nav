import { Jp, jp } from "@/components/site/jp"

type Props = {
  id: string
  eyebrow: string
  title: string
  lead?: string
  dark?: boolean
}

/** セクションの見出し（英字ラベル＋大見出し＋短い説明）。文節の途中では改行しない */
export function SectionHeading({ id, eyebrow, title, lead, dark }: Props) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id} className={`mt-3 text-2xl font-black md:text-4xl ${dark ? "text-primary-foreground" : "text-primary"}`}>
        <Jp>{title}</Jp>
      </h2>
      {lead && (
        <p className={`jp mt-5 text-base [text-wrap:pretty] md:text-[17px] ${dark ? "text-primary-foreground/90" : "text-foreground"}`}>
          {jp(lead)}
        </p>
      )}
    </div>
  )
}
