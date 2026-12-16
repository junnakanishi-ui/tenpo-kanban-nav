import Link from "next/link"
import { PhotoCard } from "@/components/site/photo-card"
import { ROUTES } from "@/lib/routes"
import { visual, type VisualSlotId } from "@/lib/visual"

const ITEMS: { img: VisualSlotId; title: string; desc: string; href: string }[] = [
  { img: "home-more-design", title: "看板デザイン制作", desc: "デザイン費5,500円〜。設置写真への合成イメージで確認。", href: ROUTES.design },
  { img: "home-more-inspection", title: "看板の点検", desc: "落下事故と条例違反を防ぐ安全点検。報告書作成も。", href: ROUTES.inspection },
  { img: "home-more-repair", title: "修理・LED交換", desc: "点かない・色あせ・剥がれ。他社製の看板もOK。", href: ROUTES.repair },
  { img: "home-more-removal", title: "看板の撤去", desc: "閉店・移転・原状回復。処分と補修まで一式で。", href: ROUTES.removal },
]

/** トップページ：新設以外のサービス（デザイン・点検・修理・撤去）への導線 */
export function MaintenanceTeaser() {
  return (
    <section aria-labelledby="maint-heading" className="bg-background">
      <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold tracking-wider text-accent">MORE SERVICES</p>
          <h2 id="maint-heading" className="mt-3 text-balance text-2xl font-black text-primary md:text-4xl">
            デザインから点検・修理・撤去まで、全国対応
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-foreground/70">
            新しい看板だけでなく、今ある看板のお困りごとも。窓口はひとつ、47都道府県どこでも伺います。
          </p>
        </div>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ITEMS.map((it) => (
            <li key={it.href} className="flex">
              <PhotoCard
                image={visual(it.img)}
                title={it.title}
                href={it.href}
                className="w-full"
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
              >
                {it.desc}
              </PhotoCard>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-center text-sm text-muted-foreground">
          お住まいの地域の対応状況は
          <Link href={ROUTES.area} className="mx-1 font-bold text-primary underline decoration-accent underline-offset-4">
            対応エリア一覧
          </Link>
          からご確認ください。
        </p>
      </div>
    </section>
  )
}
