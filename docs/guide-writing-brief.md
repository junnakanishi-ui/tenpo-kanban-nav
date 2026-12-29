# ガイド記事 執筆ブリーフ（data/guides/articles/*.ts）

## 目的
店舗看板ナビ（https://www.tenpo-kanban-navi.com/）に、検索流入を集めて「相談・見積もり依頼」に変える記事を追加する。
教科書ではなく営業サイトの記事。読者（店舗オーナー・開業準備中の人・総務担当）が「なるほど、じゃあ相談してみよう／買ってみよう」と動くように書く。

## 読者と口調
- 読者：看板の知識がない店舗オーナー。専門用語は必ず一言で説明する。
- 口調：です・ます調。断定的で具体的。「〜と言われています」のような逃げは使わない。
- 1文は短く。表・箇条書きを多用し、スマホで読みやすく。
- 価格・数値は必ず下記「事実シート」の値を使う。シートにない価格は書かない（「約」「〜」付きの目安表現は可）。
- 法律・条例は「自治体により異なる」ことを明記し、具体的な数値（例：面積・高さの基準）は代表例として「例えば〇〇市では」と書かず、一般論として「多くの自治体では」の範囲で書く。断定しない。
- 他社名・他社サイト名は出さない。

## 記事データの形式
`GuideArticle` 型（data/guides/types.ts）。配列に1記事1オブジェクトで追加する。

- slug：英小文字とハイフン。URL になる。
- title：H1。32〜45文字程度。主キーワードを先頭付近に。「｜」で補足を付けてよい。
- metaTitle：<title>。末尾は必ず「｜店舗看板ナビ」。60文字以内目安。
- description：120〜160文字。主キーワード・補助キーワードを自然に含め、記事を読むメリットと「製作のみOK・全国施工」を一言。
- keywords：狙うキーワード配列（表示されない）。
- publishedAt：公開する日（例 "2026-12-28"）。直したときは updatedAt を足す。
- hero：下記「使える画像」から選ぶ。alt は内容を具体的に。
- summary：3〜4項目。「この記事でわかること」。
- body：Markdown サブセット（下記）。本文 3,000〜4,500 文字（表・箇条書き含む）。H2 を 5〜8 個。
- faqs：3〜5問。質問は検索されそうな言い回し。回答は 80〜160 文字。
- related.signTypes：関連する看板種類 slug（plate-sign, acrylic-sign, karup-letter, stainless-letter, channel-letter, storefront-banner, window-sign, stand-sign, projecting-sign, original-nobori, freestanding-sign）から 2〜4 個。
- related.industries：関連業種 slug（restaurant, beauty-salon, osteopathic-clinic, medical-clinic, real-estate, cram-school, office, factory-warehouse）から 0〜3 個。
- related.services：関連サービスへのリンク 1〜3 個。href は ROUTES.* を使う（price, installation, productionOnly, photoConsult, diagnosis, flow, inspection, removal, repair, design）。
- related.guides：関連記事 slug 2〜3 個（下記「記事一覧」から）。
- ec：EC送客リンク。`EC_LINKS.xxx`（data/guides/ec-links.ts）から 0〜4 個。資材・既製品の話題がある記事では必ず入れる。
- cta：記事に合わせた CTA 文言と st（フォームの「看板の種類」初期値。signTypes の name か「複数の看板をまとめて相談」「わからない・相談して決めたい」）。
- featured：基本 false（指定された記事のみ true）。

## 本文 Markdown で使えるもの
- `## 見出し` / `### 小見出し`
- 段落（1行＝1段落。行内改行はしない）
- `- 箇条書き` / `1. 番号付き`
- 表：`| 列 | 列 |` ＋ 2行目に `| --- | --- |`。3列以上の表は、スマホでは「1行＝1枚のカード」に変わる。くらべたい物（やり方・看板の種類）を**行**に置くと、カードになっても読みやすい（列に置くと、合計がばらばらになる）
- 表のマスは短く：**1マスに1つのことだけ**書き、くわしい条件や別の値段は表の下に文章で足す。項目名・金額・期間は、PCでは途中で折れずに1行で出る（目安は、3列の表で項目名12文字・中身9文字、4列で9・6文字、5列で6・5文字まで。数字は1文字を約0.6文字と数える）。「インクジェット出力シート」のように長いひとつながりの語は、ほかの列をせまくするので短く言いかえる。
- `> **ポイント**：〜` 引用はポイント枠として表示される
- `**太字**`、`[リンク文言](/sign-types/plate-sign)`（内部リンクは相対パス、ECは `https://www.trade-sign.com/...` の絶対URL）
- 画像：`![alt](/images/...jpg "キャプション")` を 2〜4 枚。パスは「使える画像」から。
- `[[cta]]`：相談CTAカードを挿入（本文の真ん中あたりに 1 回）
- `[[ec]]`：EC送客ボックスを挿入（ec を指定した記事で、資材の話の直後に 1 回。入れなければ本文末尾に自動表示）
- 図を差し込む記号（知らない人には文章より先に図を見せる）：`[[map]]`（店のどこに何が付くか）、`[[dresser]]`（同じ店に看板を付け替え）、`[[look:led-sign]]`（その看板が付いた店）、`[[anatomy:led-sign]]`（つくりの図）、`[[colors]]`、`[[fonts]]`、`[[spots:parking]]`（1枚の絵に番号を置いて説明）、`[[pair:inuki]]`（2枚を見くらべる）。spots と pair の中身は `data/article-figures.ts` に足す
- **題名は「主題｜副題」の形で書く**：「｜」の前が大きな見出し、後ろが一段小さい副題になる。主題は全角13文字くらいまでだと、スマホで1行に収まる。スマホでは、そのすぐ下に代表画像が出る
- テンプレートリテラル内なので、バッククォート `\`` と `${` は使わない。画像パスは `${ST}/...` の形で変数を使ってよい（ST = "/images/sign-types"）。

