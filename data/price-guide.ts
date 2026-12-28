// 料金目安ページ（/price）用のデータ。価格はすべて税込の目安。

export type PriceRow = {
  slug: string
  name: string
  /** 一覧に大きく出す、いちばん短い言い方の価格（製作だけ） */
  from: string
  /** 取り付けまで頼んだときの、短い言い方。工事がいらない看板は省略 */
  fromTotal?: string
  production: string
  withInstall: string
  leadTime: string
  note: string
}

export const PRICE_ROWS: PriceRow[] = [
  { slug: "original-nobori", name: "オリジナルのぼり旗", from: "1,562円〜", production: "1,562円〜/枚（10枚以上 693〜880円）", withInstall: "—（工事不要）", leadTime: "5〜7営業日", note: "販促・キャンペーン告知" },
  { slug: "storefront-banner", name: "店頭幕・日よけ幕", from: "7,040円〜", fromTotal: "約4.5万円〜", production: "7,040円〜", withInstall: "約45,000円〜", leadTime: "最短5営業日", note: "オープン・店名の訴求" },
  { slug: "stand-sign", name: "スタンド看板", from: "約1.5万円〜", production: "本体 6,820円〜／面板込み 約15,000円〜", withInstall: "—（工事不要）", leadTime: "最短当日〜7営業日", note: "店先・入口の最後の一押し" },
  { slug: "window-sign", name: "ウィンドウサイン", from: "3,300円〜/m²", fromTotal: "約5万円〜", production: "3,300円〜/m²", withInstall: "約49,500円〜", leadTime: "3〜7営業日", note: "ガラス面・目隠し" },
  { slug: "plate-sign", name: "プレート看板", from: "6,800円〜", fromTotal: "約3.7万円〜", production: "6,800円〜", withInstall: "約37,000円〜", leadTime: "7〜10営業日", note: "壁面の定番・表札" },
  { slug: "projecting-sign", name: "突き出し看板", from: "25,190円〜", fromTotal: "約6.4万円〜", production: "25,190円〜（LED 45,650円〜）", withInstall: "約64,000円〜", leadTime: "5〜10営業日", note: "通りからの視認性・2階以上" },
  { slug: "acrylic-sign", name: "アクリル看板", from: "約1.5万円〜", fromTotal: "約5万円〜", production: "約1.5万円〜", withInstall: "約5万円〜", leadTime: "10〜14営業日", note: "サロン・クリニックの表札" },
  { slug: "led-sign", name: "電飾看板", from: "約8万円〜", fromTotal: "約12万円〜", production: "約8万円〜（横90×縦45cm）", withInstall: "約12万円〜（電源工事別）", leadTime: "3〜4週間", note: "夜も営業するお店の定番" },
  { slug: "karup-letter", name: "カルプ文字", from: "39,160円〜", fromTotal: "約7.8万円〜", production: "39,160円〜（6文字・高さ20cm）", withInstall: "約7.8万円〜", leadTime: "10〜14営業日", note: "軽量な立体文字" },
  { slug: "stainless-letter", name: "ステンレス切文字", from: "46,860円〜", fromTotal: "約8.5万円〜", production: "46,860円〜（6文字・高さ20cm）", withInstall: "約8.5万円〜", leadTime: "2〜3週間", note: "高級感・オフィス" },
  { slug: "channel-letter", name: "チャンネル文字", from: "約14万円〜", fromTotal: "約21万円〜", production: "約14万円〜（6文字・高さ20cm）", withInstall: "約21万円〜", leadTime: "3〜5週間", note: "夜も光る立体文字" },
  { slug: "freestanding-sign", name: "自立看板", from: "45,210円〜", fromTotal: "約10万円〜", production: "45,210円〜（小型）／25万円〜（ポールサイン）", withInstall: "約10万円〜／約36万円〜", leadTime: "3〜6週間", note: "駐車場・ロードサイド" },
]

export type BudgetGroup = {
  id: string
  label: string
  range: string
  catch: string
  desc: string
  img: string
  alt: string
  items: { slug: string; spec: string; price: string }[]
}

