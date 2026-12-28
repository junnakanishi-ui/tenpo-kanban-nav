import Image from "next/image"
import Link from "@/components/site/link"
import { ArrowRight } from "lucide-react"
import { signTypes, type SignType } from "@/data/signTypes"
import { getPriceRow } from "@/data/price-guide"
import { ROUTES } from "@/lib/routes"
import { visualOr } from "@/lib/visual"
import { Jp } from "@/components/site/jp"
import { SectionHeading } from "@/components/site/section-heading"

/** 看板の種類。スマホは2列の写真タイル、PCは3列で説明つき */
export function SignTypes() {
  return (
    <section id="sign-types" aria-labelledby="sign-types-heading" className="scroll-mt-20 bg-secondary">
      <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
        <SectionHeading
          id="sign-types-heading"
          title="お店の看板は、12種類"
          lead="気になる写真を押すと、どんな看板か、いくらか、どう付けるかを見られます。値段は製作だけを頼んだときの目安です。"
          action={
            <Link href={ROUTES.signTypes} className="inline-flex min-h-11 items-center gap-1.5 text-base font-bold text-primary underline underline-offset-4 hover:text-accent">
              用途や予算でしぼり込む
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          }
        />
        <ul className="mt-8 grid grid-cols-2 gap-x-3 gap-y-6 md:mt-10 md:grid-cols-3 md:gap-x-6 md:gap-y-10">
          {signTypes.map((s) => (
            <li key={s.slug}>
              <SignTile sign={s} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function SignTile({ sign }: { sign: SignType }) {
  const img = visualOr(`hero-${sign.slug}`, { src: sign.img, alt: sign.alt })
  const price = getPriceRow(sign.slug)
  return (
    <Link href={sign.href} className="group block">
      <span className="relative block aspect-square overflow-hidden rounded-2xl bg-muted sm:aspect-[4/3] md:rounded-3xl">
        <Image
          src={img.src}
          alt={img.alt}
          fill
          sizes="(min-width: 1280px) 390px, (min-width: 768px) 32vw, 46vw"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
        />
      </span>
      <span className="mt-3 block md:mt-4">
        <span className="block text-[1.0625rem] font-black leading-snug text-primary group-hover:underline group-hover:underline-offset-4 md:text-xl">
          <Jp>{sign.name}</Jp>
        </span>
        {price && <span className="mt-1 block text-base font-black text-accent md:text-lg">{price.from}</span>}
        <span className="mt-2 hidden text-base leading-[1.8] text-foreground md:block">{sign.desc}</span>
      </span>
    </Link>
  )
}