## 記事の構成テンプレート
1. 導入（結論を先に。2〜3段落）
2. 基礎（定義・種類・考え方）
3. 本題（表や手順で具体的に）
4. `[[cta]]`
5. 価格・費用・注意点
6. 業種別・ケース別の具体例（店舗オーナー目線）
7. まとめ：「迷ったら写真を送ってください」＋関連LPへのリンク 2〜3 本（本文中のリンクは合計 5〜10 本）

## 事実シート（税込目安・この値だけ使う）

**大きさと言葉の書き方**：大きさは「横180×縦60cm」「直径60cm」「高さ20cm」と書く（W1800、φ600、H200 は使わない。厚みだけは mm。例外は、印刷データの作り方の記事だけ）。専門用語は普通の言葉に言い換える（面板→印刷した板・表の面、非電飾→光らないタイプ、文字高→文字の高さ、視認性→読みやすさ・見つけやすさ、ファサード→お店の正面。言葉そのものを探して来る人がいるときだけ、最初に一度だけ添えて説明する）。

**金額を書く前に**：セットの合計は、下の値を足して確かめる（取り付けを同じ日にまとめるなら、施工費は1回ぶん）。「〜」が付く合計は、いちばん安い組み合わせの足し算にする。

### 製作費
- プレート看板（アルミ複合板）：7,480円〜（横60×縦45cm）。横182×縦60cm で約1.5万円〜（取り付け込み約4.8万円〜）。いちばん小さいものの取り付け込みは約4万円〜。耐用年数 屋外5〜10年
- アクリル看板：9,020円〜（横30×縦20cm）。施工込み約4.2万円〜
- カルプ文字：6文字・高さ20cm（ローマ字・白・厚み20mm・シート貼り）で 39,160円〜。施工込み約7.2万円〜
- ステンレス切文字：6文字・高さ20cm で 46,860円〜。施工込み約8万円〜
- チャンネル文字（LED箱文字）：1文字約2万円〜、6文字・高さ20cm で約14万円〜。施工込み約21万円〜。LED寿命 約4万時間
- 突き出し看板：光らないタイプ 25,190円〜（直径45cm 38,610円〜）、LED 45,650円〜（直径60cm 59,950円〜）。施工込みは約5.8万円〜、LEDの直径44cmで約7.9万円〜、直径60cmで約9.3万円〜
- 店頭幕：7,040円〜。縦型 横90×縦180cm で 10,010円〜。施工込み約4万円〜。横断幕（メッシュ）13,090円〜
- スタンド看板：本体 6,820円〜、印刷した板つき約1.5万円〜（A1片面は約2万円〜）。電飾スタンドは印刷した板つき約5.7万円〜（本体だけ41,305円〜）。板だけの作り直し 5,500円〜。印刷用データがないときはデザイン費が別
- ウィンドウサイン：3,300円〜/m²。すりガラス調 2m²＋文字 1m² で約14,300円〜。施工込み約4.4万円〜
- オリジナルのぼり：1,562円〜/枚、10枚以上 693〜880円/枚。5枚＋ポールセット約14,000円
- 自立看板：小型 45,210円〜（施工込み約10万円〜）、ポールサイン 25万円〜（施工込み約36万円〜）
- 壁面電飾看板（内照式）：横180×縦60cm で約15万円〜（製作）
### 施工・諸費用
- 施工費：33,000円〜（職人1名・半日）。諸経費の上乗せはしない。製作＋施工のセットは製作費＋33,000円が目安。職人2名（幅2m以上の板、チャンネル文字と突き出し看板をまとめて付けるときなど）は66,000円
- 高所作業車：33,000〜66,000円
- 現地調査：基本無料（足場・作業車が必要な場合 16,500円〜）
- 既存看板の撤去・処分：33,000円〜
- 道路使用許可申請（代行）：33,000円〜
- デザイン費：文字だけ 3,000円〜／ロゴ・写真配置 8,800円〜／イラスト・写真組み合わせ 13,200円〜／ゼロから 22,000円〜
### 納期
- のぼり 5〜7営業日、店頭幕 最短5営業日、スタンド看板 最短当日〜7営業日、ウィンドウサイン 3〜7営業日、プレート看板 7〜10営業日、突き出し看板 5〜10営業日、アクリル 10〜14営業日、カルプ 10〜14営業日、ステンレス 2〜3週間、チャンネル文字 3〜5週間、自立看板 3〜6週間
### サービス
- 製作のみ大歓迎（取付はご自身・他業者でも可）。施工・点検・撤去は全国47都道府県対応
- 相談・見積もり無料。写真を送れば翌営業日までに提案と概算。LINE・フォーム 24時間受付、電話 平日9:00〜（終わりの時刻は記事に書かない）（番号は書かない。コンポーネントが表示する）
- 運営：株式会社トレード（1990年創業、看板通販サインシティ運営、東証上場グリーンクロスグループ）。拠点：名古屋・東京・千葉・大阪・福岡・札幌
- 既製品・資材は「看板通販サインシティ」（https://www.trade-sign.com/）へ。ネット最安値に挑戦中、1点から購入可
### 通販の価格（サインシティの商品ページで 2026-12-28 に確認。税込。書くときは「2026年12月時点」と添える）
- 駐車場用の商品 約2,500点（/parkingsign/）。デザイン済みの板は約1,000種類で、電話番号や区画番号の入れ替えができる：横30×縦7.5cm 1,100円、横30×縦45cm 3,190円、横45×縦60cm 5,500円、横60×縦91cm 7,920円
- 満車・空車の札が付いた看板（横91×縦60cm）12,870円〜、駐車場ののぼり 1,562円〜、路面に貼る番号 633円〜、路面表示のシート 3,520円〜
- 木製・木目のスタンド（/main/wooden/index.html）：木製の手書きスタンド（A型・片面）4,917円〜、両面の黒板スタンド 4,983円〜、アンティーク調のA型 11,352円、黒板サインボード（横90×縦120cm）18,480円、屋外用の木目スタンド（A1・両面）36,190円、木製イーゼル 5,148円〜。天然木の板だけの売り場（/itazai/09/）は商品が無いので案内しない
- のれん（/curtain/04/）：「生そば」5,632円、「いらっしゃいませ」5,940円
- 室内用の光る丸い吊り看板（/largesign/09/）：直径45cm 片面55,000円〜・両面58,080円〜、直径60cm 両面・黒 60,885円〜。**室内用なので、外に付ける話には使わない**。取扱説明では、床から看板の下まで2.2m以上あける
- メニュー用の台と額：メニュースタンド（/menustand/）屋外用の防雨タイプ・A3 12,430円、LEDライト付きA2 48,840円。壁付けのポスターフレーム・屋外用（/posterflame/19/）B3 5,940円〜、A2 6,187円〜、B2 7,810円〜、A1 8,662円〜、B1 11,495円〜。手書きの黒板スタンド（両面・高さ75cm）5,060円〜（/blackboard/02/）
### 一般知識（書いてよい範囲）
- 消費税1%（国税庁の資料で 2026-12-28 に確認）：2027年4月1日〜2029年3月31日の2年間、飲食料品の消費税が8%から1%に。**持ち帰り・出前・宅配は1%、店内での飲食と酒類は10%のまま**。お客様に見せる値段は税込で書く（税抜だけ・「＋税」だけは不可。税抜を並べて書くのはよい）。1円未満の端数は、切り捨て・四捨五入・切り上げのどれでもよい。間に合わない事情があるときは、2027年2月1日〜5月31日に限り、支払う金額をまちがえないような掲示をすれば、8%か1%の税込表示が認められる（事情がないのに貼り替えないのは不可）。終わるとき（2029年2月1日〜5月31日）にも同じ特例がある。税の扱いは断定しすぎず「くわしくは国税庁の案内へ」「税務署か税理士へ」と添える。出典：国税庁「飲食料品の消費税率の引下げ」https://www.nta.go.jp/taxes/shiraberu/zeimokubetsu/shohi/keigenzeiritsu/zeiritsuhikisage.htm
- 吊り下げ看板：床から看板の下まで2.2m以上（店の中）。歩道の上に出るときは2.5m以上が目安で、道路占用許可が関係する。外では2か所以上で吊る（1か所だと回って読めない）。天井の石こうの板だけに留めない。電気の線をつなぐ工事は電気工事士の仕事
- 木の看板：雨ざらしで手入れをしないと数年で色あせと割れ。軒下に付け、数年ごとに塗り直す。**本物の木の看板を当社で作れるかは未確認**なので、「まずご相談ください」と書く（断言しない）
- 屋外広告物：屋外広告物法に基づき各都道府県・政令市・中核市などが条例を定める。一定の大きさ（多くの自治体で表示面積の合計が一定㎡を超える場合）や高さ（地上4mを超えるなど）で許可申請が必要。禁止区域・許可区域の区分がある。許可には手数料と更新がある。一定規模以上の看板は設置後に有資格者（屋外広告士等）による定期点検・報告を求める自治体が増えている。2015年の札幌の看板落下事故以降、安全点検の義務化が進んだ。
- 整骨院・接骨院・鍼灸院の看板の文言：広告できる内容が法律（柔道整復師法24条、あはき法7条）で限られる。書けるのは院名、場所、電話番号、受付時間、休診日、ほねつぎ・接骨／はり・きゅう、予約制、夜間や休日の施術、出張、駐車場など。**症状名・料金・「交通事故治療」「各種保険取扱い」は文例にしない**（違反の例に挙げる自治体がある。2026-12-28 に全ページの文例から外した）。整体院は対象外だが「治療」「治る」は使えない。医療機関は医療広告ガイドライン。歯科で看板に出せる科名は、歯科・小児歯科・矯正歯科・歯科口腔外科。
- 道路使用許可：道路上に作業車・足場を置く施工は警察署への道路使用許可が必要。突き出し看板が道路上空に出る場合は道路占用許可が必要な場合がある。
- 減価償却：看板は「構築物」（野立て・ポール看板など土地に設置：金属製20年、その他10年）、「器具及び備品」（スタンド看板・ネオン等 3年、看板・ネオンサイン・気球は3年）、建物附属設備（建物に固定するもの）に分類されるのが一般的。10万円未満は消耗品費で一括経費、10万円以上20万円未満は一括償却資産（3年）、青色申告の中小企業は30万円未満を少額減価償却資産として一括損金（年300万円まで）。実際の処理は税理士に確認を。勘定科目は「広告宣伝費」（短期の販促物・のぼり等）、「消耗品費」、「工具器具備品」「構築物」「建物附属設備」など。
- 看板の耐用年数（実用）：アルミ複合板 5〜10年、カッティングシート 屋外3〜7年（長期耐候品は7〜10年）、インクジェット出力シート 3〜5年（ラミネートで延長）、ターポリン 2〜3年、のぼり 3〜6か月、LEDモジュール 4〜6万時間、蛍光灯 1〜2年、FFシート 10年前後、ステンレス 20年以上
- 文字の大きさと読める距離の目安：文字の高さ 1cm あたり約 4〜5m 読める（10cmで40〜50m、30cmで約120m）。車からは歩行者の 1.5〜2 倍の大きさが必要。
- 配色：背景と文字の明るさの差が、読みやすさを決める。黄×黒、白×紺、白×赤、黒×白が読みやすい。反対の色どうしは目立つがチカチカしやすいので、明るさの差も付ける。
- フォント：ゴシック体（太め）は遠くから読みやすい。明朝・筆文字は和食・高級感。丸ゴシックは親しみ。看板では細い書体・装飾書体は避ける。英字はサンセリフ。
- データ入稿：Illustrator（ai）推奨、文字はアウトライン化、CMYK、実寸または 1/10、解像度は実寸で 100〜150dpi 程度、ラスター画像は実寸 100dpi 以上、PDF/PNG でも可（JPGは文字が粗くなりやすい）。Canva のデータも PDF で入稿可。
- アルミ複合板：ポリエチレン樹脂を薄いアルミ板で挟んだ複合板。厚み 3mm が看板の標準（2mm、5mm も）。定尺 910×1820mm（3×6判）、1000×2000mm、1220×2440mm（4×8判）。軽い（3mmで約 3.6〜4kg/㎡程度）、錆びない、カッターで切り込みを入れて折れる、丸ノコ・トリマーで切断。屋外 10 年程度。両面テープ＋ビスで固定。デメリット：傷が付くと凹む、強い衝撃で凹む、大判は反り対策（枠）が必要。
- カッティングシート：塩ビ製の粘着シートを文字やロゴの形にカットして貼るもの。屋外用は 3〜7 年、長期耐候で 7〜10 年。水貼り（スプレーで中性洗剤を薄めた水）とドライ貼りがある。貼る面を脱脂（アルコール）、リタックシート（転写シート）で位置決め、スキージで中心から外へ圧着、気温 10℃以上が望ましい。剥がすときはドライヤーで温めて、糊残りはシール剥がしやアルコール。
- のぼり：標準サイズ 横60×縦180cm、ジャンボ 横90×縦270cm、ミニのぼり 横10×縦30cm 前後。ポール 3m 伸縮、注水台 10〜15L。風対策は注水台の水量と「チチ（ポールを通す輪）」の数、横棒。
- A型看板：板の大きさは A1（59×84cm）、B2（52×73cm）、A2（42×59cm）が一般的。屋外用はアルミ製で注水式ウエイト付きが安心。風速目安：注水台なしでは風速 5〜7m で倒れることがある。
- 看板の照明：LED スポットライト（アーム式）で外から照らす、内照式、バックライト。電気代の目安：LED 20W ×10時間×30日 ≒ 6kWh ≒ 約180〜200円/月（1kWh 31円換算）。蛍光灯の電飾看板は、幅180cm で 40W×2本くらい。LED 化で消費電力は 1/2〜1/3。
- 落下事故・台風：風圧は面積に比例し、風速の2乗に比例。台風前はスタンド看板・のぼりを屋内へ。突き出し看板のアンカー・ブラケットのサビ、電飾看板の表の面の割れ、アクリルの傷みが落下原因の典型。年1回の目視点検、3年に1回の専門点検が目安。
- 撤去：壁面看板の撤去は 33,000円〜（小型・1名半日）。突き出し看板・電飾看板は高所作業車が必要な場合 +33,000〜66,000円。電気工事（配線撤去・絶縁処理）が必要。撤去後の壁の補修（ビス穴の埋め・塗装）は別途。産業廃棄物として処分（アルミ・鉄・アクリル・LED）。テナント退去時は原状回復の範囲を契約書で確認。自立看板は基礎の撤去（はつり・埋め戻し）で費用が上がる。