export const BUDGET_GROUPS: BudgetGroup[] = [
  {
    id: "budget-small",
    label: "5万円以内",
    range: "〜¥50,000",
    catch: "まず1つ、今すぐ効く看板を。",
    desc: "工事不要の販促看板と、小さめの壁面看板が選べる予算帯。のぼり・店頭幕・スタンド看板を組み合わせれば、店頭の印象は一気に変わります。製作のみで自分で取り付ければ、プレート看板や突き出し看板もこの予算に収まります。",
    img: "/images/price-ranges/budget-small.jpg",
    alt: "5万円以内で作れる店頭幕とスタンド看板の例",
    items: [
      { slug: "original-nobori", spec: "オリジナルのぼり 5枚＋ポールセット", price: "約14,000円" },
      { slug: "storefront-banner", spec: "縦型 横90×縦180cm（製作のみ）", price: "10,010円〜" },
      { slug: "stand-sign", spec: "A型 A1 片面・面板デザイン込み", price: "約20,000円〜" },
      { slug: "window-sign", spec: "すりガラス調 2m²＋文字 1m²（製作のみ）", price: "約14,300円〜" },
      { slug: "plate-sign", spec: "横182×縦60cm（製作のみ）", price: "13,600円〜" },
      { slug: "projecting-sign", spec: "直径45cm 非電飾（製作のみ）", price: "38,610円〜" },
    ],
  },
  {
    id: "budget-medium",
    label: "10万円前後",
    range: "¥50,000〜¥150,000",
    catch: "店舗デビューの定番ゾーン。施工込みで“看板が付く”。",
    desc: "壁面の店名看板を施工込みで付けられる、最も選ばれている予算帯。プレート看板やアクリル看板、立体文字のカルプ文字、LEDの突き出し看板までこの範囲です。初めての出店なら「プレート看板＋スタンド看板」から。",
    img: "/images/price-ranges/budget-medium.jpg",
    alt: "白い壁にプレート看板を付けたサロン",
    items: [
      { slug: "plate-sign", spec: "横182×縦60cm・施工込み", price: "約4.4万円〜" },
      { slug: "projecting-sign", spec: "直径60cm LED・施工込み", price: "約9.8万円〜" },
      { slug: "acrylic-sign", spec: "横60×縦45cm 表札タイプ・施工込み", price: "約6万円〜" },
      { slug: "karup-letter", spec: "6文字 高さ20cm・施工込み", price: "約7.8万円〜" },
      { slug: "window-sign", spec: "印刷シート 2.5m²＋文字・施工込み", price: "約7.7万円〜" },
      { slug: "freestanding-sign", spec: "小型ポール看板・基礎込み", price: "約10万円〜" },
    ],
  },
  {
    id: "budget-large",
    label: "20万円前後",
    range: "¥150,000〜¥300,000",
    catch: "高級感と視認性を両立する中規模店舗向け。",
    desc: "ステンレス切文字や大型アクリル、人気の直径90cm LED突き出し看板、ファサード看板と突き出し看板の組み合わせなど。“通りから見つかる＋入口で信頼される”を同時に叶える予算帯です。",
    img: "/images/price-ranges/budget-large.jpg",
    alt: "突き出し看板と、ガラスの診療案内をそろえたクリニック",
    items: [
      { slug: "stainless-letter", spec: "6文字 高さ30cm・施工込み", price: "約11万円〜" },
      { slug: "projecting-sign", spec: "直径90cm LED・2階・高所作業車込み", price: "約18万円〜" },
      { slug: "channel-letter", spec: "6文字 高さ20cm 正面発光（製作のみ）", price: "約14万円〜" },
      { slug: "plate-sign", spec: "ファサード 幅360cm＋突き出し直径60cm LED・施工込み", price: "約20万円〜" },
      { slug: "freestanding-sign", spec: "野立て看板 横180×縦90cm・基礎込み", price: "約27.5万円〜" },
    ],
  },
  {
    id: "budget-premium",
    label: "30万円以上",
    range: "¥300,000〜",
    catch: "ブランディング重視・ロードサイド・夜間集客に。",
    desc: "夜の通りで圧倒的に目立つチャンネル文字、車から見つけてもらう自立看板、店舗まるごとの看板一式。写真を送っていただければ、ファサード全体のデザインからご提案します。",
    img: "/images/price-ranges/budget-premium.jpg",
    alt: "30万円以上のチャンネル文字と大型ファサード看板の例",
    items: [
      { slug: "channel-letter", spec: "6文字 高さ30cm 正面発光・施工込み", price: "約28万円〜" },
      { slug: "freestanding-sign", spec: "ポールサイン 横90×縦120cm 両面 LED・施工込み", price: "約49万円〜" },
      { slug: "freestanding-sign", spec: "タワーサイン 横60×縦240cm・施工込み", price: "約44万円〜" },
      { slug: "plate-sign", spec: "店舗一式（ファサード＋突き出し＋ウィンドウ＋スタンド）", price: "約30万円〜" },
    ],
  },
]

