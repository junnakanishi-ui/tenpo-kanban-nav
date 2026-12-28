import Image from "next/image"

/**
 * 書体の見本。同じ壁に、書体だけを変えた立体文字を付けた写真で、印象のちがいを見せる。
 * 記事の本文に [[fonts]] と書くと、その場所に出る。評価は data/guides/articles/design.ts の表と同じ。
 */
const FONTS = [
  { id: "gothic", name: "太いゴシック体", feel: "力強い・信頼できる", fit: "整骨院・飲食・不動産・塾", word: "整骨院" },
  { id: "maru", name: "丸ゴシック", feel: "やさしい・親しみやすい", fit: "カフェ・パン屋・保育・ネイル", word: "パンの店" },
  { id: "mincho", name: "太めの明朝体", feel: "上品・和・伝統", fit: "和食・寿司・和菓子", word: "和菓子" },
  { id: "fude", name: "筆文字", feel: "勢い・こだわり", fit: "焼肉・ラーメン・居酒屋", word: "焼肉" },
  { id: "sans", name: "英字（飾りなし）", feel: "すっきり・今っぽい", fit: "美容室・カフェ・ジム", word: "HAIR" },
  { id: "serif", name: "英字（飾りつき）", feel: "クラシック・高級", fit: "ホテル・レストラン", word: "Hotel" },
] as const

export function FontSamples() {
  return (
    <ul className="my-8 grid grid-cols-2 gap-x-3.5 gap-y-8 md:grid-cols-3 md:gap-x-6">
      {FONTS.map((f) => (
        <li key={f.id}>
          <span className="relative block aspect-[3/2] overflow-hidden rounded-lg bg-secondary md:rounded-xl">
            <Image
              src={`/images/explain/font/${f.id}.webp`}
              alt={`${f.name}で「${f.word}」と作った立体文字の看板`}
              fill
              sizes="(min-width: 1024px) 250px, (min-width: 768px) 31vw, 46vw"
              className="object-cover"
            />
          </span>
          <span className="mt-3 block text-[17px] font-black leading-snug text-primary md:text-lg">{f.name}</span>
          <span className="mt-1 block text-[15px] font-bold leading-[1.6] text-foreground md:text-base">{f.feel}</span>
          <span className="mt-0.5 block text-[15px] leading-[1.7] text-foreground md:text-base">{f.fit}</span>
        </li>
      ))}
    </ul>
  )
}