## 使える画像（public 配下の絶対パス。ST = "/images/sign-types"）

**使う前に必ず写真を開いて見る。** 説明（alt とキャプション）には、その写真に写っているものだけを書く。ファイル名から想像して書くと、写っていないものを説明してしまう（2026-12 に100か所以上直した）。

- ヒーロー汎用：/images/hero/hero-storefront-main.jpg（店舗ファサード全般）, /images/hero/hero-dimensional-letter.jpg（立体文字）, /images/hero/hero-promotion-sign.jpg（販促看板）, /images/hero/hero-photo-consult.jpg（写真相談）
- 価格帯：/images/price-ranges/budget-small.jpg, budget-medium.jpg, budget-large.jpg, budget-premium.jpg
- 業種：/images/industries/restaurant.jpg, beauty-salon.jpg, osteopathic-clinic.jpg, medical-clinic.jpg, real-estate.jpg, cram-school.jpg, office.jpg, factory-warehouse.jpg
- 種類代表：${ST}/plate-sign.jpg, acrylic-sign.jpg, karup-letter.jpg, stainless-letter.jpg, channel-letter.jpg, storefront-banner.jpg, window-sign.jpg, stand-sign.jpg, projecting-sign.jpg, original-nobori-flag.jpg, freestanding-sign.jpg
- チャンネル文字：${ST}/channel-letter/ hero.jpg, gallery-orvena-lit.jpg, gallery-ramen-red.jpg, gallery-elnoa-backlit.jpg, gallery-yuimaru-dental.jpg, gallery-nexel.jpg, light-back.jpg, light-front.jpg, light-spot.jpg, luco-day.jpg, luco-front.jpg, install-anchor.jpg, install-crane.jpg, install-highwork.jpg, install-tape.jpg, install-template.jpg, make-letters.jpg, make-wiring.jpg, flow-design.jpg, flow-ar.jpg, var-box.jpg, var-karup.jpg, var-stainless.jpg
- 突き出し看板：${ST}/projecting-sign/ hero.jpg, gallery-yakitori-night.jpg, gallery-cafe-yellow.jpg, gallery-izakaya.jpg, gallery-dental.jpg, gallery-seitai-led.jpg, gallery-bar-night.jpg, install-highwork.jpg, install-scaffold.jpg, spec-size.jpg, whatis-street.jpg, product-led-cafe.jpg, product-square-led-pizza.jpg
- スタンド看板：${ST}/stand-sign/ var-a-white.jpg, var-a-black.jpg, var-chalk.jpg, var-poster.jpg, var-t-type.jpg, var-led-cafe.jpg, var-led-sushi.jpg, var-led-pharmacy.jpg, design-nail.jpg, design-happyhour.jpg, design-sumai.jpg, case-fukuju.jpg
- 店頭幕：${ST}/storefront-banner/ hero.jpg, gallery-ramen-isshin.jpg, gallery-yakiniku.jpg, gallery-grand-open.jpg, gallery-bakery.jpg, gallery-karaage.jpg, spec-grommet.jpg, spec-rope.jpg, spec-mesh.jpg, spec-size.jpg, var-noren.jpg, whatis-print.jpg, whatis-install.jpg, consult.jpg, flow-design.jpg, case-kitchen-car.jpg, gallery-crepe-car.jpg
- ウィンドウサイン：${ST}/window-sign/ hero.jpg, gallery-fudosan.jpg, gallery-dental.jpg, gallery-juku.jpg, gallery-nail.jpg, gallery-ramen.jpg, gallery-zeirishi.jpg, var-frosted-office.jpg, var-hair-salon.jpg, install-measure.jpg, install-open.jpg, whatis-cutting.jpg, whatis-tools.jpg, flow-consult.jpg
- のぼり：${ST}/original-nobori/ case-crepe-wagon.jpg, case-kakigori-car.jpg（ソフトクリーム・かき氷ののぼり）, case-kitchen-car-event.jpg（韓国料理）。case-event-park.jpg（のぼりはほとんど写っていない）と case-green-banners.jpg（もみほぐしの緑の布幕）は、のぼりの説明には使わない
- 作った画像（のぼり・駐車場・工場など）：/images/explain/scene/ nobori-lunch.jpg, nobori-ramen.jpg, nobori-juku.jpg, nobori-school.jpg, nobori-house.jpg, nobori-seitai.jpg, nobori-ready.jpg, nobori-event.jpg, nobori-large.jpg, nobori-both.jpg, nobori-mini.jpg, pole-parking.jpg, stand-plate.jpg, banner-tate.jpg, yard-factory.jpg, magnet-car.jpg, parking-map.jpg（歯科医院の駐車場の見取り図）, parking-fence.jpg（フェンスに付けた駐車場の看板6枚）, inuki-old.jpg（前の店の色あせた看板が残る空き店舗）, inuki-swap.jpg（面を外してLEDが見える電飾看板と、立てかけた新しい面）, inuki-fit.jpg（新しい面を箱にはめているところ）, open-day.jpg（開店の日の幕・のぼり・スタンド看板）
- 作った画像（木の看板・吊り下げ看板）：/images/explain/scene/ wood-soba.jpg（一枚板に「そば処 木むら」、紺ののれん）, wood-letters.jpg（木の板3枚。上から彫る・印刷・立体文字）, wood-real.jpg・wood-print.jpg（本物の木と、木目を印刷した板の角）, wood-new.jpg・wood-old.jpg（同じ看板の新品と、灰色にあせて割れた姿）, hang-cafe.jpg（れんがの壁から鎖で下げた「COFFEE」）, hang-places.jpg（パン屋の4か所）, hang-inside.jpg（店内の「ご注文はこちら」「お手洗い」）, hang-height.jpg（床から2.2mの図）, hang-round.jpg（室内の光る丸型「CAFE」）, hang-one.jpg・hang-two.jpg（1か所吊りと2か所吊り）
- 自立看板：${ST}/freestanding-sign/ hero.jpg, gallery-clinic-large.jpg, gallery-dental-road.jpg, gallery-factory.jpg, gallery-pole-yellow.jpg, gallery-pole-yellow-night.jpg, gallery-apartment.jpg, gallery-laundry.jpg, const-foundation.jpg, const-crane.jpg, const-anchor.jpg, const-excavator.jpg, make-welding.jpg, make-led.jpg
- ステンレス切文字：${ST}/stainless-letter/ hero.jpg, case-01.jpg〜case-06.jpg, finish-hairline.jpg, finish-mirror.jpg, finish-paint.jpg, mounting-bolt.jpg, mounting-tape.jpg
- 写真ガイド：/images/photo-guide/ 配下（ls で確認）

