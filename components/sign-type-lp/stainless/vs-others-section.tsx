import { CompareTable, Conclusions } from "@/components/sign-type-lp/blocks"
import { SectionHeading } from "@/components/site/section-heading"

type VsWinner = "stainless" | "karup" | "acrylic" | null

type VsRow = {
  axis: string
  stainless: string
  karup: string
  acrylic: string
  winner: VsWinner
}

const VS_ROWS: VsRow[] = [
  {
    axis: "質感・高級感",
    stainless: "◎ 金属の重厚感・最高級",
    karup: "○ 立体感のある樹脂",
    acrylic: "○ ツヤのある樹脂",
    winner: "stainless",
  },
  {
    axis: "耐久性（屋外）",
    stainless: "◎ さびにくく長寿命",
    karup: "○ 屋内外可（金属より劣る）",
    acrylic: "○ 屋内外可",
    winner: "stainless",
  },
  {
    axis: "重さ",
    stainless: "やや重い",
    karup: "◎ 非常に軽量",
    acrylic: "軽量",
    winner: "karup",
  },
  {
    axis: "価格帯",
    stainless: "高め（最高級）",
    karup: "◎ コスパ良",
    acrylic: "中程度",
    winner: "karup",
  },
  {
    axis: "厚み・立体感",
    stainless: "3mm/5mm（シャープ）",
    karup: "◎ 10〜30mm厚で立体的",
    acrylic: "3〜5mm程度",
    winner: "karup",
  },
  {
    axis: "向く用途",
    stainless: "高級店舗・社名サイン・オフィス内装",
    karup: "コスト重視の立体ロゴ",
    acrylic: "薄くツヤを出したい掲示",
    winner: null,
  },
]

const COLUMN = { stainless: 0, karup: 1, acrylic: 2 } as const

export function VsOthersSection() {
  return (
    <section id="vs-others" aria-labelledby="vs-others-heading" className="scroll-mt-20 bg-secondary">
      <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
        <SectionHeading
          id="vs-others-heading"
          title="ステンレス・カルプ・アクリル、文字看板の違い"
          lead="立体文字は、素材で価格も質感も持ちも変わります。用途とご予算に合わせて選べます。"
        />
        <CompareTable
          className="mt-8 md:mt-10"
          headers={["ステンレス切文字", "カルプ文字", "アクリル切文字"]}
          rows={VS_ROWS.map((r) => ({ axis: r.axis, values: [r.stainless, r.karup, r.acrylic], winner: r.winner ? COLUMN[r.winner] : null }))}
        />
        <Conclusions
          className="mt-10 md:mt-12"
          items={[
            { title: "ステンレス切文字を選ぶなら", points: ["金属の高級感と、長持ちを一番に考えたい"] },
            { title: "カルプ文字なら", points: ["立体感は出したいが、費用は抑えたい"], href: "/sign-types/karup-letter", linkLabel: "カルプ文字を見る" },
            { title: "アクリル切文字なら", points: ["薄くてツヤのある見た目にしたい"], href: "/sign-types/acrylic-sign", linkLabel: "アクリル看板を見る" },
          ]}
        />
      </div>
    </section>
  )
}
