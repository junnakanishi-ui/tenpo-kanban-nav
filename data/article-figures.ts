import { ROUTES, signTypePath } from "@/lib/routes"

/**
 * 記事の本文に差し込む図のデータ（components/guide/spot-figure.tsx・pair-figure.tsx）。
 * 画像の作り方は docs/explain-images.md。
 */

export type Spot = {
  name: string
  /** 役目を1〜2文で */
  role: string
  /** 大きさ・金額の目安 */
  spec: string
  link?: { label: string; href: string }
  /** 画像の左上からの％（番号を置く位置） */
  pin: { x: number; y: number }
}

export type SpotFigureData = {
  src: string
  alt: string
  /** 画像の縦横の比（横/縦） */
  ratio: number
  spots: Spot[]
}

/** [[spots:名前]] … 1枚の絵の上に番号を置いて、どこに何が付くかを見せる */
export const SPOT_FIGURES: Record<string, SpotFigureData> = {
  parking: {
    src: "/images/explain/scene/parking-map.jpg",
    alt: "歯科医院の駐車場。道路ぎわの大きな「お客様駐車場」の看板、建物の矢印看板、「お客様専用駐車場」のポール看板、フェンスの番号と「無断駐車お断り」の看板が付いている",
    ratio: 16 / 9,
    spots: [
      {
        name: "入口の自立看板",
        role: "走っている車に「ここが入口」と知らせます。いちばん大きくする1枚です。",
        spec: "高さ1.5〜3m。45,210円〜（取り付け込み約10万円〜）",
        link: { label: "自立看板の種類と価格", href: signTypePath("freestanding-sign") },
        pin: { x: 78.8, y: 47.8 },
      },
      {
        name: "矢印の看板",
        role: "お店の前まで来た人を、駐車場へ案内します。壁に付ける板で十分です。",
        spec: "幅90〜180cm。6,800円〜",
        link: { label: "プレート看板の価格", href: signTypePath("plate-sign") },
        pin: { x: 24.3, y: 50.3 },
      },
      {
        name: "「お客様専用」の看板",
        role: "停めてよい人を、はっきり書きます。車の窓から見える高さに付けます。",
        spec: "横45×縦60cm前後。ポールに付けるか、壁に付けます",
        pin: { x: 37.5, y: 23.9 },
      },
      {
        name: "番号の札",
        role: "「2番に停めてください」と伝えられます。月極では欠かせません。",
        spec: "20〜30cm角。フェンスか車止めに付けます",
        pin: { x: 48.1, y: 25 },
      },
      {
        name: "注意の看板",
        role: "無断駐車や、前向き駐車のお願いに。奥のフェンスの目立つ場所へ。",
        spec: "横60×縦45cm前後。決まり文句なら通販が早くて安い",
        pin: { x: 76, y: 23.1 },
      },
    ],
  },
}

export type PairShot = { label: string; src: string; alt: string; text: string }

/** [[pair:名前]] … 2枚を並べて見くらべる（左が先・右が後） */
export const PAIR_FIGURES: Record<string, { shots: [PairShot, PairShot]; link?: { label: string; href: string } }> = {
  inuki: {
    shots: [
      {
        label: "前の店のまま",
        src: "/images/explain/scene/inuki-old.jpg",
        alt: "前の喫茶店の、色あせた電飾看板が残っている空き店舗",
        text: "箱も照明もまだ使えるのに、色あせた前の店名が残っている状態です。",
      },
      {
        label: "面だけ替えたあと",
        src: "/images/explain/dress/led-sign-day.webp",
        alt: "同じ店の電飾看板の面だけを替えて、新しいパン屋の名前にしたところ",
        text: "箱はそのまま。表の面だけ作り替えて、新しい店の顔になりました。",
      },
    ],
    link: { label: "面の張り替えにかかる費用を見る", href: ROUTES.repair },
  },
  open: {
    shots: [
      {
        label: "オープンの日",
        src: "/images/explain/scene/open-day.jpg",
        alt: "「GRAND OPEN」の店頭幕と、3本ののぼり旗、スタンド看板で開店したパン屋",
        text: "店頭幕・のぼり・スタンド看板だけ。工事なしで、1〜2週間あればそろいます。",
      },
      {
        label: "1か月後",
        src: "/images/explain/dress/set-day.webp",
        alt: "同じパン屋に、立体文字の看板・突き出し看板・窓の文字・スタンド看板が付いたところ",
        text: "落ち着いてから本看板を取り付け。幕とのぼりは、催しのたびに使い回せます。",
      },
    ],
  },
}