## 記事一覧（slug → カテゴリ）
basics: types-of-signs, sign-materials, sign-size-guide, sign-in-english, led-sign-basics, facade-design, parking-signs, wooden-signs, hanging-signs
cost: sign-cost, sign-estimate-guide, useful-life-and-depreciation, sign-removal-cost, led-sign-electricity, how-to-choose-sign-company
design: sign-design-tips, sign-fonts, sign-colors, sign-copywriting, print-data-guide, nobori-design-tips, chalkboard-sign-tips, menu-signs
rules: outdoor-advertisement-ordinance, road-use-permit, tenant-sign-rules, sign-inspection-guide, food-tax-menu-prices
diy-materials: diy-sign, aluminum-composite-panel, cutting-sheet-how-to, nobori-size-guide, nobori-pole-stand, a-frame-sign-guide, open-close-sign, magnet-sheet-guide
opening: restaurant-opening-checklist, kitchen-car-signs, clinic-opening-signs, salon-opening-signs, sign-marketing, sign-for-second-floor, inuki-store-signs, sign-lead-time
maintenance: sign-lifespan, sign-typhoon-safety, sign-repair-guide, sign-removal-flow

## 各記事の仕様（slug／タイトル方向性／主キーワード／ヒーロー画像／EC／関連）

### basics（data/guides/articles/basics.ts に追記。types-of-signs は作成済み）
- sign-materials：看板の素材・材料一覧｜アルミ複合板・アクリル・ステンレス・木・ターポリンの特徴と向き不向き／KW: 看板 素材, 看板 材料, ステンレス アルミ 違い, ターポリン, スチレンボード とは, アルミ複合板 看板／hero: ${ST}/channel-letter/var-stainless.jpg／EC: alumiboard, cuttingsheet, styreneboard, tarpaulin／signTypes: plate-sign, acrylic-sign, stainless-letter, storefront-banner
- sign-size-guide：看板のサイズと文字の大きさの決め方｜視認距離・業種別の目安早見表／KW: 看板 サイズ, 看板 文字 大きさ, 視認距離, A型看板 サイズ, 袖看板 サイズ／hero: ${ST}/projecting-sign/spec-size.jpg／EC: standA／signTypes: plate-sign, projecting-sign, stand-sign, freestanding-sign
- sign-in-english：看板の英語表記｜OPEN/CLOSED・営業時間・業種名の正しい英語と併記デザインのコツ／KW: 看板 英語, 看板 英語で, 営業中 英語, 看板 英語表記／hero: ${ST}/window-sign/install-open.jpg／EC: wallsign／signTypes: window-sign, stand-sign, plate-sign／services: design
- led-sign-basics：電飾看板・LED看板の種類と選び方｜内照式・チャンネル文字・LEDネオンの違いと価格／KW: 電飾看板, LED看板, 内照式看板, 光る看板, ネオン看板, 看板 照明, 看板 ライト／hero: ${ST}/channel-letter/light-front.jpg／EC: lightingStand, lighting／signTypes: channel-letter, projecting-sign, stand-sign／services: repair, installation
- facade-design：店舗ファサードデザインの基本｜看板と外観で「入りたくなる店」をつくる考え方／KW: ファサード デザイン, ファサード とは, 店舗 外観 デザイン, ファサード看板／hero: /images/hero/hero-storefront-main.jpg／signTypes: plate-sign, channel-letter, window-sign, storefront-banner／industries: restaurant, beauty-salon／services: design, photoConsult

