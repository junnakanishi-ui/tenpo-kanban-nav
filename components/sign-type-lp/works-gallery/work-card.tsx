import Image from "next/image"
import type { WorkExample } from "@/data/sign-types/plate-sign"
import { Jp } from "@/components/site/jp"

export function WorkCard({ work }: { work: WorkExample }) {
  return (
    <li className="group">
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-muted md:rounded-2xl">
        <Image
          src={work.imagePath}
          alt={work.imageAlt}
          fill
          sizes="(min-width: 1280px) 590px, (min-width: 768px) 48vw, 48vw"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        />
      </div>
      <h3 className="mt-3 text-base font-black leading-snug text-primary md:text-lg">
        <Jp>{work.storeName}</Jp>
      </h3>
      <p className="mt-1 text-[15px] leading-[1.65] text-foreground md:text-base">{work.detail}</p>
    </li>
  )
}