export type SetPlan = {
  id: string
  /** 写真の上に載せる、どんな人向けかの一言 */
  forWhom: string
  image: { src: string; alt: string }
  title: string
  desc: string
  items: { label: string; price: string }[]
  total: string
}

export const SET_PLANS: SetPlan[] = [
  {
    id: "promo",
    forWhom: "まず人を集めたい方に",
    image: { src: "/images/sign-types/storefront-banner/gallery-karaage.jpg", alt: "大きな店頭幕を張った、から揚げ店の店先" },
    title: "店頭販促セット",
    desc: "工事不要・最短1週間。オープン告知や季節のキャンペーンに。飲食店・整骨院・塾の定番。",
    items: [
      { label: "店頭幕 横90×縦180cm", price: "10,010円〜" },
      { label: "スタンド看板 A1 片面・面板込み", price: "約20,000円〜" },
      { label: "オリジナルのぼり 5枚＋ポールセット", price: "約14,000円〜" },
      { label: "デザイン（3点共通トーン）", price: "13,200円〜" },
    ],
    total: "約5.7万円〜",
  },
  {
    id: "facade",
    forWhom: "お店の顔をひと通り",
    image: { src: "/images/sign-types/window-sign/case-minato-seitai.jpg", alt: "壁の看板と、突き出し看板、ガラスのシートをそろえた整体院" },
    title: "ファサード標準セット",
    desc: "壁面の店名看板＋通りからの視認性＋ガラス面。路面店のオープン時に最も多い組み合わせ。施工は1日で完了。",
    items: [
      { label: "プレート看板 横182×縦60cm", price: "13,600円〜" },
      { label: "突き出し看板 直径60cm LED", price: "59,950円〜" },
      { label: "ウィンドウサイン 2m²", price: "約14,300円〜" },
      { label: "施工（1回・高所作業車なし）", price: "38,500円〜" },
    ],
    total: "約13万円〜",
  },
  {
    id: "premium",
    forWhom: "夜も目立たせたい方に",
    image: { src: "/images/sign-types/channel-letter/gallery-orvena-lit.jpg", alt: "夜の店先で光る立体文字の看板" },
    title: "夜も光るブランドセット",
    desc: "チャンネル文字で夜の存在感、突き出し看板で通りからの誘導、すりガラス調で上質な入口。サロン・クリニック・ダイニングに。",
    items: [
      { label: "チャンネル文字 6文字 高さ30cm", price: "約21万円〜" },
      { label: "突き出し看板 直径60cm LED", price: "59,950円〜" },
      { label: "ウィンドウサイン すりガラス調 3m²", price: "約9,900円〜" },
      { label: "施工（職人2名・配線込み）", price: "66,000円〜" },
    ],
    total: "約35万円〜",
  },
]

export const SAVING_TIPS = [
  { title: "デザインデータを入稿する", desc: "AI・PDFのデータがあればデザイン費（5,500円〜）がかかりません。ロゴがPNGしかなくてもトレースで対応できます。", href: undefined as string | undefined },
  { title: "製作のみで頼み、自分で付ける", desc: "のぼり・幕・スタンド看板・小さめのプレート看板は、取付金具と説明書付きなのでご自身で設置できます。施工費がまるごと不要に。", href: "/service/production-only" },
  { title: "複数の看板をまとめて施工する", desc: "施工費は“職人の出張1回分”。壁面看板と突き出し看板を同じ日に付ければ施工費は1回分で済みます。", href: "/service/installation" },
  { title: "既製品で済むものは通販で", desc: "規格のぼり（990円）やポスタースタンドの本体、黒板などは当社通販サイトがネット最安に挑戦中。オリジナル部分だけこちらでご依頼を。", href: "/sign-types/stand-sign#ec" },
]

/** 看板の slug から価格の行を引く */
export const getPriceRow = (slug: string) => PRICE_ROWS.find((r) => r.slug === slug)