### cost（data/guides/articles/cost.ts）
- sign-cost（featured: true）：看板の費用相場｜種類別の製作費・施工費・デザイン費の内訳と安く抑えるコツ／KW: 看板 費用, 看板 値段, 看板 製作 費用, 看板 設置 費用, 看板 価格, 看板 相場, 看板 工事 費用／hero: /images/price-ranges/budget-medium.jpg／signTypes: plate-sign, projecting-sign, stand-sign, channel-letter／services: price, productionOnly, installation
- sign-estimate-guide：看板の見積もりの見方｜内訳の項目・相見積もりで比較するポイント・安くする交渉のコツ／KW: 看板 見積もり, 看板 見積 内訳, 看板 相見積もり／hero: ${ST}/storefront-banner/consult.jpg／services: flow, price
- useful-life-and-depreciation：看板の耐用年数と減価償却・勘定科目｜構築物？器具備品？経理処理をわかりやすく解説／KW: 看板 耐用年数, 看板 減価償却, 看板 勘定科目, 看板 固定資産, 看板 経費／hero: /images/industries/office.jpg／signTypes: freestanding-sign, stand-sign, channel-letter／services: price
- sign-removal-cost：看板撤去の費用相場｜種類別の料金・処分費・原状回復の注意点と安くする方法／KW: 看板 撤去 費用, 看板 撤去, 看板 処分 費用／hero: ${ST}/channel-letter/install-highwork.jpg／signTypes: projecting-sign, freestanding-sign, channel-letter／services: removal, repair
- led-sign-electricity：電飾看板の電気代はいくら？LED化で1/3に｜計算方法と蛍光灯からの交換費用／KW: 電飾看板 電気代, 看板 電気代, 看板 LED 交換, 看板 蛍光灯／hero: ${ST}/channel-letter/light-back.jpg／EC: lighting／signTypes: channel-letter, projecting-sign／services: repair
- how-to-choose-sign-company：看板業者の選び方｜失敗しない7つのチェックポイントと「製作のみ」「ネット注文」の活用法／KW: 看板 業者, 看板屋, 看板 製作 会社, 看板 専門店, 看板 注文, 看板 通販／hero: ${ST}/storefront-banner/flow-design.jpg／services: flow, productionOnly, installation, company（href は ROUTES.company）

