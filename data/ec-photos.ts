/** 通販サインシティの商品ページ（URLのパス）に合わせて見せる写真 */
type Img = { src: string; alt: string }

const LP = "/images/sign-types"
const EC_IMG = "/images/explain/ec"
const SCENE = "/images/explain/scene"

const PHOTOS: [path: string, img: Img][] = [
  ["/alumiboard/", { src: `${EC_IMG}/alumiboard.webp`, alt: "積み重ねたアルミ複合板と、手前に立てかけた切り口" }],
  ["/wallsign/02/", { src: `${LP}/stainless-letter/finish-hairline.jpg`, alt: "ヘアライン仕上げのステンレスのサイン" }],
  ["/wallsign/", { src: `${EC_IMG}/wallsign.webp`, alt: "OPEN・トイレ・営業中などの小さなサインプレート" }],
  ["/cuttingsheet/", { src: `${EC_IMG}/cuttingsheet.webp`, alt: "積み重ねた色とりどりのカッティングシートのロール" }],
  ["/itazai/01/", { src: `${LP}/acrylic-sign/spec/spec-flat.jpg`, alt: "透明なアクリル板の看板" }],
  ["/main/acrylic-plate/", { src: `${LP}/acrylic-sign/types/type-white.jpg`, alt: "白いアクリルのプレート看板" }],
  ["/kenzai/08/03/", { src: `${LP}/stainless-letter/case-04.jpg`, alt: "壁に付けたステンレスの切文字" }],
  ["/kenzai/08/", { src: `${LP}/acrylic-sign/industries/industry-building.jpg`, alt: "入口の壁に付けた表札" }],
  ["/main/culp-moji-sign/", { src: `${LP}/karup-letter/color/color-white.jpg`, alt: "壁に付けた白いカルプ文字" }],
  ["/itazai/02/", { src: `${LP}/karup-letter/finish/finish-raw.jpg`, alt: "素地のままのカルプ文字" }],
  ["/main/sus304sign/", { src: `${LP}/stainless-letter/finish-mirror.jpg`, alt: "鏡面仕上げのステンレス切文字" }],
  ["/largesign/", { src: `${LP}/projecting-sign/gallery-noahs-caffe.jpg`, alt: "壁から突き出した四角いカフェの看板" }],
  ["/magnet/", { src: `${EC_IMG}/magnet.webp`, alt: "白い車のドアに貼った店名入りのマグネットシート" }],
  ["/nobori/01/", { src: `${SCENE}/nobori-lunch.jpg`, alt: "店先に並べたランチ営業中ののぼり旗" }],
  ["/nobori/02/", { src: `${EC_IMG}/nobori-pole.webp`, alt: "注水台に立てたのぼりポール" }],
  ["/stand/01/", { src: `${LP}/stand-sign/var-a-white.jpg`, alt: "白いA型スタンド看板" }],
  ["/lightingstand/", { src: `${LP}/stand-sign/var-led-cafe.jpg`, alt: "カフェの写真とメニューが光るスタンド看板" }],
  ["/blackboard/", { src: `${LP}/stand-sign/var-chalk.jpg`, alt: "「本日のランチ」と手書きした黒板スタンド" }],
  ["/lightpanel/", { src: `${LP}/projecting-sign/gallery-seitai-led.jpg`, alt: "中のLEDで光る四角い看板" }],
  ["/towersign/", { src: `${LP}/freestanding-sign/hero.jpg`, alt: "道路ぎわに立つ縦長の自立看板" }],
  ["/main/alumipole-sign/", { src: `${SCENE}/pole-parking.jpg`, alt: "駐車場に立てたアルミのポール看板" }],
  ["/parkingsign/", { src: `${SCENE}/pole-parking.jpg`, alt: "駐車場に立てた「お客様専用駐車場」の看板" }],
  ["/main/window-sign/", { src: `${LP}/window-sign/gallery-cora.jpg`, alt: "店のガラスに貼った店名のシート" }],
  ["/main/tarpaulin/", { src: `${LP}/storefront-banner/gallery-karaage.jpg`, alt: "からあげの写真と値段を印刷した大きな幕" }],
  ["/main/flag/", { src: `${SCENE}/nobori-event.jpg`, alt: "会場に並べたオリジナルののぼり旗" }],
  ["/nobori/03/", { src: `${EC_IMG}/nobori-pole.webp`, alt: "のぼりを立てる注水台" }],
  ["/stand/09/", { src: `${LP}/stand-sign/var-led-brewing.jpg`, alt: "風に強い重い台の付いたスタンド看板" }],
  ["/lighting/", { src: `${EC_IMG}/lighting.webp`, alt: "看板を上から照らすアームライト" }],
  ["/glass/", { src: `${LP}/window-sign/var-frosted-office.jpg`, alt: "目の高さだけすりガラス調にした窓" }],
  ["/curtain/03/", { src: `${LP}/storefront-banner/spec-grommet.jpg`, alt: "端にハトメ（ひもを通す金具）を付けた幕" }],
  ["/curtain/", { src: `${LP}/storefront-banner/gallery-bakery.jpg`, alt: "パンの写真を入れた店頭幕を張ったパン屋" }],
]

/** 商品ページのURLから写真を引く。無ければ undefined（写真なしで並べる） */
export function ecPhoto(url: string): Img | undefined {
  return PHOTOS.find(([path]) => url.includes(path))?.[1]
}
