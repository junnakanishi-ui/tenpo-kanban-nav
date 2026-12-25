import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Check } from "lucide-react"
import type { LpChecklist, SignTypeLP } from "@/data/sign-types/lp-types"
import { INSTALLATION_FEES } from "@/data/installation-fees"
import { ROUTES } from "@/lib/routes"
import { SectionHeading } from "./section-heading"
import { Jp } from "@/components/site/jp"

function ChecklistCard({
  data,
  badge,
  badgeClassName,
}: {
  data: LpChecklist
  /** 写真の左上に載せるラベル */
  badge: string
  badgeClassName: string
}) {
  return (
    <div className="overflow-hidden rounded-2xl bg-card ring-1 ring-border">
      <div className="relative aspect-[16/10]">
        <Image src={data.image.src} alt={data.image.alt} fill className="object-cover" sizes="(min-width: 768px) 50vw, 100vw" />
        <span className={`absolute left-3 top-3 rounded-full px-3 py-1 text-[12px] font-black tracking-wider ${badgeClassName}`}>
          {badge}
        </span>
      </div>
      <div className="p-5 md:p-6">
        <h3 className="text-lg font-bold text-primary"><Jp>{data.title}</Jp></h3>
        <ul className="mt-4 space-y-2">
          {data.items.map((item) => (
            <li key={item} className="flex gap-2 text-sm leading-relaxed text-muted-foreground">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" strokeWidth={3} aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export function LpConstruction({ lp }: { lp: SignTypeLP }) {
  const { lead, diyOk, proRecommend, feeNotes } = lp.construction
  const fees = feeNotes ?? INSTALLATION_FEES

  return (
    <section id="installation" aria-labelledby="installation-heading" className="bg-background">
      <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
        <SectionHeading id="installation-heading" eyebrow="INSTALLATION" title="取付・施工について" lead={lead} />

        <div className="mt-10 grid gap-5 md:mt-12 md:grid-cols-2">
          <ChecklistCard data={diyOk} badge="DIY OK" badgeClassName="bg-accent text-accent-foreground" />
          <ChecklistCard data={proRecommend} badge="プロに相談" badgeClassName="bg-primary/90 text-primary-foreground backdrop-blur" />
        </div>

        <div className="mt-8 rounded-2xl bg-muted/60 p-5 ring-1 ring-border md:p-6">
          <h3 className="text-base font-black text-primary"><Jp>施工費の目安（全国対応）</Jp></h3>
          <dl className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {fees.map((f) => (
              <div key={f.label} className="rounded-xl bg-card px-4 py-3 ring-1 ring-border">
                <dt className="text-xs font-bold text-muted-foreground">{f.label}</dt>
                <dd className="mt-0.5 text-sm font-black text-primary">{f.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
            ※北海道から沖縄まで、各地の提携職人ネットワークで対応します。離島・遠方は別途交通費をご案内します。
          </p>
        </div>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href={`${ROUTES.contact}?st=${encodeURIComponent(lp.name)}&choice=${encodeURIComponent("製作＋施工")}`}
            className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm font-bold text-accent-foreground shadow-md shadow-accent/30 transition-transform hover:-translate-y-0.5"
          >
            取付・施工込みで相談する
            <ArrowRight className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
          </Link>
          <Link href={ROUTES.installation} className="text-sm font-bold text-primary hover:underline">
            全国施工サービスの詳細 →
          </Link>
        </div>
      </div>
    </section>
  )
}
