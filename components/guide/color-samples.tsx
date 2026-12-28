/**
 * 背景の色×文字の色の見本。小さな看板の形で並べて、読みやすさのちがいを目で見せる。
 * 記事の本文に [[colors]] と書くと、その場所に出る。評価は data/guides/articles/design.ts の早見表と同じ。
 */
type Sample = { bg: string; fg: string; word: string; name: string; note: string }

const GOOD: Sample[] = [
  { bg: "#ffd400", fg: "#111111", word: "買取", name: "黄に黒", note: "いちばん遠くから読める" },
  { bg: "#ffffff", fg: "#111111", word: "整骨院", name: "白に黒", note: "どの業種でも。迷ったらこれ" },
  { bg: "#ffffff", fg: "#14306b", word: "歯科", name: "白に紺", note: "清潔で、信頼できる感じ" },
  { bg: "#ffffff", fg: "#cf1220", word: "弁当", name: "白に赤", note: "元気。飲食やセール向き" },
  { bg: "#151515", fg: "#ffffff", word: "BAR", name: "黒に白", note: "高級感。夜にも強い" },
  { bg: "#151515", fg: "#ffd400", word: "居酒屋", name: "黒に黄", note: "夜の通りでよく目立つ" },
  { bg: "#14306b", fg: "#ffffff", word: "学習塾", name: "紺に白", note: "落ち着きと知的さ" },
  { bg: "#c3141d", fg: "#ffffff", word: "ラーメン", name: "赤に白", note: "食欲をさそう定番" },
  { bg: "#1f7442", fg: "#ffffff", word: "薬局", name: "緑に白", note: "安心・健康・自然" },
]

const BAD: Sample[] = [
  { bg: "#e8dabf", fg: "#ffffff", word: "カフェ", name: "ベージュに白", note: "文字が消えてしまう" },
  { bg: "#ffd400", fg: "#ffffff", word: "弁当", name: "黄に白", note: "明るすぎて読めない" },
  { bg: "#c3141d", fg: "#111111", word: "焼肉", name: "赤に黒", note: "重たくて読みにくい" },
  { bg: "#1f7442", fg: "#cf1220", word: "花屋", name: "緑に赤", note: "目がチカチカする" },
]

export function ColorSamples() {
  return (
    <div className="my-10">
      <Samples title="読みやすい組み合わせ" items={GOOD} className="grid-cols-2 md:grid-cols-3" />
      <Samples title="さけたい組み合わせ" items={BAD} className="grid-cols-2" bad />
    </div>
  )
}

function Samples({ title, items, className, bad }: { title: string; items: Sample[]; className: string; bad?: boolean }) {
  return (
    <>
      <p className={`text-lg font-black text-primary md:text-xl ${bad ? "mt-10" : ""}`}>{title}</p>
      <ul className={`grid gap-x-4 gap-y-6 md:gap-x-5 ${className} mt-4`}>
        {items.map((s, i) => (
          <li key={s.name} className={!bad && i === 0 ? "max-md:col-span-2" : ""}>
            <span
              aria-hidden="true"
              style={{ backgroundColor: s.bg, color: s.fg }}
              className={`flex items-center justify-center rounded-md text-[1.75rem] font-black leading-none shadow-[0_10px_24px_-8px_rgba(15,39,66,0.45)] ring-1 ring-black/10 md:aspect-[3/2] md:text-[2rem] ${!bad && i === 0 ? "aspect-[5/2] max-md:text-[2.75rem]" : "aspect-[3/2]"}`}
            >
              {s.word}
            </span>
            <span className="mt-3.5 block text-[17px] font-black leading-snug text-primary">{s.name}</span>
            <span className="mt-0.5 block text-[15px] leading-[1.6] text-foreground md:text-base">{s.note}</span>
          </li>
        ))}
      </ul>
    </>
  )
}