### design（data/guides/articles/design.ts）
- sign-design-tips（featured: true）：目を引く看板デザインのコツ10選｜集客できる看板の作り方を事例つきで解説／KW: 看板 デザイン, 看板 デザイン おしゃれ, 目を引く看板デザイン, 目立つ看板, お店の看板 デザイン, 飲食店 看板 デザイン／hero: ${ST}/projecting-sign/gallery-cafe-yellow.jpg／signTypes: plate-sign, projecting-sign, channel-letter, stand-sign／industries: restaurant, beauty-salon／services: design, photoConsult
- sign-fonts：看板に使うフォントの選び方｜読みやすい書体・業種別おすすめ・無料フォントの注意点／KW: 看板 フォント, 看板 文字, 看板 書体, フォント 見やすい, 看板 フォント 無料／hero: ${ST}/channel-letter/gallery-shizuku.jpg／signTypes: karup-letter, stainless-letter, channel-letter／services: design
- sign-colors：看板の配色｜目立つ色の組み合わせと補色・反対色の使い方（早見表つき）／KW: 看板 目立つ 色, 看板 色, 補色, 反対色, 看板 配色／hero: ${ST}/freestanding-sign/gallery-pole-yellow.jpg／signTypes: plate-sign, storefront-banner, stand-sign／services: design
- sign-copywriting：看板に載せる文言のアイデア集｜業種別の例文と「入りたくなる」一言の作り方／KW: 看板 文言, 看板 キャッチコピー, 看板 言葉, 看板 文字 例, 看板 文章／hero: ${ST}/stand-sign/design-happyhour.jpg／signTypes: stand-sign, storefront-banner, original-nobori／industries: restaurant, osteopathic-clinic, real-estate／EC: nobori, standA
- print-data-guide：看板デザインデータの入稿ガイド｜Illustrator・Canva・PDFの作り方と解像度・色の注意点／KW: 看板 入稿, 看板 データ 作り方, 看板 解像度, 看板 イラストレーター, 看板 canva／hero: ${ST}/storefront-banner/whatis-print.jpg／signTypes: plate-sign, storefront-banner, original-nobori／services: flow, design, productionOnly
- nobori-design-tips：のぼり旗デザインのコツ｜遠くから読める文字・色・レイアウトと業種別の例／KW: のぼり デザイン, のぼり デザイン コツ, のぼり 作成, のぼり 文字, おしゃれ のぼり／hero: ${ST}/original-nobori/case-green-banners.jpg／EC: nobori, noboriPole／signTypes: original-nobori／industries: restaurant, real-estate
- chalkboard-sign-tips：黒板看板・手書き看板の書き方｜カフェ・バーで映えるレイアウトと道具・雨対策／KW: 手書き看板, 黒板看板, 黒板 看板 書き方, カフェ 看板 手書き／hero: ${ST}/stand-sign/var-chalk.jpg／EC: blackboard, standA／signTypes: stand-sign／industries: restaurant

