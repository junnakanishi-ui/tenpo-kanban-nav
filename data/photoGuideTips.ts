// 写真ガイドのコツデータ
// 写真ガイドセクション（PhotoGuide）から参照されます。
// 写真相談ページ /photo-consult からも同じデータを参照する想定です。

export type PhotoGuideTip = {
  /** タイトル（例: "店舗の正面全体"） */
  title: string
  /** 説明文 */
  desc: string
  /** 写真サンプル画像のパス（public/ からの絶対パス） */
  img: string
  /** 画像のalt属性 */
  alt: string
}

export const photoGuideTips: PhotoGuideTip[] = [
  {
    title: "店舗の正面全体",
    desc: "少し離れて、建物の正面をまっすぐ1枚。",
    img: "/images/photo-guide/storefront-wide.jpg",
    alt: "店舗の正面全体を撮影した写真の例",
  },
  {
    title: "付けたい場所のアップ",
    desc: "看板を付けたい壁に近づいて1枚。タイルかモルタルか、壁の素材がわかれば十分です。",
    img: "/images/photo-guide/install-surface-close.jpg",
    alt: "看板を設置する壁面のアップ写真の例",
  },
  {
    title: "通りから見たようす",
    desc: "道の反対側から1枚。どこから見えるか、となりのお店とどう並ぶかがわかります。",
    img: "/images/photo-guide/pedestrian-view.jpg",
    alt: "店舗周辺の通りと歩行者目線の写真の例",
  },
]
