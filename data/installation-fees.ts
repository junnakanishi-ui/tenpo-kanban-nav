// 施工費・デザイン費の共通目安（LP・サービスページで共用）
export const INSTALLATION_FEES = [
  { label: "施工費（職人1名・半日目安）", value: "33,000円〜（税込）" },
  { label: "諸経費（交通費・消耗品など）", value: "5,500円〜" },
  { label: "高所作業車（2階以上・高所の作業）", value: "33,000〜66,000円" },
  { label: "現地調査", value: "基本無料（足場・作業車が必要な場合 16,500円〜）" },
  { label: "既存看板の撤去・処分", value: "33,000円〜" },
  { label: "道路使用許可申請（必要な場合）", value: "33,000円〜" },
] as const

export const DESIGN_FEES = [
  { label: "文字だけのシンプルなレイアウト", value: "5,500円〜" },
  { label: "ロゴ・写真を配置したデザイン", value: "8,800円〜" },
  { label: "イラスト・写真を組み合わせたデザイン", value: "13,200円〜" },
  { label: "ゼロから作るオリジナルデザイン", value: "22,000円〜" },
] as const

export const INSTALL_ADDON_PRICE = 38500 // 施工費33,000円＋諸経費5,500円（税込）
