type Props = {
  id: string
  eyebrow: string
  title: string
  lead?: string
  dark?: boolean
}

export function SectionHeading({ id, eyebrow, title, lead, dark }: Props) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <p className="text-sm font-bold tracking-widest text-accent">{eyebrow}</p>
      <h2
        id={id}
        className={`mt-3 text-balance text-2xl font-black md:text-4xl ${dark ? "text-primary-foreground" : "text-primary"}`}
      >
        {title}
      </h2>
      {lead && (
        <p className={`mt-4 text-pretty leading-relaxed ${dark ? "text-primary-foreground/70" : "text-muted-foreground"}`}>
          {lead}
        </p>
      )}
    </div>
  )
}
