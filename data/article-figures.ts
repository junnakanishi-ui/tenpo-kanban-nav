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
        spec: "幅60〜180cm。7,480円〜",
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
  "wood-letters": {
    src: "/images/explain/scene/wood-letters.jpg",
    alt: "木の板3枚に、同じ「こもれび珈琲」の文字を、彫る・平らに印刷する・立体文字を付ける、の3つの方法で入れたところ",
    ratio: 5 / 4,
    spots: [
      {
        name: "彫って色を入れる",
        role: "文字がへこんで、ふちに影ができます。手仕事の感じがいちばん出る方法です。",
        spec: "画数の多い漢字は、線がつぶれないよう大きめに",
        pin: { x: 7, y: 20 },
      },
      {
        name: "平らに印刷する・塗る",
        role: "細かい字やロゴ、写真も、そのまま入れられます。",
        spec: "いちばん手軽。板だけの値段で作れます",
        pin: { x: 7, y: 51 },
      },
      {
        name: "立体文字を付ける",
        role: "文字が浮き出て影が付くので、道の向こうからも読めます。",
        spec: "軽いカルプ文字なら、6文字・高さ20cmで39,160円〜",
        link: { label: "カルプ文字の種類と価格", href: signTypePath("karup-letter") },
        pin: { x: 7, y: 83 },
      },
    ],
  },
  hanging: {
    src: "/images/explain/scene/hang-places.jpg",
    alt: "パン屋の店先。壁から出した鉄の腕に下げた丸い看板、ひさしの下の「OPEN 営業中」、窓の内側で光る丸い看板、ドアに掛けた「OPEN」の札が付いている",
    ratio: 16 / 9,
    spots: [
      {
        name: "壁から出した腕に下げる",
        role: "歩いてくる人の正面を向くので、路地の店でも見つけてもらえます。",
        spec: "直径45〜60cm。似た役目の突き出し看板は25,190円〜",
        link: { label: "突き出し看板の種類と価格", href: signTypePath("projecting-sign") },
        pin: { x: 45, y: 21 },
      },
      {
        name: "ひさしの下に下げる",
        role: "入口の真上に付くので、「ここから入る」がすぐにわかります。",
        spec: "横60〜90×縦20〜45cm。板だけなら7,480円〜",
        link: { label: "プレート看板の価格", href: signTypePath("plate-sign") },
        pin: { x: 89, y: 33 },
      },
      {
        name: "窓の内側で光らせる",
        role: "室内用の光る看板を窓ぎわに。雨に当てずに、夜の外へ店名を見せられます。",
        spec: "直径45〜60cm。通販で55,000円〜（2026年12月時点）",
        link: { label: "光る看板の種類を見る", href: "/guide/led-sign-basics" },
        pin: { x: 38.5, y: 52 },
      },
      {
        name: "ドアに掛ける札",
        role: "裏返すだけで「OPEN」と「CLOSED」を切り替えられます。",
        spec: "横20〜45cm。既製品で十分です",
        link: { label: "営業中の札の選び方", href: "/guide/open-close-sign" },
        pin: { x: 67, y: 74 },
      },
    ],
  },
}

export type PairShot = { label: string; src: string; alt: string; text: string }

/**
 * [[pair:名前]] … 2枚を並べて見くらべる（左が先・右が後）
 * 写真の左上に見せたいものがあるときは labelAt: "bottom" で、札を左下へ移す
 */
export const PAIR_FIGURES: Record<string, { shots: [PairShot, PairShot]; labelAt?: "bottom"; link?: { label: string; href: string } }> = {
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
  wood: {
    labelAt: "bottom",
    shots: [
      {
        label: "本物の木",
        src: "/images/explain/scene/wood-real.jpg",
        alt: "厚みのある木の板の角。切り口まで木目がつながり、彫った文字に影ができている",
        text: "厚みは3cm前後。切り口まで木目がつながり、彫った文字に影ができます。",
      },
      {
        label: "木目を印刷した板",
        src: "/images/explain/scene/wood-print.jpg",
        alt: "木目を印刷したアルミ複合板の角。厚み3mmで、文字も表面も平ら",
        text: "厚みは3mm。表面は平らで軽く、雨に当たっても色あせや割れが起きにくい板です。",
      },
    ],
  },
  "wood-age": {
    shots: [
      {
        label: "付けたばかり",
        src: "/images/explain/scene/wood-new.jpg",
        alt: "付けたばかりの、つやのある木の看板「こもれび珈琲」",
        text: "色が濃く、文字もくっきり。木の看板がいちばんきれいな時期です。",
      },
      {
        label: "雨ざらしで数年",
        src: "/images/explain/scene/wood-old.jpg",
        alt: "同じ看板が灰色にあせて、端から割れ、文字がはがれ、壁に雨だれの跡が付いている",
        text: "手入れをしないと灰色にあせ、端から割れて、店名が読めなくなってきます。",
      },
    ],
  },
  hang: {
    shots: [
      {
        label: "1か所で吊る",
        src: "/images/explain/scene/hang-one.jpg",
        alt: "1本の鎖で吊った看板が、風で横を向いて文字が読めないところ",
        text: "風で回ってしまい、店名が横を向いて読めない時間ができます。",
      },
      {
        label: "2か所で吊る",
        src: "/images/explain/scene/hang-two.jpg",
        alt: "2本の鎖で吊った看板が、正面を向いたまま「COFFEE」と読めるところ",
        text: "向きが変わらないので、いつでも店名が読めます。外ではこちらが基本です。",
      },
    ],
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
