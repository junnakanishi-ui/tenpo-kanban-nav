import { getPriceRow } from "@/data/price-guide"

/**
 * 「お店のどこに、どんな看板が、いくらで付く？」の図（components/explain/sign-map.tsx）。
 * pin は画像（data/sign-explain.ts の DRESS_SET.day）の左上からの％。
 */
export type SignSpot = {
  slug: string
  place: string
  name: string
  /** その看板の役目 */
  role: string
  /** 同じ場所に付けられる、ほかの看板 */
  others: { slug: string; name: string }[]
  pin: { x: number; y: number }
}

export const SIGN_SPOTS: SignSpot[] = [
  {
    slug: "plate-sign",
    place: "お店の正面",
    name: "プレート看板",
    role: "何のお店かを、ひと目で伝える看板です。",
    others: [
      { slug: "karup-letter", name: "カルプ文字" },
      { slug: "channel-letter", name: "光るチャンネル文字" },
    ],
    pin: { x: 44, y: 19 },
  },
  {
    slug: "projecting-sign",
    place: "壁から横に",
    name: "突き出し看板",
    role: "歩いている人に、遠くから見つけてもらう看板です。",
    others: [],
    pin: { x: 83, y: 20 },
  },
  {
    slug: "window-sign",
    place: "窓や入口のガラス",
    name: "ウィンドウサイン",
    role: "営業時間を伝えます。中の目かくしにもなります。",
    others: [],
    pin: { x: 33, y: 73.5 },
  },
  {
    slug: "stand-sign",
    place: "入口の前",
    name: "スタンド看板",
    role: "今日のおすすめと値段で、入るきっかけを作ります。",
    others: [{ slug: "original-nobori", name: "のぼり旗" }],
    pin: { x: 63, y: 88 },
  },
]

export const spotPrice = (slug: string) => getPriceRow(slug)?.from ?? ""
