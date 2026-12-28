import Image from "next/image"
import { DRESS_NONE, dressImage, getDressSign } from "@/data/sign-explain"
import { getPriceRow } from "@/data/price-guide"

/** スタッフの返事に並べる看板 */
const REPLY = ["plate-sign", "karup-letter", "channel-letter"]

function Bubble({ who, children }: { who: "you" | "staff"; children: React.ReactNode }) {
  const you = who === "you"
  return (
    <div className={`flex ${you ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[86%] rounded-2xl px-4 py-3 text-base leading-[1.7] ${
          you ? "rounded-br-md bg-[#8ee07a] text-[#12233f]" : "rounded-bl-md bg-white text-[#12233f]"
        }`}
      >
        {children}
      </div>
    </div>
  )
}

/**
 * 写真を送って相談するときの、やりとりの例。
 * 「写真1枚と、ひとことで通じる」「いくつかの案と金額が返ってくる」ことを、画面で見せる。
 */
export function ChatExample({ className = "" }: { className?: string }) {
  return (
    <figure className={className}>
      <div className="on-light overflow-hidden rounded-[2rem] bg-[#c9d8ea] shadow-xl shadow-primary/15 ring-1 ring-primary/10">
        <p className="bg-primary px-5 py-3.5 text-center text-base font-bold text-primary-foreground">写真相談のやりとり（例）</p>
        <div className="space-y-3 p-4 md:p-5">
          <div className="flex justify-end">
            <div className="relative aspect-[4/3] w-[72%] overflow-hidden rounded-2xl rounded-br-md bg-muted">
              <Image src={DRESS_NONE.day.src} alt="お客様が送った、看板のないお店の写真" fill sizes="(min-width: 1024px) 330px, 66vw" className="object-cover" />
            </div>
          </div>
          <Bubble who="you">ここに看板を付けたいです。だいたいいくらくらいですか？</Bubble>
          <Bubble who="staff">
            <p>お写真ありがとうございます！このお店なら、次の3つがおすすめです。取り付けまで含めた目安です。</p>
            <ul className="mt-3 space-y-2.5">
              {REPLY.map((slug) => {
                const d = getDressSign(slug)
                const p = getPriceRow(slug)
                if (!d || !p) return null
                return (
                  <li key={slug} className="flex items-center gap-3">
                    <span className="relative block h-[4.5rem] w-24 shrink-0 overflow-hidden rounded-lg bg-muted">
                      <Image src={dressImage(slug, "day")} alt={d.alt} fill sizes="96px" className="object-cover object-[50%_30%]" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-base font-bold leading-snug">{d.name}</span>
                      <span className="block text-lg font-black leading-snug">{p.fromTotal ?? p.from}</span>
                    </span>
                  </li>
                )
              })}
            </ul>
          </Bubble>
          <Bubble who="you">プレート看板がよさそう。来月オープンですが間に合いますか？</Bubble>
          <Bubble who="staff">はい、間に合います。お店の名前と、だいたいの大きさを教えてください。</Bubble>
        </div>
      </div>
    </figure>
  )
}
