import type { SignTypeLP } from "@/data/sign-types/lp-types"
import { designStep } from "../estimate-design"

const IMG = "/images/sign-types/projecting-sign"

const EC = "https://www.trade-sign.com"

export const PROJECTING_SIGN_LP: SignTypeLP = {
  slug: "projecting-sign",
  name: "突き出し看板",
  nameEn: "PROJECTING SIGN",
  meta: {
    title: "突き出し看板（袖看板）｜価格・サイズの選び方・製作・全国施工｜店舗看板ナビ",
    description:
      "突き出し看板（袖看板）のデザイン・製作・全国施工。丸型・角型・LED電飾タイプの価格目安（直径30cm 約2.5万円〜、人気の直径90cm LED 約7.4万円〜）、サイズの選び方、施工込みの費用例、許可・取付の注意点まで。製作のみOK、写真を送るだけで概算をご案内します。",
  },
  hero: {
    title: "通りの向こうから、\nお店が見つかる。",
    summary:
      "建物の壁から通りに張り出す突き出し看板（袖看板）。正面の看板では届かない、歩いてくる人・車で通る人の視線をとらえます。製作から高所の取付まで全国対応。",
    subtitle:
      "突き出し看板（袖看板）は、建物の壁から通りに向かって張り出す看板です。正面看板では届かない「歩いてくる人」「車で通る人」の視線を捉えられるため、路面店や2階以上の店舗、飲食店・サロン・クリニックの定番。丸型・角型・LED内照式まで、デザイン・製作から全国の取付施工まで対応します。製作のみのご注文も大歓迎です。",
    image: {
      src: `${IMG}/hero.jpg`,
      alt: "夜の街でLEDで光るベーカリーの丸型突き出し看板。通りの遠くからでも店の場所がわかる",
    },
    facts: [
      { label: "価格目安（製作）", value: "2.5万円〜" },
      { label: "納期目安", value: "印刷込み 5〜10営業日" },
      { label: "人気サイズ", value: "直径60〜90cm" },
    ],
  },
  gallery: {
    title: "こんな突き出し看板、どうですか？",
    lead: "業種別の実例・デザインイメージです。「この雰囲気で」とお伝えいただければ、同じテイストでご提案します。",
    items: [
      {
        src: `${IMG}/gallery-mountain-cafe.jpg`,
        alt: "れんがの壁に丸い突き出し看板を付けたカフェ",
        tag: "カフェ",
        caption: "山とカップの絵を入れた白い丸型。れんがの壁によく映えて“お店の顔”に",
      },
      {
        src: `${IMG}/gallery-aube-hair.jpg`,
        alt: "CUT・COLOR・PERMと業種を添えた美容室の丸型突き出し看板",
        tag: "美容室",
        caption: "店名＋「CUT・COLOR・PERM」。何の店かが一瞬で伝わる",
      },
      {
        src: `${IMG}/gallery-sakura-dental.jpg`,
        alt: "診療科目と診療時間を入れた歯科医院の丸型突き出し看板",
        tag: "歯科・クリニック",
        caption: "診療科目と受付時間を入れて、通りがかりの新患を獲得",
      },
      {
        src: `${IMG}/gallery-yakitori-night.jpg`,
        alt: "夜の繁華街でLEDで光る炭火焼鳥店の丸型突き出し看板",
        tag: "居酒屋",
        caption: "夜はLEDで発光。繁華街の看板の中でもしっかり目立つ",
      },
      {
        src: `${IMG}/gallery-redfit.jpg`,
        alt: "黄色の角型LED突き出し看板を付けたフィットネスジム",
        tag: "ジム",
        caption: "ビタミンカラーの角型。ガラス張りの店舗でも目印になる",
      },
      {
        src: `${IMG}/gallery-koizumi-clinic.jpg`,
        alt: "白い角型突き出し看板に院名と診療科目を入れたクリニック",
        tag: "クリニック",
        caption: "白地に細めの文字で清潔感。クリニックや士業事務所に",
      },
      {
        src: `${IMG}/gallery-seitai-led.jpg`,
        alt: "オレンジ色の角型LED突き出し看板を付けた整体院",
        tag: "整体院",
        caption: "「整体」の1文字を大きく。遠くからでも業種が読める",
      },
      {
        src: `${IMG}/gallery-bar-mimoza.jpg`,
        alt: "夜の路地で光るバーの四角い突き出し看板",
        tag: "バー",
        caption: "白く光る四角い看板に店名だけ。夜の路地でも、お客様が迷わない",
      },
      {
        src: `${IMG}/gallery-coffee-wood.jpg`,
        alt: "木の壁に黒い丸型の突き出し看板を付けたベーカリー",
        tag: "ベーカリー",
        caption: "黒地にクロワッサンの絵。間口の小さなお店でも、すぐ目に入る",
      },
    ],
  },
  whatIs: {
    title: "突き出し看板とは？",
    lead:
      "突き出し看板（袖看板）は、建物の壁面に直角に取り付けて、通りに向かって張り出す看板です。正面の看板が「お店の前に来た人」に向けたものだとすれば、突き出し看板は「通りを歩いている人・走っている車」に向けた看板。丸型・角型のパネルタイプが主流で、夜間営業のお店にはLEDで光る内照式が人気です。",
    features: [
      {
        id: "sightline",
        title: "歩行者・車の視線に届く",
        description:
          "通りと平行な正面看板は、真横を通る人からはほとんど見えません。通りに直角に張り出す突き出し看板なら、遠くから歩いてくる人にも店の位置が伝わります。",
        image: {
          src: `${IMG}/whatis-street.jpg`,
          alt: "夜の商店街で通りに向かって張り出した複数の突き出し看板が並ぶ様子",
        },
      },
      {
        id: "upper-floor",
        title: "2階以上・奥まった店舗の目印に",
        description:
          "雑居ビルの2階・3階、路地の奥、間口の狭いお店ほど効果大。「2F」「入口はこちら」など、場所を伝える役割も担えます。",
        image: {
          src: `${IMG}/gallery-izakaya-kyutaro.jpg`,
          alt: "古い路地に面した居酒屋の角型突き出し看板",
        },
      },
      {
        id: "led",
        title: "LEDで夜も“営業中”が伝わる",
        description:
          "内照式（LED）タイプは夜間に看板全体が発光。飲食店・バー・サロン・クリニックの夜間診療など、暗くなってから営業するお店に欠かせません。",
        image: {
          src: `${IMG}/gallery-falb-burger.jpg`,
          alt: "夜の繁華街で光る、バーガー店の突き出し看板",
        },
      },
    ],
    note: "カタログにある「φ600」は直径60cmの丸型、「450角」は一辺45cmの角型という意味です。このサイトでは、すべてcmで書いています。",
  },
  variations: {
    title: "タイプから選ぶ",
    lead: "形・光る／光らない・素材で価格と印象が変わります。迷ったら「丸型LED 直径60〜90cm」が多くのお店で選ばれる定番です。",
    items: [
      {
        id: "round-nonlit",
        name: "丸型（光らないタイプ）",
        description: "スチールまたはステンレスの丸型本体に、デザインを印刷したシートを貼って仕上げる基本タイプ。昼の見やすさ重視・コスト重視のお店に。",
        image: { src: `${IMG}/product-steel-studio.jpg`, alt: "壁に付けた、光らない薄い丸型の突き出し看板" },
        priceHint: "製作 25,190円〜（直径30cm）",
        bullets: ["サビに強いステンレス製も選べる", "両面デザイン印刷込み", "日中営業のお店に"],
      },
      {
        id: "round-led",
        name: "丸型 LED電飾",
        description: "中のLEDで面全体が光る人気タイプ。夜間営業の飲食店・バー・サロンは迷わずこちら。直径90cmサイズは当社人気No.1です。",
        image: { src: `${IMG}/gallery-hair-cube.jpg`, alt: "中のLEDで光る、美容室の丸い突き出し看板" },
        badge: "人気No.1",
        priceHint: "製作 45,650円〜（直径44cm）／74,250円〜（直径90cm）",
        bullets: ["LED内蔵・省電力", "両面発光", "夜営業のお店の定番"],
      },
      {
        id: "square-nonlit",
        name: "角型（光らないタイプ）",
        description: "四角いパネルタイプ。ロゴや文字情報を整然と載せやすく、クリニック・オフィス・ジムなどスッキリ見せたい業種に向いています。",
        image: { src: `${IMG}/gallery-noahs-caffe.jpg`, alt: "黒い角型の突き出し看板を付けたカフェ" },
        priceHint: "製作 26,730円〜（300角）",
        bullets: ["文字情報が多いデザイン向き", "白・黒の本体色", "コンクリート壁にも映える"],
      },
      {
        id: "square-led",
        name: "角型 LED電飾",
        description: "四角くて、中から光るタイプ。面全体が明るく光るので、写真やイラストを使ったにぎやかなデザインもきれいに見えます。",
        image: { src: `${IMG}/gallery-cafe-yellow.jpg`, alt: "中のLEDで光る、カフェの四角い突き出し看板" },
        priceHint: "製作 54,450円〜（45×45cm）",
        bullets: ["フルカラー印刷が映える", "飲食・サロン・小売に", "900角の大型も対応"],
      },
      {
        id: "slim-led",
        name: "薄型 LED",
        description: "厚みを抑えたスリムな電飾タイプ。歩道が狭い立地や、張り出し幅を抑えたい場所に。直径60cmでも圧迫感がありません。",
        image: { src: `${IMG}/gallery-seitai.jpg`, alt: "壁に付けた、薄い丸型の突き出し看板" },
        priceHint: "製作 46,090円〜（直径60cm薄型）",
        bullets: ["張り出し幅を抑えられる", "軽量で取付しやすい", "モダンな印象"],
      },
      {
        id: "fabric",
        name: "帆布・ブラケット看板",
        description: "アイアンのブラケットに布製の看板を吊るタイプ。カフェ・雑貨店・古民家風の店舗に。軽く、安価で、交換も簡単です。",
        image: { src: `${IMG}/var-fabric.jpg`, alt: "鉄の棒に吊るした布の看板。「COFFEE 自家焙煎の店」と入っている" },
        priceHint: "製作 13,200円〜",
        bullets: ["ナチュラル・レトロな雰囲気", "最も低コスト", "季節で掛け替えも"],
      },
    ],
  },
  estimate: {
    title: "大きさを選ぶと、すぐに金額がわかります",
    lead: "突き出し看板の料金計算です。光るかどうかと、大きさを選んでみてください。",
    signTypeLabel: "突き出し看板",
    steps: [
      {
        id: "size",
        name: "形・大きさ",
        title: "形と大きさを選ぶ",
        help: "小さなお店なら直径60cm、人通りの多い通りや2階なら90cmが目安です。",
        mode: "base",
        defaultId: "r600led",
        groups: [
          { id: "lit", label: "夜に光る", text: "中にLED。夜も営業するお店に", defaultId: "r600led", image: { src: `${IMG}/gallery-hair-cube.jpg`, alt: "中のLEDで光る、丸い突き出し看板" } },
          { id: "unlit", label: "光らない", text: "昼が中心のお店に。費用を抑えられます", defaultId: "r450", image: { src: `${IMG}/product-steel-studio.jpg`, alt: "光らない、薄い丸型の突き出し看板" } },
        ],
        options: [
          { id: "r440led", group: "lit", label: "丸・直径44cm", value: "直径44cm 丸型 LED", desc: "小さめでも夜に目立つ", price: 45650, figure: { form: "round", w: 440, h: 440, lit: true } },
          { id: "r600slim", group: "lit", label: "丸・直径60cm（薄型）", value: "直径60cm 薄型 LED", desc: "出っぱりを抑えたいときに", price: 46090, figure: { form: "round", w: 600, h: 600, lit: true } },
          { id: "r600led", group: "lit", label: "丸・直径60cm", value: "直径60cm 丸型 LED", desc: "小さなお店に", tag: "定番", price: 59950, figure: { form: "round", w: 600, h: 600, lit: true } },
          { id: "r900led", group: "lit", label: "丸・直径90cm", value: "直径90cm 丸型 LED", desc: "商店街や2階以上に", price: 74250, figure: { form: "round", w: 900, h: 900, lit: true } },
          { id: "s900led", group: "lit", label: "四角・90×90cm", value: "900角 角型 LED", desc: "文字を多めに入れたいときに", price: 90200, figure: { form: "square", w: 900, h: 900, lit: true } },
          { id: "r300", group: "unlit", label: "丸・直径30cm", value: "直径30cm 丸型（光らないタイプ）", desc: "小さな入口や表札がわりに", price: 25190, figure: { form: "round", w: 300, h: 300 } },
          { id: "r450", group: "unlit", label: "丸・直径45cm", value: "直径45cm 丸型（光らないタイプ）", desc: "路地や小さなお店に", price: 38610, figure: { form: "round", w: 450, h: 450 } },
          { id: "s450", group: "unlit", label: "四角・45×45cm", value: "45×45cm 角型（光らないタイプ）", desc: "医院やオフィスに", price: 32230, figure: { form: "square", w: 450, h: 450 } },
        ],
      },
      designStep([
        { id: "simple", label: "文字だけ", desc: "店名と業種など", price: 3000 },
        { id: "logo", label: "ロゴ・イラスト入り", desc: "今あるロゴを使うときも", price: 13200 },
      ]),
    ],
    qty: { label: "台数", min: 1, max: 5, default: 1, unit: "台", inStep: "size" },
    install: {
      text: "取り付け費",
      note: "取り付けの金額は、1階の壁に付けるときの目安です。2階以上は高所作業車の費用（33,000〜66,000円）が、光るタイプは電源の工事費が別にかかります。",
      price: 33000,
    },
    notes: [
      "本体と、両面の印刷を含んだ金額です。送料は含みません。",
      "屋外広告物の許可が必要な地域では、申請の代行もできます（費用は別にご案内します）。",
      "お店の写真を送っていただければ、翌営業日までに正式な金額をお出しします。",
    ],
  },
  priceTable: {
    title: "サイズ別 価格早見表",
    lead: "本体＋両面デザイン印刷込みの製作価格（税込）の目安です。",
    columns: ["サイズ", "製作価格（税込）", "おすすめの設置場所"],
    rows: [
      { label: "丸型 直径30cm", values: ["25,190円〜", "小さな入口・2階の案内・表札代わり"] },
      { label: "丸型 直径45cm／LED 直径44cm", values: ["38,610円〜／LED 45,650円〜", "路地・商店街の小型店舗"] },
      { label: "丸型 直径60cm（薄型／LED）", values: ["46,090円〜／LED 59,950円〜", "小規模店舗の定番サイズ"], highlight: true },
      { label: "丸型 直径90cm（光らないタイプ／LED）", values: ["91,850円〜／LED 74,250円〜", "商店街・2階以上・幹線道路沿い"], highlight: true },
      { label: "角型 30×30cm", values: ["26,730円〜", "小型店舗・オフィス"] },
      { label: "角型 45×45cm", values: ["32,230〜54,450円", "クリニック・ジム・サロン"] },
      { label: "角型 62〜65cm角", values: ["40,590〜65,890円", "飲食店・小売店"] },
      { label: "角型 90×90cm", values: ["83,710〜90,200円", "大型店舗・情報量の多いデザイン"] },
      { label: "帆布・ブラケット看板", values: ["13,200円〜", "カフェ・雑貨店・古民家風店舗"] },
    ],
    notes: [
      "角型の価格幅は光らないタイプからLEDまでの範囲です。",
      "デザイン制作費（3,000円〜）・送料・取付施工費は別途です。",
      "当社通販サイトの販売価格をもとにした目安です。仕様により変動します。",
    ],
  },
  priceExamples: {
    title: "施工込みの費用例",
    lead: "「結局いくらかかるの？」にお答えする、製作＋施工のモデルケースです。",
    items: [
      {
        id: "ex1",
        title: "居酒屋／直径60cm LED丸型",
        spec: "1階路面店・壁面取付・ロゴ入りデザイン制作",
        production: "59,950円＋デザイン 13,200円",
        install: "33,000円〜",
        total: "約106,000円〜",
        image: { src: `${IMG}/gallery-yakitori-night.jpg`, alt: "夜に光る焼き鳥店の丸い突き出し看板" },
        tags: ["1階", "LED", "施工込み"],
      },
      {
        id: "ex2",
        title: "美容室／直径90cm LED丸型（人気No.1）",
        spec: "2階店舗・高所作業車使用・デザイン制作込み",
        production: "74,250円＋デザイン 13,200円",
        install: "66,000円〜（高所作業車含む）",
        total: "約153,000円〜",
        image: { src: `${IMG}/gallery-aube-hair.jpg`, alt: "美容室の丸型突き出し看板" },
        tags: ["2階", "LED", "施工込み"],
      },
      {
        id: "ex3",
        title: "クリニック／45×45cmの角型（光らないタイプ・製作のみ）",
        spec: "入稿データあり・お客様側で取付",
        production: "32,230円",
        total: "約34,000円〜（送料込み）",
        image: { src: `${IMG}/gallery-koizumi-clinic.jpg`, alt: "クリニックの白い角型突き出し看板" },
        tags: ["製作のみ", "光らないタイプ"],
      },
    ],
  },
  specGuide: {
    title: "サイズ・取付の選び方",
    lead: "失敗しないポイントは「見てほしい距離」と「取付の高さ」。写真を送っていただければ、現地の条件に合わせてご提案します。",
    items: [
      {
        id: "size",
        title: "サイズは「見てほしい距離」で決める",
        description:
          "小規模店・路地裏なら直径45〜60cm、商店街や2階以上の店舗は直径75〜90cm、幹線道路沿いで車に見せたいなら直径1m以上が目安。迷ったらワンサイズ大きめが正解です。小さすぎて読めない看板は“ない”のと同じになってしまいます。",
        image: { src: `${IMG}/spec-size.jpg`, alt: "直径の寸法を示したカフェの丸型突き出し看板" },
      },
      {
        id: "height",
        title: "取付の高さと張り出し幅",
        description:
          "歩道の上に出る場合は、地域の屋外広告物条例や道路の基準（下端の高さ・張り出し幅）に沿う必要があります。一般的には地上2.5m以上が目安。賃貸ビルの場合はオーナー・管理会社の許可もご確認ください。確認や申請の代行もご相談いただけます。",
        image: { src: `${IMG}/gallery-koizumi-clinic.jpg`, alt: "ビルの壁面に適切な高さで取り付けられた角型突き出し看板" },
      },
      {
        id: "led",
        title: "夜に営業するなら、LEDは“元が取れる”",
        description:
          "17時以降に営業するお店は、光らないタイプだと暗くなった途端に看板が見えなくなります。直径60cmなら、光らないタイプとの差額は約1.4万円です。電気代は月数百円程度なので、夜のお客様が数組増えれば十分に回収できます。",
        image: { src: `${IMG}/gallery-bar-mimoza.jpg`, alt: "夜に光るバーの角型突き出し看板" },
      },
      {
        id: "design",
        title: "デザインのコツ：情報は3つまで",
        description:
          "突き出し看板は面積が小さく、見る人は歩きながら・運転しながら一瞬で読みます。載せるのは「店名」「業種（またはロゴ）」「ひとこと（2F／OPEN／営業時間など）」の3つまで。文字は太く、背景とは明るさの差をはっきりと。",
        image: { src: `${IMG}/gallery-falb-burger.jpg`, alt: "店名と業種だけをシンプルに載せたバーガー店の角型突き出し看板" },
      },
    ],
  },
  copyIdeas: {
    title: "突き出し看板に載せる文言アイデア",
    lead: "小さな面積で「何の店か・どこにあるか」を一瞬で伝えるのがコツ。業種別の定番フレーズをまとめました。",
    groups: [
      { industry: "飲食店・居酒屋", lines: ["炭火焼鳥 ○○", "2F ↑ 階段を上がってすぐ", "ランチ営業中 11:30-14:00", "日曜も営業"] },
      { industry: "美容室・サロン", lines: ["HAIR & SALON ○○ 2F", "CUT・COLOR・PERM", "当日予約OK", "ネイル・まつエク"] },
      { industry: "整体院・クリニック", lines: ["○○整体院 ▶ 入口はこちら", "内科・小児科 9:00-18:00", "肩こり・腰痛 ご相談ください", "土曜も診療"] },
      { industry: "バー・カフェ", lines: ["BAR ○○ OPEN 18:00", "COFFEE & BAKE", "一人飲み歓迎", "テイクアウトOK"] },
    ],
  },
  industries: {
    title: "業種別・突き出し看板の活用例",
    lead: "どんな業種でも「通りから見つけてもらう」ことが集客の第一歩です。",
    items: [
      {
        id: "restaurant",
        industry: "飲食店",
        catch: "通りの流れを店内へ",
        description: "料理ジャンルを一言添えると入店率が上がります。夜営業はLED一択。暖簾や店頭幕と組み合わせるのも定番です。",
        image: { src: `${IMG}/gallery-teppan.jpg`, alt: "鉄板焼き店の丸型突き出し看板" },
        href: "/industries/restaurant",
      },
      {
        id: "beauty",
        industry: "美容室・サロン",
        catch: "2階サロンの救世主",
        description: "ビルの上階にあるサロンでも、通りに顔を出す突き出し看板があれば迷わず来店してもらえます。ロゴ＋階数表示が定番。",
        image: { src: `${IMG}/gallery-hair-cube.jpg`, alt: "美容室の丸型突き出し看板" },
        href: "/industries/beauty-salon",
      },
      {
        id: "seitai",
        industry: "整体院・整骨院",
        catch: "「整体」の2文字で通行人を止める",
        description: "業種名を大きく、受付時間を小さく添えて。通勤路にある院ほど効果を発揮します。",
        image: { src: `${IMG}/gallery-seitai.jpg`, alt: "整体院の丸型突き出し看板" },
        href: "/industries/osteopathic-clinic",
      },
      {
        id: "clinic",
        industry: "歯科・クリニック",
        catch: "清潔感と見つけやすさを両立",
        description: "白ベースに診療科目・診療時間を入れたデザインが人気。夜間診療があればLEDタイプを。",
        image: { src: `${IMG}/gallery-dental.jpg`, alt: "歯科医院の丸型突き出し看板" },
        href: "/industries/medical-clinic",
      },
      {
        id: "cafe",
        industry: "カフェ・ベーカリー",
        catch: "ロゴだけで“らしさ”を出す",
        description: "外壁の素材感に合わせた色・形で、お店の世界観をそのまま通りへ。帆布タイプも人気です。",
        image: { src: `${IMG}/gallery-donut.jpg`, alt: "ドーナツ店の丸型突き出し看板" },
      },
      {
        id: "bar",
        industry: "バー・夜営業の店",
        catch: "夜の街で埋もれない",
        description: "周囲の看板が多い繁華街では、文字と背景の明るさの差と、光ることが決め手。黒地に白文字のシンプルなデザインが映えます。",
        image: { src: `${IMG}/gallery-bar.jpg`, alt: "バーの丸型突き出し看板" },
      },
    ],
  },
  comparison: {
    title: "突き出し看板・正面看板・スタンド看板の違い",
    lead: "役割が違うので「どれか」ではなく「組み合わせ」が基本。それぞれの得意分野を整理しました。",
    headers: ["突き出し看板", "正面の看板", "スタンド看板"],
    rows: [
      { axis: "誰に見せるか", values: ["通りを歩く人・走る車", "店の正面に来た人", "店先まで来た人"], winner: 0 },
      { axis: "2階以上の店舗", values: ["◎ 最も効果的", "△ 見上げないと見えない", "○ 1階入口に置く"], winner: 0 },
      { axis: "夜の見えやすさ", values: ["◎ LED内照式で発光", "○ 照明の追加が必要", "○ 電飾タイプあり"], winner: 0 },
      { axis: "情報量", values: ["△ 店名＋ひとこと", "◎ 店名・業種・メニュー", "◎ メニュー・価格も"], winner: 1 },
      { axis: "価格目安", values: ["2.5万〜11万円", "3万〜20万円", "0.7万〜6万円"] },
      { axis: "取付工事", values: ["壁面にブラケット固定", "壁面固定", "不要（置くだけ）"], winner: 2 },
    ],
    conclusion:
      "新規オープンなら「正面看板＋突き出し看板」が基本セット。予算を抑えるなら、まず突き出し看板で“場所”を伝え、スタンド看板でメニューを見せる組み合わせがおすすめです。",
  },
  construction: {
    lead: "突き出し看板は壁面にブラケットで固定するため、壁の材質と高さで取付方法が変わります。製作のみ・施工込み、どちらにも対応します。",
    diyOk: {
      title: "ご自身で取付できるケース",
      items: [
        "木造・軽量鉄骨の壁面に、直径45cm以下の軽量タイプ（光らないタイプ）を付ける",
        "脚立で届く高さで、歩道や道路の上に張り出さない",
        "取付金具・アンカー類は本体に付属（取付説明書もお送りします）",
        "帆布・ブラケット看板はビス4本で固定できます",
      ],
      image: { src: `${IMG}/gallery-coffee-wood.jpg`, alt: "木の壁に付けた、小さめで軽い丸型の突き出し看板" },
    },
    proRecommend: {
      title: "プロの施工をおすすめするケース",
      items: [
        "2階以上・高所作業車や足場が必要な場所",
        "ALC・コンクリート・タイルなど下地の確認が必要な壁面",
        "LED電飾タイプ（電源工事には電気工事士の資格が必要）",
        "歩道・道路の上に張り出す（道路占用・屋外広告物の許可が関わる）",
      ],
      image: { src: `${IMG}/install-highwork.jpg`, alt: "高所作業車を使って突き出し看板を取り付ける職人" },
    },
  },
  faqs: [
    {
      id: "size",
      question: "サイズはどう決めればいいですか？",
      answer:
        "「どこから見てほしいか」で決めます。路地や小規模店なら直径45〜60cm、商店街・2階以上の店舗なら直径75〜90cm、幹線道路沿いなら直径1m以上が目安です。設置場所の写真と通りの様子をお送りいただければ、最適なサイズをご提案します。",
    },
    {
      id: "upper-floor",
      question: "2階・3階の店舗でも取り付けられますか？",
      answer:
        "はい、可能です。むしろ上階の店舗にこそ突き出し看板は効果的です。高所作業車や足場が必要になるため施工費は33,000円〜66,000円ほど加算されますが、全国の提携職人が対応します。",
    },
    {
      id: "permit",
      question: "許可は必要ですか？",
      answer:
        "多くの自治体で、一定サイズ以上の屋外看板は「屋外広告物」の許可申請が必要です。歩道の上に張り出す場合は道路占用の基準も関わります。当社で地域の条例を確認し、申請代行（33,000円〜）も承ります。賃貸ビルの場合はオーナー・管理会社の承諾もご確認ください。",
    },
    {
      id: "led-power",
      question: "LEDタイプの電源・電気代はどのくらいですか？",
      answer:
        "本体からコードを出して店内または屋外コンセントに接続します。配線を壁の中に通す場合や新しく電源を設ける場合は電気工事士による工事が必要で、施工時に合わせて対応します。消費電力は直径60cmで20W前後、電気代は1日10時間点灯で月数百円程度です。",
    },
    {
      id: "production-only",
      question: "製作だけ頼んで、自分で取り付けてもいいですか？",
      answer:
        "もちろんです。製作のみのご注文は大歓迎で、全国に発送します。取付金具・取付説明書を同梱しますので、軽くて光らないタイプであればご自身や地元の工務店様で取り付けていただけます。",
    },
    {
      id: "lead-time",
      question: "納期はどのくらいですか？",
      answer:
        "本体在庫品は最短当日出荷、デザイン印刷込みで5〜10営業日が目安です。施工込みの場合は現地調査・許可申請を含めて2〜4週間ほどご覧ください。オープン日が決まっている場合は、お早めにご相談ください。",
    },
    {
      id: "replace",
      question: "今ある突き出し看板の、表の面だけ交換できますか？",
      answer:
        "できます。今の看板の大きさ（直径・厚み）と写真をお送りいただければ、表の面だけの製作と交換をご案内します。本体が古い場合は、本体ごとの交換もご提案します。",
    },
  ],
  ec: {
    title: "突き出し看板の本体の購入はこちら！",
    lead: "ネット最安に挑戦中です！ 取り付ける業者さんが決まっている方や、本体だけ欲しい方は、当社が運営する看板の通販サインシティで大きさを選んで注文できます。",
    items: [
      { name: "突き出し看板・袖看板（本体）", description: "1階のお店に合う小型から、ビル用の大型まで。光るタイプも選べます。", url: `${EC}/largesign/` },
      { name: "看板を照らすライト", description: "光らないタイプの看板に足せるライト。夜も店名が読めるようになります。", url: `${EC}/lighting/` },
    ],
  },
  related: ["channel-letter", "plate-sign", "stand-sign"],
  finalCta: {
    title: "突き出し看板、まずは写真を送るだけでOK。",
    subtitle:
      "設置したい壁面の写真と、だいたいの希望サイズ・業種をお送りください。翌営業日までにサイズのご提案と概算をお返しします。製作のみ・施工込み、どちらも歓迎です。",
  },
}
