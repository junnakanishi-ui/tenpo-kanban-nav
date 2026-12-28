// 業種マスタデータ
// 業種から選ぶセクション（Industries）から参照されます。
// 将来 /industries/[slug] の個別ページを作る場合もここを起点にします。

export type Industry = {
  /** URL用のスラッグ（将来 /industries/[slug] で使用） */
  slug: string
  /** 表示名 */
  name: string
  /** おすすめ看板セット（例: "ファサード看板＋店頭幕＋ウィンドウサイン"） */
  recommend: string
  /** カードに表示する説明文 */
  desc: string
  /** カード画像のパス（public/ からの絶対パス） */
  img: string
  /** 画像のalt属性 */
  alt: string
  /** カードの遷移先（個別ページ未作成時は "#"） */
  href: string
}

export const industries: Industry[] = [
  {
    slug: "restaurant",
    name: "飲食店",
    recommend: "ファサード看板＋店頭幕＋ウィンドウサイン",
    desc: "通行人に業態と雰囲気を伝えやすく、ランチ・テイクアウト訴求にも向いています。",
    img: "/images/industries/restaurant.jpg",
    alt: "飲食店のファサード看板と店頭幕",
    href: "/industries/restaurant",
  },
  {
    slug: "beauty-salon",
    name: "美容室・サロン",
    recommend: "カルプ文字＋ウィンドウサイン＋スタンド看板",
    desc: "おしゃれさ・清潔感・入りやすさをバランスよく伝えられます。",
    img: "/images/industries/beauty-salon.jpg",
    alt: "美容室のカルプ文字とウィンドウサイン",
    href: "/industries/beauty-salon",
  },
  {
    slug: "osteopathic-clinic",
    name: "整体院・整骨院",
    recommend: "プレート看板＋ウィンドウサイン＋診療時間表示",
    desc: "診療内容や営業時間をわかりやすく伝え、初めての方にも安心感を出せます。",
    img: "/images/industries/osteopathic-clinic.jpg",
    alt: "整体院のプレート看板",
    href: "/industries/osteopathic-clinic",
  },
  {
    slug: "medical-clinic",
    name: "クリニック",
    recommend: "アクリル看板＋ステンレス切文字＋誘導サイン",
    desc: "清潔感と信頼感を重視。診療科目と入口の分かりやすさを設計します。",
    img: "/images/industries/medical-clinic.jpg",
    alt: "クリニックのアクリル看板とステンレス切文字",
    href: "/industries/medical-clinic",
  },
  {
    slug: "real-estate",
    name: "不動産店舗",
    recommend: "プレート看板＋ウィンドウサイン＋物件情報パネル",
    desc: "情報量と視認性を両立。通行人が立ち止まりやすいガラス面の使い方が鍵です。",
    img: "/images/industries/real-estate.jpg",
    alt: "不動産店舗のウィンドウサインと情報パネル",
    href: "/industries/real-estate",
  },
  {
    slug: "cram-school",
    name: "学習塾",
    recommend: "ファサード看板＋窓サイン＋A型スタンド",
    desc: "保護者と子どもの両方に届くトーンに。安心感と親しみやすさを演出します。",
    img: "/images/industries/cram-school.jpg",
    alt: "学習塾のファサード看板",
    href: "/industries/cram-school",
  },
  {
    slug: "office",
    name: "会社・オフィス",
    recommend: "ステンレス切文字＋プレート看板＋エントランスサイン",
    desc: "コーポレートカラーと素材感で、信頼できる企業の第一印象をつくります。",
    img: "/images/industries/office.jpg",
    alt: "オフィスエントランスのステンレス切文字",
    href: "/industries/office",
  },
  {
    slug: "factory-warehouse",
    name: "工場・倉庫",
    recommend: "大型プレート看板＋誘導サイン＋安全表示",
    desc: "視認性と耐久性を重視。配送業者や来訪者にも分かりやすい誘導設計を。",
    img: "/images/industries/factory-warehouse.jpg",
    alt: "工場の入口の塀に付けた社名の看板",
    href: "/industries/factory-warehouse",
  },
  {
    slug: "cafe",
    name: "カフェ・喫茶店",
    recommend: "突き出し看板＋黒板スタンド＋カルプ文字",
    desc: "おしゃれさと“入りやすさ”を両立。手書き黒板で今日のメニューを伝えます。",
    img: "/images/sign-types/channel-letter/gallery-orvena-lit.jpg",
    alt: "黒壁に白く光るカフェのチャンネル文字",
    href: "/industries/cafe",
  },
  {
    slug: "izakaya",
    name: "居酒屋・バル",
    recommend: "LED突き出し看板＋店頭幕＋黒板スタンド",
    desc: "夜に光る看板と「本日のおすすめ」の黒板で、飲み屋街でも選ばれる店に。",
    img: "/images/sign-types/projecting-sign/gallery-izakaya-kyutaro.jpg",
    alt: "居酒屋の突き出し看板",
    href: "/industries/izakaya",
  },
  {
    slug: "ramen",
    name: "ラーメン店・中華",
    recommend: "チャンネル文字＋店頭幕＋のぼり",
    desc: "遠くから読める「ラーメン」の文字と食欲を刺激する色で、車からも見つかる店に。",
    img: "/images/sign-types/channel-letter/gallery-ramen-red.jpg",
    alt: "赤く光るラーメン店のチャンネル文字",
    href: "/industries/ramen",
  },
  {
    slug: "bakery",
    name: "パン屋・ケーキ店",
    recommend: "カルプ文字＋突き出し看板＋黒板スタンド",
    desc: "やさしく上質な店名サインと「焼きたて」の黒板で、通りすがりの人の足を止めます。",
    img: "/images/sign-types/channel-letter/gallery-patisserie.jpg",
    alt: "パティスリーの筆記体のチャンネル文字",
    href: "/industries/bakery",
  },
  {
    slug: "bar-snack",
    name: "バー・スナック",
    recommend: "LED突き出し看板＋電飾スタンド＋アクリル看板",
    desc: "雰囲気と入りやすさを両立。階数表示と料金の一言で、初めての方の不安をなくします。",
    img: "/images/sign-types/projecting-sign/gallery-bar-mimoza.jpg",
    alt: "夜の路地で光るバーの突き出し看板",
    href: "/industries/bar-snack",
  },
  {
    slug: "dental",
    name: "歯科医院",
    recommend: "ステンレス切文字＋ウィンドウサイン＋自立看板",
    desc: "清潔感と通いやすさを。診療科目・予約・駐車場の表示で選ばれる医院に。",
    img: "/images/sign-types/channel-letter/gallery-yuimaru-dental.jpg",
    alt: "カラフルなロゴの歯科医院のチャンネル文字",
    href: "/industries/dental",
  },
  {
    slug: "music-school",
    name: "ピアノ・音楽教室",
    recommend: "アクリル看板＋突き出し看板＋のぼり",
    desc: "住宅街に品よくなじむ小さな看板と、募集期だけ出す「生徒募集」のぼりで。",
    img: "/images/sign-types/projecting-sign/product-steel-studio.jpg",
    alt: "音楽教室のスチール製突き出し看板",
    href: "/industries/music-school",
  },
]