### rules（data/guides/articles/rules.ts）
- outdoor-advertisement-ordinance（featured: true）：屋外広告物条例と許可申請｜看板を出す前に確認すべきルール・申請の流れ・費用／KW: 屋外広告物, 屋外広告物 条例, 屋外広告物 申請, 屋外広告物 許可申請, 看板 設置 許可, 看板 条例, 屋外広告物 申請不要／hero: ${ST}/freestanding-sign/hero.jpg／signTypes: freestanding-sign, projecting-sign, channel-letter／services: installation, inspection
- road-use-permit：看板工事の道路使用許可・道路占用許可｜必要なケース・申請の流れ・費用／KW: 看板 道路使用許可, 道路占用許可 看板, 突き出し看板 道路, 看板 工事 許可／hero: ${ST}/projecting-sign/install-highwork.jpg／signTypes: projecting-sign, channel-letter／services: installation
- tenant-sign-rules：テナントの看板ルール｜設置前に確認する契約事項・管理規約・退去時の原状回復／KW: テナント 看板, 看板 原状回復, 看板 大家 許可, 2階 看板, 看板 穴あけ／hero: ${ST}/projecting-sign/whatis-street.jpg／signTypes: projecting-sign, window-sign, karup-letter／services: removal, installation
- sign-inspection-guide：看板の点検義務と安全点検｜屋外広告物の定期点検・落下事故を防ぐチェック項目・費用／KW: 看板 点検, 屋外広告物 点検, 看板 落下, 看板 点検 義務, 看板 安全点検, 看板 点検 費用／hero: ${ST}/channel-letter/install-anchor.jpg／signTypes: projecting-sign, channel-letter, freestanding-sign／services: inspection, repair

### diy-materials（data/guides/articles/diy-materials.ts）
- diy-sign：看板の作り方｜自作・DIYで失敗しない手順と材料・費用（アルミ複合板＋カッティングシート）／KW: 看板 作り方, 看板 DIY, 看板 自作, 手作り看板, 看板 手作り, 立て看板 作り方／hero: ${ST}/window-sign/whatis-tools.jpg／EC: alumiboard, cuttingsheet, tape, standA／signTypes: plate-sign, stand-sign／services: productionOnly
- aluminum-composite-panel：アルミ複合板とは｜看板に使われる理由・サイズ・厚み・価格・切り方・固定方法／KW: アルミ複合板 とは, アルミ複合板 サイズ, アルミ複合板 厚み, アルミ複合板 カット, アルミ複合板 デメリット, アルミ複合板 看板, アルミ複合板 固定方法／hero: ${ST}/plate-sign.jpg／EC: alumiboard, tape, cuttingsheet／signTypes: plate-sign, freestanding-sign
- cutting-sheet-how-to：カッティングシートの貼り方・剥がし方｜気泡を入れないコツと屋外用の選び方／KW: カッティングシート 貼り方, カッティングシート とは, カッティングシート 剥がし方, カッティングシート 屋外用, カッティングシート 看板／hero: ${ST}/window-sign/whatis-cutting.jpg／EC: cuttingsheet, alumiboard, glass／signTypes: window-sign, plate-sign
- nobori-size-guide：のぼり旗のサイズと選び方｜標準・ジャンボ・ミニの寸法、生地、枚数の目安／KW: のぼり サイズ, のぼり とは, ミニのぼり, のぼり旗 サイズ, のぼり 生地／hero: ${ST}/original-nobori/case-event-park.jpg／EC: nobori, noboriPole／signTypes: original-nobori
- nobori-pole-stand：のぼりポール・土台（注水台）の選び方｜風で倒れない設置方法と価格／KW: のぼり ポール, のぼり 土台, のぼり スタンド, のぼり旗 ポール, のぼり 風 対策／hero: ${ST}/original-nobori/case-kitchen-car-event.jpg／EC: noboriPole, nobori／signTypes: original-nobori
- a-frame-sign-guide：A型看板の選び方｜サイズ・素材・屋外用の条件・風対策と価格の目安／KW: A型看板, a 看板 とは, スタンド看板 おしゃれ, 看板 スタンド 屋外, A型看板 サイズ, 立て看板／hero: ${ST}/stand-sign/var-a-white.jpg／EC: standA, lightingStand, posterFrame／signTypes: stand-sign
- open-close-sign：営業中・OPEN/CLOSED看板の選び方｜既製品・オリジナル・LEDの違いと設置場所／KW: オープンクローズ看板, 営業中 看板, open 看板, 準備中 看板／hero: ${ST}/window-sign/install-open.jpg／EC: wallsign, lightingStand, standA／signTypes: window-sign, stand-sign
- magnet-sheet-guide：マグネットシート看板の使い方｜車・キッチンカー・什器に貼る広告の作り方と注意点／KW: マグネットシート, マグネット看板, マグネット 車 広告, マグネットシート 印刷／hero: ${ST}/original-nobori/case-kebab-car.jpg／EC: magnet, nobori／signTypes: original-nobori, storefront-banner

### opening（data/guides/articles/opening.ts）
- restaurant-opening-checklist：飲食店開業に必要なもの｜許可・設備・販促の準備チェックリストと看板の優先順位／KW: 飲食店 開業 必要なもの, 飲食店 開業 準備, 飲食店 開業 看板, 店舗 開業／hero: /images/industries/restaurant.jpg／industries: restaurant／signTypes: projecting-sign, stand-sign, storefront-banner／EC: nobori, standA／services: diagnosis, photoConsult
- kitchen-car-signs：キッチンカー開業に必要な看板・のぼり・販促物｜目立つ車体デザインと費用／KW: キッチンカー 開業, キッチンカー 看板, キッチンカー のぼり, キッチンカー デザイン／hero: ${ST}/original-nobori/case-kitchen-car-2.jpg／EC: nobori, magnet, noboriPole, curtain／signTypes: original-nobori, storefront-banner, stand-sign
- clinic-opening-signs：整骨院・整体院の開業と看板｜必要なサインの種類・費用・広告表記のルール／KW: 整骨院 開業, 整骨院 看板, 整体 看板, 治療院 看板／hero: /images/industries/osteopathic-clinic.jpg／industries: osteopathic-clinic, medical-clinic／signTypes: storefront-banner, stand-sign, projecting-sign, window-sign
- salon-opening-signs：ネイル・エステ・美容室の開業と看板｜入りやすいサロンにする看板の組み合わせと費用／KW: ネイルサロン 開業, サロン 看板, 美容室 看板, エステ 看板, ネイル 看板／hero: /images/industries/beauty-salon.jpg／industries: beauty-salon／signTypes: karup-letter, window-sign, stand-sign, projecting-sign
- sign-marketing：看板で集客する方法｜通行人を店に入れる「3つの看板」の役割と効果の測り方／KW: 店舗 集客 方法, 看板 集客, 看板 効果, 店頭 集客／hero: ${ST}/stand-sign/var-led-sushi.jpg／signTypes: projecting-sign, stand-sign, window-sign／services: diagnosis, photoConsult
- sign-for-second-floor：2階・空中階の店舗の看板｜通りから見つけてもらう突き出し看板・ウィンドウ・誘導サインの組み合わせ／KW: 2階 看板, 空中階 看板, 2階 店舗 集客, 袖看板 2階／hero: ${ST}/storefront-banner/case-nail-2f.jpg／signTypes: projecting-sign, window-sign, stand-sign／industries: beauty-salon, cram-school

### maintenance（data/guides/articles/maintenance.ts）
- sign-lifespan：看板の寿命はどれくらい？素材別の耐用年数と長持ちさせるメンテナンス／KW: 看板 寿命, 看板 耐用年数, 看板 劣化, 看板 色あせ, 看板 メンテナンス／hero: ${ST}/channel-letter/luco-day.jpg／signTypes: plate-sign, channel-letter, storefront-banner／services: repair, inspection
- sign-typhoon-safety：看板の台風・強風対策｜落下事故を防ぐ点検ポイントとスタンド看板・のぼりの対処法／KW: 看板 台風, 看板 落下, 看板 風 対策, スタンド看板 風, 看板 飛散／hero: ${ST}/projecting-sign/install-scaffold.jpg／EC: noboriPole, standA／signTypes: projecting-sign, stand-sign, original-nobori／services: inspection, repair
- sign-repair-guide：看板の修理・リニューアル｜LED交換・面板張り替え・シート貼り替えの費用と判断基準／KW: 看板 修理, 看板 張り替え, 看板 LED 交換, 看板 リニューアル, 看板 塗り替え／hero: ${ST}/channel-letter/make-wiring.jpg／signTypes: channel-letter, projecting-sign, plate-sign／services: repair, inspection
- sign-removal-flow：看板撤去のやり方と流れ｜自分でできる範囲・業者に頼む場合・処分方法と費用／KW: 看板 撤去 やり方, 看板 撤去 自分で, 看板 処分 方法, 看板 撤去 流れ／hero: ${ST}/channel-letter/install-crane.jpg／signTypes: projecting-sign, plate-sign, freestanding-sign／services: removal, repair
