# 画像スロット一覧（生成プロンプト付き）

サイト内の「アイコンの代わりに写真を見せる場所」の一覧です。**このファイルは自動生成です**（`node scripts/visual-prompts.mjs`）。編集は `data/visual-slots/*.json` で行ってください。

- スロット数：**112**（生成済み 0 / 未生成 112）
- 未生成のスロットは、既存の施工写真（「現在の代替写真」）を表示しています。

## 受け取り状況

生成画像は**後日まとめて受け取る予定**です（受け取り待ち）。受け取った画像を `public/images/visual/` に置いてこのファイルを再生成すると、下のチェックが自動で付きます。

| 優先度 | 受け取り済み / 全体 |
| --- | --- |
| A（先に作る） | 0 / 55 |
| B | 0 / 44 |
| C | 0 / 13 |

<details><summary>まだ受け取っていない画像の一覧（112件）</summary>

**優先度A**

- [ ] `home-start-diagnosis` — / まずはここから。3つの入り口：30秒で看板診断
- [ ] `home-start-simulator` — / まずはここから。3つの入り口：概算価格シミュレーター
- [ ] `home-start-photo` — / まずはここから。3つの入り口：写真を送って相談
- [ ] `home-service-production` — / 製作のみ・自分で取付・施工込みの違い：製作のみ
- [ ] `home-service-diy` — / 製作のみ・自分で取付・施工込みの違い：自分で取付
- [ ] `home-service-full` — / 製作のみ・自分で取付・施工込みの違い：施工込み
- [ ] `home-more-design` — / デザインから点検・修理・撤去まで：看板デザイン制作
- [ ] `home-more-inspection` — / デザインから点検・修理・撤去まで：看板の点検
- [ ] `home-more-repair` — / デザインから点検・修理・撤去まで：修理・LED交換
- [ ] `home-more-removal` — / デザインから点検・修理・撤去まで：看板の撤去
- [ ] `home-mistake-size` — / よくある失敗と解決策：サイズが小さすぎて遠くから見えない
- [ ] `home-mistake-design` — / よくある失敗と解決策：業種に合わないデザインで集客できない
- [ ] `home-mistake-material` — / よくある失敗と解決策：屋外用でない素材を使い1〜2年で色あせ
- [ ] `home-mistake-cost` — / よくある失敗と解決策：施工後に追加費用が発生してしまう
- [ ] `home-mistake-night` — / よくある失敗と解決策：夜間の集客を考えず昼間しか見えない看板に
- [ ] `home-why-compare` — / 店舗看板ナビが選ばれる理由：11種類の看板を中立に比較
- [ ] `home-why-national` — / 店舗看板ナビが選ばれる理由：全国対応・47都道府県
- [ ] `home-why-beginner` — / 店舗看板ナビが選ばれる理由：看板はじめての方に最適化
- [ ] `home-why-estimate` — / 店舗看板ナビが選ばれる理由：見積もり前に概算がわかる
- [ ] `common-contact-tel` — 全ページ共通（ContactChannels） 電話・LINE・フォームの相談窓口：電話で相談
- [ ] `common-contact-line` — 全ページ共通（ContactChannels） 電話・LINE・フォームの相談窓口：LINEで相談
- [ ] `common-contact-form` — 全ページ共通（ContactChannels） 電話・LINE・フォームの相談窓口：フォームで相談
- [ ] `removal-case-closing` — /service/removal こんなときに、ご相談ください：閉店・移転で看板を外したい
- [ ] `removal-case-restore` — /service/removal こんなときに、ご相談ください：テナント退去の原状回復
- [ ] `removal-case-renewal` — /service/removal こんなときに、ご相談ください：リニューアルで新しい看板に替えたい
- [ ] `removal-case-danger` — /service/removal こんなときに、ご相談ください：古い看板が危険・使っていない
- [ ] `install-reason-network` — /service/installation 全国施工ができる理由：全国の協力職人ネットワーク
- [ ] `install-reason-onestop` — /service/installation 全国施工ができる理由：製作と施工をまとめて1社で
- [ ] `install-reason-photo` — /service/installation 全国施工ができる理由：写真で現地調査、費用は事前に確定
- [ ] `prodonly-who-diy` — /service/production-only こんなご依頼が増えています：ご自身で取り付けたい店舗オーナー様
- [ ] `prodonly-who-contractor` — /service/production-only こんなご依頼が増えています：内装工事と一緒に工務店へ頼みたい方
- [ ] `photoconsult-step-proposal` — /service/photo-consult 相談は3ステップ、所要時間は3分：03 提案と概算が届く
- [ ] `inspect-why-fall` — /service/inspection 看板の点検が必要な3つの理由：落下事故は“ある日突然”起きる
- [ ] `inspect-why-law` — /service/inspection 看板の点検が必要な3つの理由：多くの自治体で点検が義務に
- [ ] `inspect-why-cost` — /service/inspection 看板の点検が必要な3つの理由：点検は修理より圧倒的に安い
- [ ] `repair-menu-led` — /service/repair, /service/inspection 修理・リニューアルのメニュー：LED交換・LED化（点検ページ「点検のあとも」の修理・LED交換でも使用）
- [ ] `design-decide-color` — /service/design 看板デザインで決めること：配色
- [ ] `company-about-history` — /company 看板の専門企業として、30年以上：30年以上の看板専門実績
- [ ] `company-about-onestop` — /company 看板の専門企業として、30年以上：デザイン〜製作〜施工までワンストップ
- [ ] `company-about-network` — /company 看板の専門企業として、30年以上：全国50拠点以上の施工ネットワーク
- [ ] `lp-flow-consult` — /sign-types/channel-letter ほか汎用LP全種類 ご依頼の流れ：STEP 1 ご相談
- [ ] `lp-flow-estimate` — /sign-types/channel-letter ほか汎用LP全種類 ご依頼の流れ：STEP 2 お見積もり・ご提案
- [ ] `lp-flow-design` — /sign-types/channel-letter ほか汎用LP全種類 ご依頼の流れ：STEP 3 デザイン確認
- [ ] `lp-flow-make-install` — /sign-types/channel-letter ほか汎用LP全種類 ご依頼の流れ：STEP 4 製作・お届け／施工
- [ ] `lp-plate-fullsupport` — /sign-types/plate-sign 難しそうなら、施工までお任せください（FULL SUPPORT）
- [ ] `lp-stainless-whatis-premium` — /sign-types/stainless-letter ステンレス切文字とは？：圧倒的な高級感・重厚感
- [ ] `lp-stainless-whatis-weather` — /sign-types/stainless-letter ステンレス切文字とは？：屋外でもさびにくく長寿命
- [ ] `lp-stainless-whatis-maintenance` — /sign-types/stainless-letter ステンレス切文字とは？：汚れに強くメンテが簡単
- [ ] `lp-stainless-whatis-versatile` — /sign-types/stainless-letter ステンレス切文字とは？：屋外サインにも内装ロゴにも
- [ ] `hero-inspection` — /service/inspection ページ上部（ヒーロー）・SNS共有画像
- [ ] `hero-removal` — /service/removal ページ上部（ヒーロー）・SNS共有画像
- [ ] `hero-repair` — /service/repair ページ上部（ヒーロー）・SNS共有画像
- [ ] `hero-design` — /service/design ページ上部（ヒーロー）・SNS共有画像
- [ ] `hero-area` — /area/[都道府県]（47ページ共通） ページ上部（ヒーロー）・SNS共有画像
- [ ] `hero-led-sign` — /sign-types/led-sign ページ上部（ヒーロー）・一覧カード

**優先度B**

- [ ] `home-mistake-rules` — / よくある失敗と解決策：管理規約・条例違反で再設置に
- [ ] `home-final-cta` — / まずは30秒の看板診断から、はじめませんか？（最後のCTA）
- [ ] `common-photo-band` — サービスページなど（PhotoCtaBand） 写真を送るだけで相談できます（中ほどのCTA帯）
- [ ] `install-option-highwork` — /service/installation 高所・申請・撤去もまとめて：高所作業車・足場
- [ ] `install-option-permit` — /service/installation 高所・申請・撤去もまとめて：各種申請の代行
- [ ] `install-option-electric` — /service/installation 高所・申請・撤去もまとめて：既存看板の撤去・電源工事
- [ ] `prodonly-who-trade` — /service/production-only こんなご依頼が増えています：看板業者・デザイン会社・施工店様
- [ ] `prodonly-who-remote` — /service/production-only こんなご依頼が増えています：遠方・離島など施工が難しい地域の方
- [ ] `prodonly-included-hardware` — /service/production-only 箱を開けたら、取り付けられる：取付用の金具・ビス・両面テープ
- [ ] `prodonly-included-manual` — /service/production-only 箱を開けたら、取り付けられる：施工説明書・取付図面
- [ ] `inspect-after-removal` — /service/inspection, /service/removal 点検のあとも、ワンストップで：撤去・処分（撤去ページ「撤去までの流れ」04 撤去・処分・補修でも使用）
- [ ] `design-decide-font` — /service/design 看板デザインで決めること：フォント
- [ ] `design-decide-copy` — /service/design 看板デザインで決めること：文言と情報の優先順位
- [ ] `design-decide-size` — /service/design 看板デザインで決めること：サイズと視認距離
- [ ] `company-about-trust` — /company 看板の専門企業として、30年以上：上場グループの信頼性
- [ ] `lp-midcta-photo` — /sign-types/channel-letter ほか汎用LP全種類 中間CTA：設置場所の写真を送るだけで概算をお出しします
- [ ] `lp-plate-drill-hole` — /sign-types/plate-sign 取付がもっとラクになる「穴あけ加工」
- [ ] `lp-plate-diy-outdoor-pair` — /sign-types/plate-sign こんな状況なら、自分で取付けOK：2人で取付、屋外、低所(〜2m)
- [ ] `lp-plate-diy-large-team` — /sign-types/plate-sign こんな状況なら、自分で取付けOK：3人以上で取付、サブロク版まで
- [ ] `lp-plate-compare-plate` — /sign-types/plate-sign 他の看板種類との違い：プレート看板（コスパ重視・デザイン自由度）
- [ ] `guide-cat-basics` — /guide, /guide/category/basics 知りたいことから探す：看板の基礎知識（カテゴリページのヒーローにも使用）
- [ ] `guide-cat-cost` — /guide, /guide/category/cost 知りたいことから探す：費用・相場（カテゴリページのヒーローにも使用）
- [ ] `guide-cat-design` — /guide, /guide/category/design 知りたいことから探す：デザイン・集客（カテゴリページのヒーローにも使用）
- [ ] `guide-cat-rules` — /guide, /guide/category/rules 知りたいことから探す：ルール・法律（カテゴリページのヒーローにも使用）
- [ ] `guide-cat-diy-materials` — /guide, /guide/category/diy-materials 知りたいことから探す：自作・看板資材（カテゴリページのヒーローにも使用）
- [ ] `guide-cat-opening` — /guide, /guide/category/opening 知りたいことから探す：開業・店舗運営（カテゴリページのヒーローにも使用）
- [ ] `guide-cat-maintenance` — /guide, /guide/category/maintenance 知りたいことから探す：点検・修理・撤去（カテゴリページのヒーローにも使用）
- [ ] `guide-inline-cta-photo` — /guide/[slug]（全記事） 本文中の相談CTA「写真を送るだけで相談できます」
- [ ] `area-hub-hero` — /area ページ上部（全国47都道府県に対応しています）
- [ ] `area-service-production-only` — /area/[slug]（47都道府県共通） 〇〇で承っていること：製作のみ（全国発送）
- [ ] `area-service-installation` — /area/[slug]（47都道府県共通） 〇〇で承っていること：製作＋施工
- [ ] `area-service-inspection` — /area/[slug]（47都道府県共通） 〇〇で承っていること：看板の点検
- [ ] `area-service-removal` — /area/[slug]（47都道府県共通） 〇〇で承っていること：看板の撤去・修理
- [ ] `price-tip-data` — /price 看板を安く、効果的に作るコツ：デザインデータを入稿する
- [ ] `price-tip-diy` — /price 看板を安く、効果的に作るコツ：製作のみで頼み、自分で付ける
- [ ] `price-tip-bundle` — /price 看板を安く、効果的に作るコツ：複数の看板をまとめて施工する
- [ ] `price-tip-ec` — /price 看板を安く、効果的に作るコツ：既製品で済むものは通販で
- [ ] `industry-cafe` — /industries/cafe（一覧カード・ヒーロー） 業種の代表写真
- [ ] `industry-izakaya` — /industries/izakaya（一覧カード・ヒーロー） 業種の代表写真
- [ ] `industry-ramen` — /industries/ramen（一覧カード・ヒーロー） 業種の代表写真
- [ ] `industry-bakery` — /industries/bakery（一覧カード・ヒーロー） 業種の代表写真
- [ ] `industry-bar-snack` — /industries/bar-snack（一覧カード・ヒーロー） 業種の代表写真
- [ ] `industry-dental` — /industries/dental（一覧カード・ヒーロー） 業種の代表写真
- [ ] `industry-music-school` — /industries/music-school（一覧カード・ヒーロー） 業種の代表写真

**優先度C**

- [ ] `removal-renewal-before` — /service/removal 撤去と新しい看板の取り付けを、同じ日に（BEFORE）
- [ ] `removal-renewal-after` — /service/removal 撤去と新しい看板の取り付けを、同じ日に（AFTER）
- [ ] `inspect-flow-report` — /service/inspection 点検の流れ：04 写真付き報告書をお渡し
- [ ] `guide-author-consult` — /guide/[slug]（全記事） 記事末尾の著者ボックス：相談・提案（編集部）
- [ ] `guide-author-factory` — /guide/[slug]（全記事） 記事末尾の著者ボックス：自社工場
- [ ] `guide-author-install` — /guide/[slug]（全記事） 記事末尾の著者ボックス：施工職人
- [ ] `guide-ec-materials` — /guide/[slug]（EC送客のある記事） 資材・既製品だけ欲しい方は、看板通販サインシティで
- [ ] `area-region-hokkaido-tohoku` — /area, /area/[北海道・東北の各県] 地方ブロック：北海道・東北（気候と看板づくりの注意点）
- [ ] `area-region-kanto` — /area, /area/[関東の各都県] 地方ブロック：関東（気候と看板づくりの注意点）
- [ ] `area-region-chubu-hokuriku` — /area, /area/[中部・北陸の各県] 地方ブロック：中部・北陸（気候と看板づくりの注意点）
- [ ] `area-region-kansai` — /area, /area/[関西の各府県] 地方ブロック：関西（気候と看板づくりの注意点）
- [ ] `area-region-chugoku-shikoku` — /area, /area/[中国・四国の各県] 地方ブロック：中国・四国（気候と看板づくりの注意点）
- [ ] `area-region-kyushu-okinawa` — /area, /area/[九州・沖縄の各県] 地方ブロック：九州・沖縄（気候と看板づくりの注意点）

</details>

## 差し替え手順

1. 下のプロンプトで画像を生成する（各プロンプトの末尾に「共通サフィックス」を付ける）。
2. **ファイル名を `スロットID.jpg` にして** `public/images/visual/` に保存する（例：`public/images/visual/removal-case-closing.jpg`）。横1600px前後・JPEG品質80・150〜300KB目安。
3. コミットしてデプロイすると、そのスロットだけ自動で生成画像に切り替わります（コード変更は不要）。

## 共通ルール

- 日本の実在しそうな店舗・街並み・職人。実写調（イラスト・3DCG調は不可）。
- 看板には店名やキャッチを短く入れる（白地・無地の看板は不可）。文字が崩れた画像は採用しない。
- 人物は手元・後ろ姿・横顔中心。実在ブランド・ロゴ・透かし・URL・QRコードは入れない。
- 1スロットにつき3〜4枚生成し、いちばん「こんな看板いいな／頼みたい」と思えるものを選ぶ。

### 共通サフィックス

```
photorealistic, editorial photography, shot on a full-frame camera, 35mm lens, natural light, set in Japan, realistic Japanese signage with short legible text, no watermark, no real brand logos, no blank signs, high detail
```

### ネガティブプロンプト（使えるツールのみ）

```
blank sign, empty sign, garbled text, gibberish letters, illustration, anime, cartoon, 3d render, icon, watermark, logo, low quality, blurry, extra fingers, distorted hands, face close-up
```

## 優先度Aだけ先に作る場合

`home-start-diagnosis`、`home-start-simulator`、`home-start-photo`、`home-service-production`、`home-service-diy`、`home-service-full`、`home-more-design`、`home-more-inspection`、`home-more-repair`、`home-more-removal`、`home-mistake-size`、`home-mistake-design`、`home-mistake-material`、`home-mistake-cost`、`home-mistake-night`、`home-why-compare`、`home-why-national`、`home-why-beginner`、`home-why-estimate`、`common-contact-tel`、`common-contact-line`、`common-contact-form`、`removal-case-closing`、`removal-case-restore`、`removal-case-renewal`、`removal-case-danger`、`install-reason-network`、`install-reason-onestop`、`install-reason-photo`、`prodonly-who-diy`、`prodonly-who-contractor`、`photoconsult-step-proposal`、`inspect-why-fall`、`inspect-why-law`、`inspect-why-cost`、`repair-menu-led`、`design-decide-color`、`company-about-history`、`company-about-onestop`、`company-about-network`、`lp-flow-consult`、`lp-flow-estimate`、`lp-flow-design`、`lp-flow-make-install`、`lp-plate-fullsupport`、`lp-stainless-whatis-premium`、`lp-stainless-whatis-weather`、`lp-stainless-whatis-maintenance`、`lp-stainless-whatis-versatile`、`hero-inspection`、`hero-removal`、`hero-repair`、`hero-design`、`hero-area`、`hero-led-sign`


---

## トップページ・共通パーツ（25）

### /

#### `home-start-diagnosis` 

- 場所：まずはここから。3つの入り口：30秒で看板診断
- 比率：3:2（目安 1620×1080px）／優先度：A
- 保存先：`public/images/visual/home-start-diagnosis.jpg`
- 現在の代替写真：`/images/sign-types/storefront-banner/before.jpg`
- alt（生成後）：開店準備中の店の前で、スマホの看板診断に答える店主

```
A Japanese cafe owner in a canvas apron stands on the sidewalk in front of her soon-to-open shop, whose fascia above the wooden door is still bare with no sign yet, tapping answers on a simple multiple-choice quiz on her smartphone. Over-the-shoulder shot so the empty sign space above the entrance is visible. Soft morning light on a quiet neighborhood street.
```

#### `home-start-simulator` 

- 場所：まずはここから。3つの入り口：概算価格シミュレーター
- 比率：3:2（目安 1620×1080px）／優先度：A
- 保存先：`public/images/visual/home-start-simulator.jpg`
- 現在の代替写真：`/images/sign-types/plate-sign/flow/flow-02-estimate.jpg`
- alt（生成後）：ノートPCで看板のサイズと素材を選び、概算金額を確かめる店主

```
Over-the-shoulder view of a Japanese restaurant owner at a wooden counter after closing time, comparing sign sizes and materials on a laptop price calculator that shows a sign mockup and a yen total. A tape measure, a printed photo of the shop front and a cup of green tea sit beside the laptop. Warm indoor light.
```

#### `home-start-photo` 

- 場所：まずはここから。3つの入り口：写真を送って相談
- 比率：3:2（目安 1620×1080px）／優先度：A
- 保存先：`public/images/visual/home-start-photo.jpg`
- 現在の代替写真：`/images/sign-types/plate-sign/preparation/scene-01-photo-place.jpg`
- alt（生成後）：看板の相談用に、スマホで自分の店の外観を撮影する店主の手元

```
Hands holding a smartphone up to photograph the front of a small Japanese ramen shop across the street; the phone screen clearly shows the facade with a dark wooden fascia and an indigo noren curtain reading "麺屋 しずく". Daytime, the real street softly blurred behind the phone.
```

#### `home-service-production` 

- 場所：製作のみ・自分で取付・施工込みの違い：製作のみ
- 比率：3:2（目安 1620×1080px）／優先度：A
- 保存先：`public/images/visual/home-service-production.jpg`
- 現在の代替写真：`/images/sign-types/plate-sign/flow/flow-product-05-delivery.jpg`
- alt（生成後）：工場から届いた梱包済みの看板を受け取る店主

```
A delivery driver in a navy uniform hands a large flat package wrapped in cardboard and bubble wrap to a smiling Japanese bakery owner at the shop entrance; through an open corner of the package a black aluminum composite sign with gold letters "PAIN MUGI" is visible. Delivery van in the background, bright daylight.
```

#### `home-service-diy` 

- 場所：製作のみ・自分で取付・施工込みの違い：自分で取付
- 比率：3:2（目安 1620×1080px）／優先度：A
- 保存先：`public/images/visual/home-service-diy.jpg`
- 現在の代替写真：`/images/sign-types/karup-letter/construction/construction-diy.jpg`
- alt（生成後）：型紙を使って、自分で壁に切り文字の看板を貼り付ける店主

```
A Japanese hair salon owner on a low step stool presses light oak dimensional letters "hair yui" onto a pale gray interior wall, using a paper positioning template and double-sided tape, with a spirit level resting on top of the template. Bright natural light, salon chairs and plants softly blurred behind.
```

#### `home-service-full` 

- 場所：製作のみ・自分で取付・施工込みの違い：施工込み
- 比率：3:2（目安 1620×1080px）／優先度：A
- 保存先：`public/images/visual/home-service-full.jpg`
- 現在の代替写真：`/images/sign-types/plate-sign/construction/scene-04-high-pro.jpg`
- alt（生成後）：高所作業車で店舗の電飾看板を取り付ける施工スタッフ

```
Two Japanese sign installers in navy work uniforms and white helmets stand in the bucket of a compact aerial work platform, mounting an illuminated channel-letter sign "TSUBAKI DINING" on the second-floor facade of a modern restaurant at dusk, while a third worker guides from the sidewalk beside orange traffic cones. Warm interior lights glow below.
```

#### `home-more-design` 

- 場所：デザインから点検・修理・撤去まで：看板デザイン制作
- 比率：4:3（目安 1600×1200px）／優先度：A
- 保存先：`public/images/visual/home-more-design.jpg`
- 現在の代替写真：`/images/sign-types/plate-sign/flow/flow-04-design.jpg`
- alt（生成後）：店舗の写真に看板デザインを合成して仕上がりを確認するデザイナー

```
A Japanese sign designer at a desk with two monitors: the left screen shows a flat logo layout for "ひだまり珈琲", the right screen shows the same sign composited onto a photo of the actual small cafe front. Color swatches, a pen tablet and printed shop photos lie on the desk. Soft daylight in a tidy studio.
```

#### `home-more-inspection` 

- 場所：デザインから点検・修理・撤去まで：看板の点検
- 比率：4:3（目安 1600×1200px）／優先度：A
- 保存先：`public/images/visual/home-more-inspection.jpg`
- 現在の代替写真：`/images/sign-types/projecting-sign/install-scaffold.jpg`
- alt（生成後）：はしごに上り、突き出し看板の取付金具を点検する職人

```
A Japanese sign inspector in a navy uniform and white helmet on a ladder checks the mounting bracket bolts of a projecting sign "喫茶 こもれび" on a three-story building in a shopping street, a torque wrench in one hand and an inspection checklist clipped to his belt. Overcast daylight, shopping street softly blurred behind.
```

#### `home-more-repair` 

- 場所：デザインから点検・修理・撤去まで：修理・LED交換
- 比率：4:3（目安 1600×1200px）／優先度：A
- 保存先：`public/images/visual/home-more-repair.jpg`
- 現在の代替写真：`/images/sign-types/channel-letter/make-wiring.jpg`
- alt（生成後）：立体文字看板の中のLEDを交換する職人の手元

```
Close-up of a Japanese technician's gloved hands replacing an LED module inside an opened illuminated channel letter on a storefront wall, holding a new LED strip and a small screwdriver, while the neighboring letters of "BISTRO" glow warm white. Early evening, a white helmet visible at the edge of the frame.
```

#### `home-more-removal` 

- 場所：デザインから点検・修理・撤去まで：看板の撤去
- 比率：4:3（目安 1600×1200px）／優先度：A
- 保存先：`public/images/visual/home-more-removal.jpg`
- 現在の代替写真：`/images/sign-types/projecting-sign/install-highwork.jpg`
- alt（生成後）：高所作業車で閉店した店舗の古い看板を取り外す職人

```
Two Japanese installers in navy uniforms and white helmets lower a sun-faded old fascia sign reading "喫茶 ポプラ" from the second-floor wall of a closed shop onto a small crane truck, with orange cones and a yellow-black safety bar on the sidewalk. Overcast daylight, wide shot from across the street.
```

#### `home-mistake-size` 

- 場所：よくある失敗と解決策：サイズが小さすぎて遠くから見えない
- 比率：3:2（目安 1620×1080px）／優先度：A
- 保存先：`public/images/visual/home-mistake-size.jpg`
- 現在の代替写真：`/images/sign-types/freestanding-sign/gallery-dental-road.jpg`
- alt（生成後）：車から50m手前でも店名が読める大きさ・高さで設置された自立看板

```
View through a car windshield approaching a suburban Japanese clinic: a tall roadside pole sign in deep green with large white letters "みどり歯科" is clearly readable from about 50 meters away at the parking lot entrance. Clear afternoon, the road and lane markings in the foreground.
```

#### `home-mistake-design` 

- 場所：よくある失敗と解決策：業種に合わないデザインで集客できない
- 比率：3:2（目安 1620×1080px）／優先度：A
- 保存先：`public/images/visual/home-mistake-design.jpg`
- 現在の代替写真：`/images/sign-types/channel-letter/gallery-muginoho.jpg`
- alt（生成後）：パン屋らしい温かみのある立体文字の看板と、店先で足を止める親子

```
A Japanese neighborhood bakery whose sign clearly matches its customers: a warm wooden fascia with cream-colored rounded dimensional letters "麦の音 ベーカリー" and a small wheat motif, gooseneck lamps above, a chalkboard stand by the door. A mother and child stop to look at the bread in the window. Soft morning light.
```

#### `home-mistake-material` 

- 場所：よくある失敗と解決策：屋外用でない素材を使い1〜2年で色あせ
- 比率：3:2（目安 1620×1080px）／優先度：A
- 保存先：`public/images/visual/home-mistake-material.jpg`
- 現在の代替写真：`/images/sign-types/storefront-banner/whatis-print.jpg`
- alt（生成後）：看板工場で屋外用の耐候素材に看板を出力し、ラミネート加工するスタッフ

```
In a Japanese sign factory, a worker in a navy uniform feeds a freshly printed, vivid red-and-yellow outdoor banner reading "からあげ" through a laminating machine; rolls of weatherproof sign material and sample swatches line the shelf behind. Bright, clean industrial lighting.
```

#### `home-mistake-cost` 

- 場所：よくある失敗と解決策：施工後に追加費用が発生してしまう
- 比率：3:2（目安 1620×1080px）／優先度：A
- 保存先：`public/images/visual/home-mistake-cost.jpg`
- 現在の代替写真：`/images/sign-types/storefront-banner/flow-check.jpg`
- alt（生成後）：施工前に店舗の前で取付位置を測り、見積もりを説明するスタッフと店主

```
A Japanese sign company staff member in a navy jacket and a small izakaya owner stand in front of the shop, the staff member measuring the wall above the entrance with a laser distance meter while showing a written quote on a tablet to the owner. Daylight, quiet street with a red lantern by the door.
```

#### `home-mistake-night` 

- 場所：よくある失敗と解決策：夜間の集客を考えず昼間しか見えない看板に
- 比率：3:2（目安 1620×1080px）／優先度：A
- 保存先：`public/images/visual/home-mistake-night.jpg`
- 現在の代替写真：`/images/sign-types/projecting-sign/gallery-yakitori-night.jpg`
- alt（生成後）：夜の通りで明るく光り、遠くからでも目に入る焼鳥店の電飾看板

```
Night on a Japanese neighborhood street: a small yakitori restaurant stands out with a glowing internally lit projecting sign "炭火焼鳥 てっぺい" and a warmly lit entrance, while the neighboring closed shops are dark. A couple pauses to look. Rain-glossed pavement reflects the lights.
```

#### `home-mistake-rules` 

- 場所：よくある失敗と解決策：管理規約・条例違反で再設置に
- 比率：3:2（目安 1620×1080px）／優先度：B
- 保存先：`public/images/visual/home-mistake-rules.jpg`
- 現在の代替写真：`/images/sign-types/projecting-sign/whatis-street.jpg`
- alt（生成後）：条例と建物の規約に合わせ、高さと出幅をそろえて設置された商店街の突き出し看板

```
A tidy Japanese shopping street where projecting signs of different shops are neatly mounted at the same height and projection from the walls; in the foreground a sign planner in a navy jacket holds a tablet showing a facade drawing with dimension lines while talking with a shop owner. Late afternoon light.
```

#### `home-why-compare` 

- 場所：店舗看板ナビが選ばれる理由：11種類の看板を中立に比較
- 比率：4:3（目安 1600×1200px）／優先度：A
- 保存先：`public/images/visual/home-why-compare.jpg`
- 現在の代替写真：`/images/sign-types/plate-sign/related/related-04-all.jpg`
- alt（生成後）：プレート・アクリル・立体文字など、素材の違う看板サンプルを見比べる店主

```
A bright Japanese sign showroom wall displaying many different sign samples side by side: a brass plate, a frosted acrylic panel, white dimensional letters, a small lit box sign, stainless cut letters and a fabric banner, each with a small card underneath. A staff member in a navy jacket explains them to two shop owners. Clean daylight.
```

#### `home-why-national` 

- 場所：店舗看板ナビが選ばれる理由：全国対応・47都道府県
- 比率：4:3（目安 1600×1200px）／優先度：A
- 保存先：`public/images/visual/home-why-national.jpg`
- 現在の代替写真：`/images/sign-types/storefront-banner/whatis-install.jpg`
- alt（生成後）：地方の町で、協力施工店の職人が新しい店頭幕を取り付ける様子

```
Two Japanese installers in navy uniforms and white helmets on step ladders hang a new indigo fabric fascia banner "そば処 やまびこ" on a traditional wooden noodle shop in a small regional town, with green mountains visible at the end of the street and a small work truck parked beside orange cones. Clear daylight.
```

#### `home-why-beginner` 

- 場所：店舗看板ナビが選ばれる理由：看板はじめての方に最適化
- 比率：4:3（目安 1600×1200px）／優先度：A
- 保存先：`public/images/visual/home-why-beginner.jpg`
- 現在の代替写真：`/images/sign-types/channel-letter/flow-ar.jpg`
- alt（生成後）：完成イメージを見せながら、はじめての店主に看板をわかりやすく説明するスタッフ

```
A friendly Japanese sign company staff member in a navy jacket sits with a first-time shop owner at a cafe table, showing a tablet with a mockup of the owner's storefront wearing its new sign; printed sample photos and a small acrylic sign sample lie on the table. Both are smiling. Warm natural window light.
```

#### `home-why-estimate` 

- 場所：店舗看板ナビが選ばれる理由：見積もり前に概算がわかる
- 比率：4:3（目安 1600×1200px）／優先度：A
- 保存先：`public/images/visual/home-why-estimate.jpg`
- 現在の代替写真：`/images/sign-types/window-sign/flow-consult.jpg`
- alt（生成後）：相見積もりの前に、スマホで看板の相場を確かめる店主

```
A Japanese shop owner couple stand inside their not-yet-open store by the large front window, checking a sign price range in yen on a smartphone screen that shows a small sign illustration; a printed quote from another company is in the other hand. The bare glass storefront waits for a sign. Daylight.
```

#### `home-final-cta` 

- 場所：まずは30秒の看板診断から、はじめませんか？（最後のCTA）
- 比率：4:3（目安 1600×1200px）／優先度：B
- 保存先：`public/images/visual/home-final-cta.jpg`
- 現在の代替写真：`/images/sign-types/plate-sign/flow/flow-06-installation.jpg`
- alt（生成後）：新しい看板が灯った店の前で、完成を喜ぶ店主と施工スタッフ

```
Dusk in front of a newly opened small Japanese bistro: the owner couple stands on the sidewalk looking up proudly at their freshly installed backlit dimensional sign "Bistro AKARI" glowing warm white on a dark navy facade, while an installer in a navy uniform holding a white helmet smiles beside them. Warm interior light spills onto the pavement.
```

### 全ページ共通（ContactChannels）

#### `common-contact-tel` 

- 場所：電話・LINE・フォームの相談窓口：電話で相談
- 比率：3:2（目安 1620×1080px）／優先度：A
- 保存先：`public/images/visual/common-contact-tel.jpg`
- 現在の代替写真：`/images/sign-types/storefront-banner/consult.jpg`
- alt（生成後）：店のカウンターで、電話で看板の相談をする店主

```
A Japanese restaurant owner in a dark apron stands behind the counter of his small shop during a quiet afternoon, talking on a smartphone with a relaxed smile while holding a printed photo of his storefront in the other hand. Warm interior light, kitchen softly blurred behind.
```

#### `common-contact-line` 

- 場所：電話・LINE・フォームの相談窓口：LINEで相談
- 比率：3:2（目安 1620×1080px）／優先度：A
- 保存先：`public/images/visual/common-contact-line.jpg`
- 現在の代替写真：`/images/sign-types/plate-sign/flow/flow-01-inquiry.jpg`
- alt（生成後）：スマホのチャットで店の写真を送り、看板の提案を受け取る店主の手元

```
Close-up of a shop owner's hands holding a smartphone in a generic chat app with green accents and no logos: they have just sent a photo of their storefront and received a reply containing a mockup of the shop with a new sign. Blurred cafe counter in the background, soft daylight.
```

#### `common-contact-form` 

- 場所：電話・LINE・フォームの相談窓口：フォームで相談
- 比率：3:2（目安 1620×1080px）／優先度：A
- 保存先：`public/images/visual/common-contact-form.jpg`
- 現在の代替写真：`/images/hero/hero-photo-consult.jpg`
- alt（生成後）：ノートPCの問い合わせフォームに、看板の希望サイズや設置場所を入力する店主

```
A Japanese hair salon owner types on a laptop at a wooden table in the evening, filling in an inquiry form with fields for sign size and location; a printed price simulation and a photo of her salon facade lie beside the keyboard. Warm desk lamp light.
```

### サービスページなど（PhotoCtaBand）

#### `common-photo-band` 

- 場所：写真を送るだけで相談できます（中ほどのCTA帯）
- 比率：4:3（目安 1600×1200px）／優先度：B
- 保存先：`public/images/visual/common-photo-band.jpg`
- 現在の代替写真：`/images/sign-types/plate-sign/preparation/scene-01-photo-place.jpg`
- alt（生成後）：看板の相談用に、スマホで店の入口まわりを撮影する手元

```
Hands holding a smartphone to photograph the entrance of a small Japanese hair salon with a bare wall beside the glass door where a sign will go; the phone screen shows the same scene. Daylight, the street softly blurred.
```

---

## サービスページ・会社情報（33）

### /service/removal

#### `removal-case-closing` 

- 場所：こんなときに、ご相談ください：閉店・移転で看板を外したい
- 比率：4:3（目安 1600×1200px）／優先度：A
- 保存先：`public/images/visual/removal-case-closing.jpg`
- 現在の代替写真：`/images/sign-types/projecting-sign/install-highwork.jpg`
- alt（生成後）：閉店した店舗の突き出し看板を高所作業車で取り外す職人

```
Two Japanese sign installers in navy work uniforms and white helmets carefully removing a round illuminated projecting sign from the second floor of a small closed restaurant, standing in the bucket of a compact aerial work platform truck parked on a narrow Japanese shopping street. The ground-floor metal shutter is down. Orange traffic cones and a yellow-black safety bar on the sidewalk. Overcast daylight, wide shot from across the street.
```

#### `removal-case-restore` 

- 場所：こんなときに、ご相談ください：テナント退去の原状回復
- 比率：4:3（目安 1600×1200px）／優先度：A
- 保存先：`public/images/visual/removal-case-restore.jpg`
- 現在の代替写真：`/images/photo-guide/install-surface-close.jpg`
- alt（生成後）：看板を外した壁のビス穴をパテで埋めて原状回復する職人の手元

```
Close-up of a clean light-beige exterior wall beside the glass door of a vacant ground-floor tenant space in Japan, just after a fascia sign was removed. A worker's gloved hand smooths white filler into small anchor holes with a putty knife; a faint rectangular outline shows where the old sign hung. A cordless drill and caulking gun rest on a short step ladder. Soft daylight.
```

#### `removal-case-renewal` 

- 場所：こんなときに、ご相談ください：リニューアルで新しい看板に替えたい
- 比率：4:3（目安 1600×1200px）／優先度：A
- 保存先：`public/images/visual/removal-case-renewal.jpg`
- 現在の代替写真：`/images/sign-types/plate-sign/flow/flow-06-installation.jpg`
- alt（生成後）：古い看板を外して新しい看板を取り付ける店舗リニューアルの施工

```
Sign renewal at a small Japanese cafe: two installers in navy uniforms on a ladder and a low aerial platform mounting a brand-new dark charcoal fascia sign with warm brass dimensional letters "KOMORE CAFE" above the entrance. The old faded, sun-bleached sign panel leans against the work truck on the sidewalk below. Bright afternoon light, plants by the wooden door.
```

#### `removal-case-danger` 

- 場所：こんなときに、ご相談ください：古い看板が危険・使っていない
- 比率：4:3（目安 1600×1200px）／優先度：A
- 保存先：`public/images/visual/removal-case-danger.jpg`
- 現在の代替写真：`/images/sign-types/projecting-sign/install-scaffold.jpg`
- alt（生成後）：サビと割れが進んだ古い突き出し看板を点検する職人

```
Close-up of an old weathered projecting sign on an aging Japanese mixed-use building: rusted steel bracket with orange corrosion streaks running down the tiled wall, cracked and yellowed acrylic face with faded Japanese text "喫茶", one loose bolt. A sign technician in a white helmet inspects the bracket with a flashlight from a ladder. Overcast sky, realistic texture.
```

#### `removal-renewal-before` 

- 場所：撤去と新しい看板の取り付けを、同じ日に（BEFORE）
- 比率：4:3（目安 1600×1200px）／優先度：C
- 保存先：`public/images/visual/removal-renewal-before.jpg`
- 現在の代替写真：`/images/sign-types/storefront-banner/var-tate-night.jpg`
- alt（生成後）：看板を付け替える前の店舗外観（夕方）

```
Dusk view of a small two-story Japanese izakaya building on a quiet street, with a plain dark awning and NO sign at all, wooden lattice door, potted plant, bench. Exactly the same camera position as the AFTER image. (Generate BEFORE and AFTER as a pair with the same composition.)
```

#### `removal-renewal-after` 

- 場所：撤去と新しい看板の取り付けを、同じ日に（AFTER）
- 比率：4:3（目安 1600×1200px）／優先度：C
- 保存先：`public/images/visual/removal-renewal-after.jpg`
- 現在の代替写真：`/images/sign-types/storefront-banner/var-yoko.jpg`
- alt（生成後）：新しい看板と提灯を付けて人が立ち止まる店舗外観（夕方）

```
Dusk view of the same small two-story Japanese izakaya as the BEFORE image, now with a black fabric fascia banner reading "炭火焼鳥 とりまる" in white brush letters lit by three small spotlights, a red paper lantern reading "やきとり", and a vertical banner "生ビール". A passer-by with a backpack has stopped to look. Same camera position as BEFORE.
```

### /service/installation

#### `install-reason-network` 

- 場所：全国施工ができる理由：全国の協力職人ネットワーク
- 比率：4:3（目安 1600×1200px）／優先度：A
- 保存先：`public/images/visual/install-reason-network.jpg`
- 現在の代替写真：`/images/sign-types/storefront-banner/whatis-install.jpg`
- alt（生成後）：地方の町で、地域の協力職人が店舗の看板を取り付ける様子

```
Two local Japanese sign installers in navy work uniforms and white helmets, seen from behind on stepladders, mounting a new dark-wood fascia sign with cream letters "うどん 松乃屋" above a small family-run udon shop on a quiet regional town street with low green mountains in the distance. A white kei work truck with ladders on its roof is parked at the curb. Clear morning light.
```

#### `install-reason-onestop` 

- 場所：全国施工ができる理由：製作と施工をまとめて1社で
- 比率：4:3（目安 1600×1200px）／優先度：A
- 保存先：`public/images/visual/install-reason-onestop.jpg`
- 現在の代替写真：`/images/sign-types/plate-sign/flow/flow-05-production.jpg`
- alt（生成後）：自社工場で仕上げた看板を、施工チームが作業車に積み込む様子

```
Loading dock of a clean Japanese sign factory: two workers in navy uniforms, in profile, carefully slide a finished, partly bubble-wrapped illuminated box sign with the lettering "HARU BAKERY" onto a white flatbed work truck, while a coordinator in a navy jacket checks the installation schedule on a tablet. Bright daylight through the open shutter, factory equipment softly blurred behind.
```

#### `install-reason-photo` 

- 場所：全国施工ができる理由：写真で現地調査、費用は事前に確定
- 比率：4:3（目安 1600×1200px）／優先度：A
- 保存先：`public/images/visual/install-reason-photo.jpg`
- 現在の代替写真：`/images/sign-types/storefront-banner/before.jpg`
- alt（生成後）：店主がスマートフォンで店舗の正面を撮影し、設置場所の写真を送る様子

```
Over-the-shoulder view of a Japanese cafe owner in a canvas apron photographing her small shopfront with a smartphone from across a quiet street; the phone screen frames the whole facade and the empty wall area above the wooden door where the new sign will go. Soft morning light, a potted olive tree by the entrance.
```

#### `install-option-highwork` 

- 場所：高所・申請・撤去もまとめて：高所作業車・足場
- 比率：4:3（目安 1600×1200px）／優先度：B
- 保存先：`public/images/visual/install-option-highwork.jpg`
- 現在の代替写真：`/images/sign-types/plate-sign/construction/scene-04-high-pro.jpg`
- alt（生成後）：高所作業車で2階の突き出し看板を取り付ける職人

```
A sign installer in a white helmet and navy uniform, seen in profile in the bucket of a compact aerial work platform truck, fixing a round LED projecting sign reading "珈琲 ひだまり" to the second floor of a narrow Japanese commercial building; orange cones and a safety bar on the sidewalk below. Late afternoon light.
```

#### `install-option-permit` 

- 場所：高所・申請・撤去もまとめて：各種申請の代行
- 比率：4:3（目安 1600×1200px）／優先度：B
- 保存先：`public/images/visual/install-option-permit.jpg`
- 現在の代替写真：`/images/sign-types/projecting-sign/install-highwork.jpg`
- alt（生成後）：道路使用許可・屋外広告物許可の申請書類と看板の取付図面

```
Top-down view of a tidy desk in a Japanese sign company office: printed permit application forms with red seal stamps, an elevation drawing of a storefront sign with dimension lines, a printed site photo of the shop facade, a pen and a calculator. Soft daylight, organized and trustworthy mood.
```

#### `install-option-electric` 

- 場所：高所・申請・撤去もまとめて：既存看板の撤去・電源工事
- 比率：4:3（目安 1600×1200px）／優先度：B
- 保存先：`public/images/visual/install-option-electric.jpg`
- 現在の代替写真：`/images/sign-types/channel-letter/make-wiring.jpg`
- alt（生成後）：古い看板を外したあと、新しいLED看板の電源を配線する電気工事士

```
A Japanese electrician in navy uniform and white helmet, seen from the side on a stepladder, connecting the power cable of a new LED channel-letter sign to a weatherproof junction box on a shop facade; the old, faded sign panel that was just removed leans against the wall below next to a cable reel and toolbox. Daylight.
```

### /service/production-only

#### `prodonly-who-diy` 

- 場所：こんなご依頼が増えています：ご自身で取り付けたい店舗オーナー様
- 比率：4:3（目安 1600×1200px）／優先度：A
- 保存先：`public/images/visual/prodonly-who-diy.jpg`
- 現在の代替写真：`/images/sign-types/karup-letter/construction/construction-diy.jpg`
- alt（生成後）：店主が原寸テンプレートを使って、自分で店舗の壁に立体文字を取り付ける様子

```
A Japanese bakery owner in a linen apron, seen from behind, pressing thick warm-wood-tone dimensional letters spelling "KOMUGI" onto the light plaster wall beside her shop entrance, following a full-size paper template taped to the wall, a small bubble level in her other hand. An opened cardboard box with the remaining letters and an illustrated instruction sheet sits on a stool. Soft morning light.
```

#### `prodonly-who-contractor` 

- 場所：こんなご依頼が増えています：内装工事と一緒に工務店へ頼みたい方
- 比率：4:3（目安 1600×1200px）／優先度：A
- 保存先：`public/images/visual/prodonly-who-contractor.jpg`
- 現在の代替写真：`/images/sign-types/plate-sign/flow/flow-product-05-delivery.jpg`
- alt（生成後）：内装工事中の店舗で、梱包された看板を工務店の職人が受け取る様子

```
Inside a small Japanese restaurant under interior renovation (bare plywood walls, floor protection sheets, stepladders), a delivery driver hands a large flat cardboard-packed sign with a "取扱注意" sticker to a carpenter in a beige work uniform and cap, seen in profile, who holds a printed installation drawing. Daylight from the open storefront.
```

#### `prodonly-who-trade` 

- 場所：こんなご依頼が増えています：看板業者・デザイン会社・施工店様
- 比率：4:3（目安 1600×1200px）／優先度：B
- 保存先：`public/images/visual/prodonly-who-trade.jpg`
- 現在の代替写真：`/images/sign-types/freestanding-sign/make-led.jpg`
- alt（生成後）：看板工場で、同業者から受注したステンレス切文字を検品する職人

```
In a Japanese sign factory, a craftsman in navy work clothes, only his hands and torso in frame, inspects a row of freshly fabricated brushed-stainless channel letters spelling "LUMINA" on a large worktable with a steel square; neatly labeled shipping boxes addressed to other sign companies are stacked behind. Clean industrial lighting.
```

#### `prodonly-who-remote` 

- 場所：こんなご依頼が増えています：遠方・離島など施工が難しい地域の方
- 比率：4:3（目安 1600×1200px）／優先度：B
- 保存先：`public/images/visual/prodonly-who-remote.jpg`
- 現在の代替写真：`/images/sign-types/storefront-banner/whatis-unbox.jpg`
- alt（生成後）：離島の店舗に届いた看板を、店主が段ボールから取り出す様子

```
On the wooden deck of a small seaside cafe on a Japanese island, the owner's hands lift a round projecting sign reading "SHIOSAI CAFE" out of a delivered cardboard box, with a mounting bracket, bagged screws and an instruction booklet visible inside. Blue sea and a small fishing harbor in the background, bright sunny day.
```

#### `prodonly-included-hardware` 

- 場所：箱を開けたら、取り付けられる：取付用の金具・ビス・両面テープ
- 比率：4:3（目安 1600×1200px）／優先度：B
- 保存先：`public/images/visual/prodonly-included-hardware.jpg`
- 現在の代替写真：`/images/sign-types/channel-letter/install-tape.jpg`
- alt（生成後）：看板に同梱する取付金具・ビス・アンカー・屋外用両面テープ

```
Flat lay on a light wooden table of a sign mounting kit as shipped: stainless screws, wall anchors, standoff caps and a roll of outdoor double-sided foam tape sorted into small resealable bags, beside the corner of a navy acrylic plate sign with its protective film half peeled. Soft daylight, clean product-photo style.
```

#### `prodonly-included-manual` 

- 場所：箱を開けたら、取り付けられる：施工説明書・取付図面
- 比率：4:3（目安 1600×1200px）／優先度：B
- 保存先：`public/images/visual/prodonly-included-manual.jpg`
- 現在の代替写真：`/images/sign-types/plate-sign/preparation/scene-03-design-memo.jpg`
- alt（生成後）：看板に同梱する写真付きの施工説明書と取付図面

```
Close-up of an open printed installation guide for a shop sign, showing step-by-step photos of marking, drilling and mounting, laid next to an A3 mounting drawing with dimension lines and anchor positions, a tape measure and a pencil on a workbench. Soft daylight.
```

### /service/photo-consult

#### `photoconsult-step-proposal` 

- 場所：相談は3ステップ、所要時間は3分：03 提案と概算が届く
- 比率：4:3（目安 1600×1200px）／優先度：A
- 保存先：`public/images/visual/photoconsult-step-proposal.jpg`
- 現在の代替写真：`/images/sign-types/plate-sign/flow/flow-02-estimate.jpg`
- alt（生成後）：スマートフォンに届いた看板の提案。店舗写真に看板を合成した完成イメージと概算金額

```
Close-up of a Japanese shop owner's hands holding a smartphone at a cafe counter; the chat screen shows a reply with a photo of her own storefront where a new dark green sign "MIDORI CAFE" has been composited above the door, followed by a short message listing the estimated price in yen. Warm natural light, shallow depth of field.
```

### /service/inspection

#### `inspect-why-fall` 

- 場所：看板の点検が必要な3つの理由：落下事故は“ある日突然”起きる
- 比率：4:3（目安 1600×1200px）／優先度：A
- 保存先：`public/images/visual/inspect-why-fall.jpg`
- 現在の代替写真：`/images/sign-types/projecting-sign/whatis-street.jpg`
- alt（生成後）：サビたブラケットと割れた面板。通行人の頭上にある、落下の危険がある古い突き出し看板

```
Low-angle view of an old projecting sign on a Japanese shopping street: thick orange rust on the steel bracket and anchor bolts, rust streaks running down the tiled wall, a cracked and yellowed acrylic face with faded text "スナック 純", and pedestrians walking directly underneath. Overcast, windy day.
```

#### `inspect-why-law` 

- 場所：看板の点検が必要な3つの理由：多くの自治体で点検が義務に
- 比率：4:3（目安 1600×1200px）／優先度：A
- 保存先：`public/images/visual/inspect-why-law.jpg`
- 現在の代替写真：`/images/sign-types/storefront-banner/flow-check.jpg`
- alt（生成後）：有資格者が点検表を手に、ビルの壁面看板を確認する様子

```
A Japanese sign inspector in a navy uniform and white helmet, seen from behind, holds a clipboard with a printed inspection checklist and looks up at a large illuminated wall sign "HOTEL KAEDE" on a four-story building, while a colleague photographs the mounting points with a tablet. Overcast daylight, documentary style.
```

#### `inspect-why-cost` 

- 場所：看板の点検が必要な3つの理由：点検は修理より圧倒的に安い
- 比率：4:3（目安 1600×1200px）／優先度：A
- 保存先：`public/images/visual/inspect-why-cost.jpg`
- 現在の代替写真：`/images/sign-types/channel-letter/install-highwork.jpg`
- alt（生成後）：点検で見つかったボルトの緩みを、その場で増し締めする職人の手元

```
Close-up of a sign technician's gloved hands tightening an anchor bolt on the steel bracket of a projecting sign with a torque wrench, high on a building wall; a small yellow inspection tag hangs from the bracket and the edge of a white helmet is visible. Clear blue sky.
```

#### `inspect-flow-report` 

- 場所：点検の流れ：04 写真付き報告書をお渡し
- 比率：4:3（目安 1600×1200px）／優先度：C
- 保存先：`public/images/visual/inspect-flow-report.jpg`
- 現在の代替写真：`/images/sign-types/plate-sign/flow/flow-02-estimate.jpg`
- alt（生成後）：劣化箇所の写真と緊急度を記載した看板の点検報告書

```
A printed sign inspection report lying on an office desk: pages with photos of rusted bolts circled in red, a checklist table with marks and urgency labels, next to a tablet showing the same close-up photos and a pen. Soft daylight, clean and professional.
```

### /service/inspection, /service/removal

#### `inspect-after-removal` 

- 場所：点検のあとも、ワンストップで：撤去・処分（撤去ページ「撤去までの流れ」04 撤去・処分・補修でも使用）
- 比率：4:3（目安 1600×1200px）／優先度：B
- 保存先：`public/images/visual/inspect-after-removal.jpg`
- 現在の代替写真：`/images/sign-types/freestanding-sign/const-crane.jpg`
- alt（生成後）：使われなくなったポール看板を高所作業車で撤去する様子

```
Two workers in navy uniforms and white helmets in the bucket of an aerial work platform removing the faded, cracked face panels of an old unused roadside pole sign beside a closed shop's parking lot in suburban Japan; a crane truck with orange cones waits below. Clear afternoon.
```

### /service/repair, /service/inspection

#### `repair-menu-led` 

- 場所：修理・リニューアルのメニュー：LED交換・LED化（点検ページ「点検のあとも」の修理・LED交換でも使用）
- 比率：4:3（目安 1600×1200px）／優先度：A
- 保存先：`public/images/visual/repair-menu-led.jpg`
- 現在の代替写真：`/images/sign-types/freestanding-sign/make-led.jpg`
- alt（生成後）：面板を外した電飾看板の中で、LEDモジュールと電源を交換する職人

```
A Japanese sign technician in navy uniform, seen from the side on an aerial work platform, replacing a strip of LED modules inside an internally lit box sign whose acrylic face panel has been removed and set aside; new LED modules and a power supply unit rest on the platform floor. Early evening, the street below softly blurred.
```

### /service/design

#### `design-decide-color` 

- 場所：看板デザインで決めること：配色
- 比率：4:3（目安 1600×1200px）／優先度：A
- 保存先：`public/images/visual/design-decide-color.jpg`
- 現在の代替写真：`/images/sign-types/plate-sign/hero/hero-02-yakitori.jpg`
- alt（生成後）：業種に合わせた配色の看板が並ぶ通り（和食は黒×金、クリニックは白×青、カフェは木目×白）

```
Three neighboring small shops on a Japanese street photographed head-on in soft daylight, each with a sign in a typical color scheme for its trade: a black fascia with gold brush letters "割烹 一灯" for a Japanese restaurant, a white panel with blue letters "あおば内科" for a clinic, and a natural wood board with white letters "KINOKO CAFE" for a cafe. High contrast, easy to read from the sidewalk.
```

#### `design-decide-font` 

- 場所：看板デザインで決めること：フォント
- 比率：4:3（目安 1600×1200px）／優先度：B
- 保存先：`public/images/visual/design-decide-font.jpg`
- 現在の代替写真：`/images/sign-types/channel-letter/gallery-shizuku.jpg`
- alt（生成後）：筆文字の和食店とセリフ体のサロン。書体で店の雰囲気が変わる看板

```
Two neighboring storefronts on a Japanese street at the same eye level: on the left a dark-wood Japanese restaurant with large white brush-calligraphy letters "そば 庵", on the right a cream-walled hair salon with slim gold serif letters "Maison Lien". Soft afternoon light, both signs sharp and legible, showing how the typeface sets the mood.
```

#### `design-decide-copy` 

- 場所：看板デザインで決めること：文言と情報の優先順位
- 比率：4:3（目安 1600×1200px）／優先度：B
- 保存先：`public/images/visual/design-decide-copy.jpg`
- 現在の代替写真：`/images/sign-types/window-sign/gallery-ramen.jpg`
- alt（生成後）：業態名・店名・営業時間の順に大きさを変え、何の店か一目でわかる看板

```
Front view of a small Japanese ramen shop at dusk with a wide illuminated fascia sign laid out in a clear hierarchy: a large red word "らーめん", the shop name "麺屋 たけ" in bold white letters, and small opening hours "11:00-22:00" beneath; a noren curtain at the entrance and a passer-by glancing up at the sign.
```

#### `design-decide-size` 

- 場所：看板デザインで決めること：サイズと視認距離
- 比率：4:3（目安 1600×1200px）／優先度：B
- 保存先：`public/images/visual/design-decide-size.jpg`
- 現在の代替写真：`/images/sign-types/projecting-sign/whatis-street.jpg`
- alt（生成後）：通りの向かい側からでも読める大きさで文字を設計した看板

```
Pedestrian-eye-level view from across a two-lane Japanese shopping street toward a small bakery whose fascia sign "パン工房 こむぎ" has large letters clearly readable at about 15 meters; a person on the near sidewalk glances across at it. Late afternoon light with a realistic sense of distance.
```

### /company

#### `company-about-history` 

- 場所：看板の専門企業として、30年以上：30年以上の看板専門実績
- 比率：4:3（目安 1600×1200px）／優先度：A
- 保存先：`public/images/visual/company-about-history.jpg`
- 現在の代替写真：`/images/sign-types/plate-sign/flow/flow-05-production.jpg`
- alt（生成後）：経験を積んだ職人が看板を仕上げる自社工場

```
Wide view of a well-organized Japanese sign workshop: a veteran craftsman with gray hair in a navy uniform, seen in profile, finishing the edge of a large acrylic sign panel, while younger staff run a flatbed UV printer and a CNC router in the background; finished signs for various shops lean against the wall. Bright, clean lighting.
```

#### `company-about-onestop` 

- 場所：看板の専門企業として、30年以上：デザイン〜製作〜施工までワンストップ
- 比率：4:3（目安 1600×1200px）／優先度：A
- 保存先：`public/images/visual/company-about-onestop.jpg`
- 現在の代替写真：`/images/sign-types/plate-sign/flow/flow-04-design.jpg`
- alt（生成後）：デザイナーと職人が、看板のデザイン案と製作方法を打ち合わせる様子

```
In a Japanese sign company studio beside the workshop, a designer seen from behind shows a storefront sign mockup on a large monitor to a craftsman in navy work clothes holding an acrylic color sample; printed sign proofs and material samples are spread on the desk. Natural daylight.
```

#### `company-about-network` 

- 場所：看板の専門企業として、30年以上：全国50拠点以上の施工ネットワーク
- 比率：4:3（目安 1600×1200px）／優先度：A
- 保存先：`public/images/visual/company-about-network.jpg`
- 現在の代替写真：`/images/sign-types/plate-sign/flow/flow-06-installation.jpg`
- alt（生成後）：各地の現場で看板を取り付ける施工チームと作業車

```
Three Japanese sign installers in navy uniforms and white helmets, seen from behind, standing beside a white aerial work platform truck and looking up at a newly installed illuminated fascia sign "ひなた整骨院" on a roadside clinic in a regional city. Golden-hour light.
```

#### `company-about-trust` 

- 場所：看板の専門企業として、30年以上：上場グループの信頼性
- 比率：4:3（目安 1600×1200px）／優先度：B
- 保存先：`public/images/visual/company-about-trust.jpg`
- 現在の代替写真：`/images/industries/office.jpg`
- alt（生成後）：店舗オーナーに看板の提案と見積もりを説明する担当者

```
A bright meeting room in a Japanese sign company: a staff member in a navy jacket, seen in profile, explains a printed sign proposal and estimate to a smiling shop-owner couple across the table, with sign material samples and a tablet showing a storefront mockup. Calm, trustworthy atmosphere, natural light.
```

---

## 看板の種類別LP（14）

### /sign-types/channel-letter ほか汎用LP全種類

#### `lp-flow-consult` 

- 場所：ご依頼の流れ：STEP 1 ご相談
- 比率：4:3（目安 1600×1200px）／優先度：A
- 保存先：`public/images/visual/lp-flow-consult.jpg`
- 現在の代替写真：`/images/sign-types/plate-sign/flow/flow-01-inquiry.jpg`
- alt（生成後）：店舗の写真をスマートフォンのチャットで送って看板を相談する店主の手元

```
Over-the-shoulder close-up of a Japanese bakery owner in a beige linen apron sitting at her wooden shop counter, sending a photo of her storefront in a generic chat app on a smartphone; the screen shows the shop facade photo and a few short message bubbles (no app logos). A tape measure and a coffee cup on the counter, soft morning light from the shop window.
```

#### `lp-flow-estimate` 

- 場所：ご依頼の流れ：STEP 2 お見積もり・ご提案
- 比率：4:3（目安 1600×1200px）／優先度：A
- 保存先：`public/images/visual/lp-flow-estimate.jpg`
- 現在の代替写真：`/images/sign-types/plate-sign/flow/flow-02-estimate.jpg`
- alt（生成後）：店舗写真に看板のイメージを重ねてサイズと見積もりを作成する看板会社のスタッフ

```
A Japanese sign company staff member in a navy work jacket at a tidy office desk preparing a quote: the laptop screen shows a customer's storefront photo with a sign mockup overlaid and dimension lines, next to a printed estimate sheet, a steel tape measure and small material samples of aluminum composite and acrylic. Side view, natural window light.
```

#### `lp-flow-design` 

- 場所：ご依頼の流れ：STEP 3 デザイン確認
- 比率：4:3（目安 1600×1200px）／優先度：A
- 保存先：`public/images/visual/lp-flow-design.jpg`
- 現在の代替写真：`/images/sign-types/plate-sign/flow/flow-04-design.jpg`
- alt（生成後）：デュアルモニターで店舗看板のデザイン案を仕上げるデザイナー

```
A Japanese graphic designer seen from behind at a desk with two monitors, refining a storefront sign design for a ramen shop: one screen shows a black fascia sign with bold white brush lettering "麺処 はやて", the other shows three color variations side by side. Printed color swatches and a pen tablet on the desk, warm studio lighting.
```

#### `lp-flow-make-install` 

- 場所：ご依頼の流れ：STEP 4 製作・お届け／施工
- 比率：4:3（目安 1600×1200px）／優先度：A
- 保存先：`public/images/visual/lp-flow-make-install.jpg`
- 現在の代替写真：`/images/sign-types/plate-sign/flow/flow-06-installation.jpg`
- alt（生成後）：完成した看板を店舗の入口上に取り付ける職人と、見守る店主

```
Two Japanese sign installers in navy uniforms and white helmets mounting a new dark green fascia sign with cream dimensional letters "KOMORE CAFE" above the entrance of a small wooden-front cafe, one on a stepladder leveling it, the other steadying it from below; the smiling owner in an apron watches from the doorway. A white work van parked nearby, bright afternoon light.
```

#### `lp-midcta-photo` 

- 場所：中間CTA：設置場所の写真を送るだけで概算をお出しします
- 比率：4:3（目安 1600×1200px）／優先度：B
- 保存先：`public/images/visual/lp-midcta-photo.jpg`
- 現在の代替写真：`/images/sign-types/plate-sign/preparation/scene-01-photo-place.jpg`
- alt（生成後）：看板を付けたい店舗の正面をスマートフォンで撮影する店主

```
A Japanese shop owner standing on the sidewalk across from her small hair salon, holding up a smartphone to photograph the empty fascia area above the glass entrance; the phone screen clearly shows the storefront. Potted olive tree by the door, clear daytime light, shot from behind her shoulder.
```

### /sign-types/plate-sign

#### `lp-plate-drill-hole` 

- 場所：取付がもっとラクになる「穴あけ加工」
- 比率：4:3（目安 1600×1200px）／優先度：B
- 保存先：`public/images/visual/lp-plate-drill-hole.jpg`
- 現在の代替写真：`/images/sign-types/acrylic-sign/spec/spec-flat.jpg`
- alt（生成後）：四隅に穴あけ加工したプレート看板を電動ドリルでビス留めする手元

```
Close-up of a gloved hand driving a stainless screw with a compact cordless drill through a pre-drilled corner hole of a navy aluminum composite plate sign reading "AOBA 整骨院" in white, held level against a light gray exterior wall beside a shop entrance. The other three corner holes are visible, a small spirit level rests on top. Daylight, shallow depth of field.
```

#### `lp-plate-fullsupport` 

- 場所：難しそうなら、施工までお任せください（FULL SUPPORT）
- 比率：4:3（目安 1600×1200px）／優先度：A
- 保存先：`public/images/visual/lp-plate-fullsupport.jpg`
- 現在の代替写真：`/images/sign-types/channel-letter/install-crane.jpg`
- alt（生成後）：高所作業車で2階の大型プレート看板を取り付ける職人

```
Two Japanese sign installers in navy uniforms and white helmets in the bucket of a compact aerial work platform truck, fixing a large full-color plate sign reading "とんかつ 光福" across the second floor of a small restaurant building. Orange traffic cones and a yellow-black safety bar on the sidewalk, a coworker guiding from below. Clear blue sky, wide shot from across the street.
```

#### `lp-plate-diy-outdoor-pair` 

- 場所：こんな状況なら、自分で取付けOK：2人で取付、屋外、低所(〜2m)
- 比率：3:2（目安 1620×1080px）／優先度：B
- 保存先：`public/images/visual/lp-plate-diy-outdoor-pair.jpg`
- 現在の代替写真：`/images/sign-types/plate-sign/construction/scene-02-outdoor-pair.jpg`
- alt（生成後）：店主とスタッフの2人で入口横の壁にプレート看板をビス留めする様子

```
A Japanese izakaya owner and his staff member, both in casual work clothes, mounting a mid-size black plate sign with white brush lettering "炭火焼鳥 とりまる" on the wall next to the entrance at eye level: one holds it level, the other drives a screw with a cordless drill. Noren curtain, wooden lattice door, late afternoon light.
```

#### `lp-plate-diy-large-team` 

- 場所：こんな状況なら、自分で取付けOK：3人以上で取付、サブロク版まで
- 比率：3:2（目安 1620×1080px）／優先度：B
- 保存先：`public/images/visual/lp-plate-diy-large-team.jpg`
- 現在の代替写真：`/images/sign-types/plate-sign/construction/scene-03-large-team.jpg`
- alt（生成後）：スタッフ3人で大型のプレート看板を店舗正面に取り付ける様子

```
Three staff members of a small Japanese auto repair shop in gray work uniforms installing a large yellow and navy plate sign reading "AUTO SERVICE タナカ" above the garage opening: two hold the sign on short stepladders while the third drives screws with a cordless drill. Corrugated metal facade, bright daylight.
```

#### `lp-plate-compare-plate` 

- 場所：他の看板種類との違い：プレート看板（コスパ重視・デザイン自由度）
- 比率：4:3（目安 1600×1200px）／優先度：B
- 保存先：`public/images/visual/lp-plate-compare-plate.jpg`
- 現在の代替写真：`/images/photo-guide/storefront-wide.jpg`
- alt（生成後）：料理写真入りのフルカラーデザインのプレート看板を掲げた飲食店

```
Front view of a small Japanese curry restaurant with a wide full-color plate sign above the entrance: warm orange background, large black lettering "カレー食堂 ひなた" and a photo of a curry plate printed on the right side. Wooden sliding door, menu board on the sidewalk, bright daylight.
```

### /sign-types/stainless-letter

#### `lp-stainless-whatis-premium` 

- 場所：ステンレス切文字とは？：圧倒的な高級感・重厚感
- 比率：4:3（目安 1600×1200px）／優先度：A
- 保存先：`public/images/visual/lp-stainless-whatis-premium.jpg`
- 現在の代替写真：`/images/sign-types/channel-letter/var-stainless.jpg`
- alt（生成後）：ダークグレーの外壁に浮かせて取り付けた鏡面ステンレス切文字のファサード

```
Evening view of an upscale Japanese hair salon facade clad in dark charcoal stone, with polished mirror-finish stainless steel cut letters "LUMINA" mounted slightly off the wall, reflecting warm light from two small downlights; large glass door glowing from the interior. Elegant, high-end atmosphere.
```

#### `lp-stainless-whatis-weather` 

- 場所：ステンレス切文字とは？：屋外でもさびにくく長寿命
- 比率：4:3（目安 1600×1200px）／優先度：A
- 保存先：`public/images/visual/lp-stainless-whatis-weather.jpg`
- 現在の代替写真：`/images/sign-types/plate-sign/related/related-03-stainless.jpg`
- alt（生成後）：雨上がりの外壁で水滴をはじくヘアライン仕上げのステンレス切文字

```
Low-angle view of brushed hairline-finish stainless steel cut letters "ASAHI BLDG" on the beige tiled exterior of a Japanese office building just after rain; small water droplets bead on the letters, which remain clean and rust-free, wet sidewalk and a passing umbrella softly blurred below. Overcast light breaking through.
```

#### `lp-stainless-whatis-maintenance` 

- 場所：ステンレス切文字とは？：汚れに強くメンテが簡単
- 比率：4:3（目安 1600×1200px）／優先度：A
- 保存先：`public/images/visual/lp-stainless-whatis-maintenance.jpg`
- 現在の代替写真：`/images/sign-types/channel-letter/var-stainless-close.jpg`
- alt（生成後）：ステンレス切文字をクロスで拭き上げる手元

```
Close-up of a hand in a light gray microfiber cloth wiping a brushed stainless steel cut letter "K" of a dental clinic name sign "KOYAMA DENTAL" mounted on a white wall at an entrance; the wiped area shines clearly. Clean, bright daylight, shallow depth of field.
```

#### `lp-stainless-whatis-versatile` 

- 場所：ステンレス切文字とは？：屋外サインにも内装ロゴにも
- 比率：4:3（目安 1600×1200px）／優先度：A
- 保存先：`public/images/visual/lp-stainless-whatis-versatile.jpg`
- 現在の代替写真：`/images/sign-types/stainless-letter.jpg`
- alt（生成後）：オフィスの受付壁に取り付けたステンレス切文字の社名ロゴ

```
Bright Japanese office reception area with a light oak reception counter and a white wall behind it, where brushed stainless steel cut letters "NEXT FIELD" and a small Japanese subtitle "株式会社ネクストフィールド" are mounted with a subtle shadow; a potted plant on the side, soft ceiling downlights.
```

---

## 記事・エリア・業種・料金（27）

### /guide, /guide/category/basics

#### `guide-cat-basics` 

- 場所：知りたいことから探す：看板の基礎知識（カテゴリページのヒーローにも使用）
- 比率：4:3（目安 1600×1200px）／優先度：B
- 保存先：`public/images/visual/guide-cat-basics.jpg`
- 現在の代替写真：`/images/sign-types/plate-sign/related/related-04-all.jpg`
- alt（生成後）：壁面の立体文字・丸型の突き出し看板・A型スタンド・ウィンドウサインなど、種類の違う看板をそろえたカフェの外観

```
A small corner cafe on a Japanese shopping street that shows several sign types at once: a dark wooden fascia with brass dimensional letters "KOMORE CAFE", a round illuminated projecting sign with a coffee-cup logo, a wooden A-frame menu stand by the door and frosted window lettering with opening hours. Neighboring shops show a navy fabric banner and a vertical nobori flag. Late afternoon, eye-level view from across the narrow street.
```

### /guide, /guide/category/cost

#### `guide-cat-cost` 

- 場所：知りたいことから探す：費用・相場（カテゴリページのヒーローにも使用）
- 比率：4:3（目安 1600×1200px）／優先度：B
- 保存先：`public/images/visual/guide-cat-cost.jpg`
- 現在の代替写真：`/images/sign-types/plate-sign/flow/flow-02-estimate.jpg`
- alt（生成後）：看板の見積書と店舗の写真を並べて、製作費と施工費の内訳を確認する店主と担当者の手元

```
Close-up over a wooden table in a small Japanese cafe before opening: a printed sign quotation with itemized lines for production, installation and design and a total in yen, a calculator, a printed photo of the shop front and a color swatch fan. The owner's hand in an apron sleeve points at the total while a sign company staff member in a navy polo holds a pen. Warm natural window light.
```

### /guide, /guide/category/design

#### `guide-cat-design` 

- 場所：知りたいことから探す：デザイン・集客（カテゴリページのヒーローにも使用）
- 比率：4:3（目安 1600×1200px）／優先度：B
- 保存先：`public/images/visual/guide-cat-design.jpg`
- 現在の代替写真：`/images/sign-types/channel-letter/flow-design.jpg`
- alt（生成後）：ラーメン店の店頭幕の配色と書体を3案並べて比べるデザイナー

```
Over-the-shoulder view of a Japanese sign designer at a wide monitor comparing three layout options for a ramen shop fascia banner reading "麺処 はやて" in different brush fonts and color schemes (black and white, red and white, indigo and white). Printed color proofs and a swatch fan lie on the desk beside a pen tablet. Soft daylight studio.
```

### /guide, /guide/category/rules

#### `guide-cat-rules` 

- 場所：知りたいことから探す：ルール・法律（カテゴリページのヒーローにも使用）
- 比率：4:3（目安 1600×1200px）／優先度：B
- 保存先：`public/images/visual/guide-cat-rules.jpg`
- 現在の代替写真：`/images/sign-types/storefront-banner/flow-check.jpg`
- alt（生成後）：商店街の歩道で、突き出し看板の高さと出幅をメジャーで確認する看板会社のスタッフ

```
On a Japanese shopping street sidewalk, a sign company staff member in a navy work jacket and white helmet measures the clearance under a round projecting sign with a long tape measure, while a colleague holds a clipboard with a permit application form. A row of projecting signs from neighboring shops recedes down the street. Overcast daylight, documentary style.
```

### /guide, /guide/category/diy-materials

#### `guide-cat-diy-materials` 

- 場所：知りたいことから探す：自作・看板資材（カテゴリページのヒーローにも使用）
- 比率：4:3（目安 1600×1200px）／優先度：B
- 保存先：`public/images/visual/guide-cat-diy-materials.jpg`
- 現在の代替写真：`/images/sign-types/karup-letter/construction/construction-diy.jpg`
- alt（生成後）：アルミ複合板にカッティングシートの文字をスキージーで貼って看板を自作する手元

```
Top-down view of a workbench where a shop owner makes a DIY sign: white cutting-vinyl letters "HANA BAKERY" being pressed onto a dark navy aluminum composite panel with a yellow squeegee, transfer tape half peeled. A roll of vinyl, a craft knife, a steel ruler, masking tape and a tape measure lie around. Hands in view, bright natural light.
```

### /guide, /guide/category/opening

#### `guide-cat-opening` 

- 場所：知りたいことから探す：開業・店舗運営（カテゴリページのヒーローにも使用）
- 比率：4:3（目安 1600×1200px）／優先度：B
- 保存先：`public/images/visual/guide-cat-opening.jpg`
- 現在の代替写真：`/images/sign-types/storefront-banner/gallery-grand-open.jpg`
- alt（生成後）：オープン初日、新しい看板とのぼり・お祝いの花を並べたパン屋の店先で最初のお客様を迎える店主

```
Opening day of a small Japanese bakery: a new warm-wood fascia sign with carved letters "麦の音 BAKERY", two congratulatory flower stands at the entrance, a red "OPEN" nobori flag and an A-frame menu board. The young owner in an apron welcomes the first customers at the door. Morning sunlight, slightly low angle.
```

### /guide, /guide/category/maintenance

#### `guide-cat-maintenance` 

- 場所：知りたいことから探す：点検・修理・撤去（カテゴリページのヒーローにも使用）
- 比率：4:3（目安 1600×1200px）／優先度：B
- 保存先：`public/images/visual/guide-cat-maintenance.jpg`
- 現在の代替写真：`/images/sign-types/plate-sign/construction/scene-04-high-pro.jpg`
- alt（生成後）：高所作業車の上で、電飾看板の取付金具と内部のLEDを点検する職人

```
A Japanese sign technician in a navy uniform and white helmet, standing in the bucket of an aerial work platform, inspects the mounting bracket of an illuminated box sign reading "居酒屋 ほたる" on the second floor with a flashlight; the face panel is open, showing LED modules inside. Dusk, the sign partly lit, orange cones on the sidewalk below.
```

### /guide/[slug]（全記事）

#### `guide-author-consult` 

- 場所：記事末尾の著者ボックス：相談・提案（編集部）
- 比率：4:3（目安 1600×1200px）／優先度：C
- 保存先：`public/images/visual/guide-author-consult.jpg`
- 現在の代替写真：`/images/sign-types/window-sign/flow-consult.jpg`
- alt（生成後）：お客様から届いた店舗写真をもとに、看板の提案をまとめる編集部スタッフ

```
In a bright Japanese sign company office, two staff members in navy polo shirts review a customer's storefront photo on a large monitor, with printed sign mockups pinned to a corkboard behind them. One takes notes on a printed estimate. Natural daylight, side view, faces partly turned away.
```

#### `guide-author-factory` 

- 場所：記事末尾の著者ボックス：自社工場
- 比率：4:3（目安 1600×1200px）／優先度：C
- 保存先：`public/images/visual/guide-author-factory.jpg`
- 現在の代替写真：`/images/sign-types/plate-sign/flow/flow-05-production.jpg`
- alt（生成後）：自社工場でアルミ複合板の看板を出力し、色を確認する職人

```
Inside a clean Japanese sign factory: a large UV flatbed printer prints a colorful cafe sign onto an aluminum composite panel while a craftsman in a navy work uniform checks the color against a printed proof. Stacks of panels and vinyl rolls in the background. Bright factory lighting.
```

#### `guide-author-install` 

- 場所：記事末尾の著者ボックス：施工職人
- 比率：4:3（目安 1600×1200px）／優先度：C
- 保存先：`public/images/visual/guide-author-install.jpg`
- 現在の代替写真：`/images/sign-types/plate-sign/flow/flow-06-installation.jpg`
- alt（生成後）：取り付けた看板を店主と一緒に見上げて仕上がりを確認する施工職人

```
Two Japanese sign installers in navy uniforms and white helmets stand on the sidewalk with a smiling shop owner, all looking up at a newly installed black fascia sign with gold letters "蕎麦 結" above a wooden entrance. A stepladder and a toolbox at their feet. Late afternoon light, seen from behind at a slight angle.
```

#### `guide-inline-cta-photo` 

- 場所：本文中の相談CTA「写真を送るだけで相談できます」
- 比率：4:3（目安 1600×1200px）／優先度：B
- 保存先：`public/images/visual/guide-inline-cta-photo.jpg`
- 現在の代替写真：`/images/sign-types/plate-sign/preparation/scene-01-photo-place.jpg`
- alt（生成後）：スマートフォンで店舗の正面を撮影し、看板の相談用に写真を送ろうとしている店主

```
Over-the-shoulder view of a Japanese shop owner holding up a smartphone to photograph the front of her small florist shop; the phone screen shows the whole facade with an empty fascia where a new sign will go. Buckets of flowers on the sidewalk, soft morning light.
```

### /guide/[slug]（EC送客のある記事）

#### `guide-ec-materials` 

- 場所：資材・既製品だけ欲しい方は、看板通販サインシティで
- 比率：4:3（目安 1600×1200px）／優先度：C
- 保存先：`public/images/visual/guide-ec-materials.jpg`
- 現在の代替写真：`/images/sign-types/storefront-banner/whatis-unbox.jpg`
- alt（生成後）：通販で届いた看板資材（のぼり・ポール・カッティングシート・アルミ複合板）を開封する様子

```
An opened cardboard delivery box on a shop counter, neatly packed with sign supplies: a printed green nobori flag, a folded nobori pole, rolls of colored cutting vinyl, a yellow squeegee and a small printed aluminum composite panel. A shop owner's hands lift the flag out. Bright, clean, slightly top-down angle.
```

### /area

#### `area-hub-hero` 

- 場所：ページ上部（全国47都道府県に対応しています）
- 比率：4:3（目安 1600×1200px）／優先度：B
- 保存先：`public/images/visual/area-hub-hero.jpg`
- 現在の代替写真：`/images/sign-types/freestanding-sign/const-crane-shop.jpg`
- alt（生成後）：地方都市のロードサイド店舗で、クレーン車を使って大型の看板を取り付ける施工チーム

```
A sign installation crew in navy uniforms and white helmets mounts a large illuminated fascia sign "ドラッグ さくら" onto a roadside store in a regional Japanese town using a small crane truck; one worker guides with hand signals, cones around the truck. Low mountains faintly visible behind, clear blue sky, wide shot.
```

### /area, /area/[北海道・東北の各県]

#### `area-region-hokkaido-tohoku` 

- 場所：地方ブロック：北海道・東北（気候と看板づくりの注意点）
- 比率：4:3（目安 1600×1200px）／優先度：C
- 保存先：`public/images/visual/area-region-hokkaido-tohoku.jpg`
- 現在の代替写真：`/images/sign-types/freestanding-sign/const-crane.jpg`
- alt（生成後）：雪の残る北国の商店街で、亜鉛メッキの金具で突き出し看板を取り付ける職人

```
Winter in a snowy Hokkaido town: a sign installer in a navy insulated jacket and white helmet on a ladder fixes a galvanized steel bracket for a projecting sign "ラーメン 雪花" on a small ramen shop, snow piled along the sidewalk and icicles on the eaves, breath visible. Bright overcast winter light.
```

### /area, /area/[関東の各都県]

#### `area-region-kanto` 

- 場所：地方ブロック：関東（気候と看板づくりの注意点）
- 比率：4:3（目安 1600×1200px）／優先度：C
- 保存先：`public/images/visual/area-region-kanto.jpg`
- 現在の代替写真：`/images/sign-types/projecting-sign/install-highwork.jpg`
- alt（生成後）：都心の雑居ビルで、高所作業車を使って縦長の突き出し看板を取り付ける職人

```
A busy Tokyo side street lined with narrow multi-tenant buildings: an aerial work platform truck at the curb with cones and a yellow-black safety bar, two installers in navy uniforms and white helmets mounting a tall vertical projecting sign "BAR 灯" on the fourth floor. Pedestrians walking below, late afternoon.
```

### /area, /area/[中部・北陸の各県]

#### `area-region-chubu-hokuriku` 

- 場所：地方ブロック：中部・北陸（気候と看板づくりの注意点）
- 比率：4:3（目安 1600×1200px）／優先度：C
- 保存先：`public/images/visual/area-region-chubu-hokuriku.jpg`
- 現在の代替写真：`/images/sign-types/freestanding-sign/make-welding.jpg`
- alt（生成後）：名古屋の看板工場で、自立看板の鉄骨フレームを溶接する職人

```
Inside a sign factory in Nagoya: a craftsman in a navy work uniform and welding mask welds a steel frame for a pole sign, sparks flying, with finished colorful aluminum sign faces leaning against the wall. Warm industrial light.
```

### /area, /area/[関西の各府県]

#### `area-region-kansai` 

- 場所：地方ブロック：関西（気候と看板づくりの注意点）
- 比率：4:3（目安 1600×1200px）／優先度：C
- 保存先：`public/images/visual/area-region-kansai.jpg`
- 現在の代替写真：`/images/sign-types/projecting-sign/whatis-street.jpg`
- alt（生成後）：夕暮れの大阪の商店街に、突き出し看板や店頭幕が並ぶ通り

```
Evening in an Osaka shopping street: a row of colorful projecting signs and fabric banners for an okonomiyaki shop "お好み焼 まる", a takoyaki stand and a retro kissaten, warm lights coming on and shoppers walking by. Lively but tidy, eye-level view.
```

### /area, /area/[中国・四国の各県]

#### `area-region-chugoku-shikoku` 

- 場所：地方ブロック：中国・四国（気候と看板づくりの注意点）
- 比率：4:3（目安 1600×1200px）／優先度：C
- 保存先：`public/images/visual/area-region-chugoku-shikoku.jpg`
- 現在の代替写真：`/images/sign-types/channel-letter/install-anchor.jpg`
- alt（生成後）：瀬戸内の海沿いのカフェで、塩害に強いステンレス金具で看板を固定する職人の手元

```
Close-up of a sign installer's gloved hands tightening stainless steel bolts on a sign bracket at a seaside cafe in Setouchi, brushed stainless letters "UMI CAFE" partly visible on the white wall, the calm blue Seto Inland Sea and small islands behind. Bright sunny day.
```

### /area, /area/[九州・沖縄の各県]

#### `area-region-kyushu-okinawa` 

- 場所：地方ブロック：九州・沖縄（気候と看板づくりの注意点）
- 比率：4:3（目安 1600×1200px）／優先度：C
- 保存先：`public/images/visual/area-region-kyushu-okinawa.jpg`
- 現在の代替写真：`/images/sign-types/freestanding-sign/const-foundation.jpg`
- alt（生成後）：南国の強い日差しの下、台風に備えて基礎を強くした自立看板を建てる職人

```
Under strong southern sun in Okinawa, sign installers in navy uniforms and white helmets bolt a sturdy pole sign "そば処 ちゅら" onto a reinforced concrete foundation in front of a roadside restaurant, palm trees and a clear blue sky. Wide shot.
```

### /area/[slug]（47都道府県共通）

#### `area-service-production-only` 

- 場所：〇〇で承っていること：製作のみ（全国発送）
- 比率：4:3（目安 1600×1200px）／優先度：B
- 保存先：`public/images/visual/area-service-production-only.jpg`
- 現在の代替写真：`/images/sign-types/plate-sign/flow/flow-product-05-delivery.jpg`
- alt（生成後）：取付金具・原寸テンプレート・説明書と一緒に看板を梱包して発送する様子

```
In a Japanese sign workshop's shipping area, a staff member in a navy uniform packs a finished dark-green plate sign "花の家" into a padded cardboard box together with mounting brackets, a paper installation template and an instruction sheet. Shipping labels and packing tape on the table. Bright light.
```

#### `area-service-installation` 

- 場所：〇〇で承っていること：製作＋施工
- 比率：4:3（目安 1600×1200px）／優先度：B
- 保存先：`public/images/visual/area-service-installation.jpg`
- 現在の代替写真：`/images/sign-types/storefront-banner/whatis-install.jpg`
- alt（生成後）：地域の協力職人が、食堂の入口の上に新しい看板を取り付けている様子

```
Two Japanese sign installers in navy uniforms and white helmets on stepladders mount a warm-wood fascia sign with black letters "食堂 こはる" above a small diner entrance, cones on the sidewalk, the owner watching from the doorway. Bright afternoon.
```

#### `area-service-inspection` 

- 場所：〇〇で承っていること：看板の点検
- 比率：4:3（目安 1600×1200px）／優先度：B
- 保存先：`public/images/visual/area-service-inspection.jpg`
- 現在の代替写真：`/images/sign-types/projecting-sign/install-scaffold.jpg`
- alt（生成後）：突き出し看板の取付金具のサビやボルトの緩みを確かめ、タブレットで記録する職人

```
A sign inspector in a navy uniform and white helmet on a ladder photographs the mounting bracket of a weathered projecting sign with a tablet, checking a slightly rusted bolt with a gloved hand; an inspection checklist clipped to his belt. Overcast daylight on a city side street.
```

#### `area-service-removal` 

- 場所：〇〇で承っていること：看板の撤去・修理
- 比率：4:3（目安 1600×1200px）／優先度：B
- 保存先：`public/images/visual/area-service-removal.jpg`
- 現在の代替写真：`/images/sign-types/channel-letter/install-crane.jpg`
- alt（生成後）：閉店した店舗の古い看板を高所作業車で取り外す撤去作業

```
Two installers in the bucket of an aerial work platform lower an old, sun-faded fascia sign from a closed shop with its shutter down; cones and a safety bar on the sidewalk, the truck bed ready to receive the panel. Overcast daylight, wide shot from across the street.
```

### /price

#### `price-tip-data` 

- 場所：看板を安く、効果的に作るコツ：デザインデータを入稿する
- 比率：4:3（目安 1600×1200px）／優先度：B
- 保存先：`public/images/visual/price-tip-data.jpg`
- 現在の代替写真：`/images/sign-types/plate-sign/flow/flow-04-design.jpg`
- alt（生成後）：お店のロゴのデータを看板の入稿用に確認する店主の手元

```
A laptop on a cafe counter shows a vector logo "MORI DELI" open in an illustration app with anchor points visible, next to a printed shop card and menu with the same logo. The owner's hand rests on the trackpad. Soft daylight.
```

#### `price-tip-diy` 

- 場所：看板を安く、効果的に作るコツ：製作のみで頼み、自分で付ける
- 比率：4:3（目安 1600×1200px）／優先度：B
- 保存先：`public/images/visual/price-tip-diy.jpg`
- 現在の代替写真：`/images/sign-types/channel-letter/install-tape.jpg`
- alt（生成後）：届いたプレート看板を、店主が付属のテンプレートを使って自分で壁に取り付けている様子

```
A young Japanese shop owner in an apron fixes a wood-grain plate sign "atelier mimi" to the wall beside her shop door with a cordless screwdriver, a paper template and a small level taped to the wall. Plants and a bench nearby, bright morning light.
```

#### `price-tip-bundle` 

- 場所：看板を安く、効果的に作るコツ：複数の看板をまとめて施工する
- 比率：4:3（目安 1600×1200px）／優先度：B
- 保存先：`public/images/visual/price-tip-bundle.jpg`
- 現在の代替写真：`/images/sign-types/plate-sign/flow/flow-06-installation.jpg`
- alt（生成後）：1回の出張で、壁面看板と突き出し看板をまとめて取り付ける職人

```
On one visit, two Japanese installers in navy uniforms and white helmets work side by side on a small cafe: one on a ladder mounting a round projecting sign, the other fixing a fascia sign "KOMORE CAFE" above the door, with an A-frame stand sign already placed by the entrance. One work van parked nearby, sunny afternoon.
```

#### `price-tip-ec` 

- 場所：看板を安く、効果的に作るコツ：既製品で済むものは通販で
- 比率：4:3（目安 1600×1200px）／優先度：B
- 保存先：`public/images/visual/price-tip-ec.jpg`
- 現在の代替写真：`/images/sign-types/storefront-banner/whatis-unbox.jpg`
- alt（生成後）：通販で届いた既製品ののぼりとポスタースタンドを店先で開封する店主

```
In front of a small Japanese shop, the owner unpacks ready-made items from a delivery box on the sidewalk: a standard red "営業中" nobori flag on its pole with a water-filled base, a black poster stand frame and a small chalkboard easel. Morning light.
```

---

## ページ上部（ヒーロー）・業種の代表写真（13）

### /service/inspection

#### `hero-inspection` 

- 場所：ページ上部（ヒーロー）・SNS共有画像
- 比率：4:3（目安 1600×1200px）／優先度：A
- 保存先：`public/images/visual/hero-inspection.jpg`
- 現在の代替写真：`/images/sign-types/channel-letter/install-anchor.jpg`
- alt（生成後）：高所作業車から突き出し看板の取付金具を点検する職人

```
Japanese sign technician in a navy work uniform and white helmet on an aerial work platform, checking the steel bracket of a round internally lit projecting sign reading "整骨院" with a flashlight while holding a tablet checklist. Daytime shopping street, safety harness visible, a colleague on the sidewalk below.
```

### /service/removal

#### `hero-removal` 

- 場所：ページ上部（ヒーロー）・SNS共有画像
- 比率：4:3（目安 1600×1200px）／優先度：A
- 保存先：`public/images/visual/hero-removal.jpg`
- 現在の代替写真：`/images/sign-types/channel-letter/install-highwork.jpg`
- alt（生成後）：古い看板を高所作業車で取り外す職人

```
Two Japanese workers removing an old faded fascia sign reading "らーめん 大将" from above a shop entrance using an aerial work platform, one unscrewing the bracket, the other guiding the panel down with gloved hands. Protective sheet and traffic cones on the sidewalk. Daytime, wide shot.
```

### /service/repair

#### `hero-repair` 

- 場所：ページ上部（ヒーロー）・SNS共有画像
- 比率：4:3（目安 1600×1200px）／優先度：A
- 保存先：`public/images/visual/hero-repair.jpg`
- 現在の代替写真：`/images/sign-types/channel-letter/make-wiring.jpg`
- alt（生成後）：電飾看板の内部でLEDモジュールを交換する職人の手元

```
Close-up of a Japanese technician's gloved hands replacing an LED module strip inside an opened internally lit sign box mounted on a shop wall, the acrylic face panel reading "CAFE LUCO" leaning beside the ladder. Shallow depth of field, early evening light, the new LEDs glowing bright white.
```

### /service/design

#### `hero-design` 

- 場所：ページ上部（ヒーロー）・SNS共有画像
- 比率：4:3（目安 1600×1200px）／優先度：A
- 保存先：`public/images/visual/hero-design.jpg`
- 現在の代替写真：`/images/sign-types/channel-letter/flow-design.jpg`
- alt（生成後）：店舗写真に看板を合成したデザイン案を確認するデザイナー

```
Over-the-shoulder view of a Japanese designer at a desk comparing a printed photo of a small cafe facade with a tablet showing the same facade with a new navy fascia sign reading "KANADE COFFEE" composited on it; color swatches and a font sample sheet on the wooden desk. Soft daylight.
```

### /area/[都道府県]（47ページ共通）

#### `hero-area` 

- 場所：ページ上部（ヒーロー）・SNS共有画像
- 比率：4:3（目安 1600×1200px）／優先度：A
- 保存先：`public/images/visual/hero-area.jpg`
- 現在の代替写真：`/images/sign-types/channel-letter/install-highwork.jpg`
- alt（生成後）：郊外の店舗で看板を取り付ける看板会社の職人と高所作業車

```
A white Japanese sign-company truck with an aerial work platform parked in front of a small suburban shop, two workers installing a fascia sign reading "炭火焼鳥 とり勝". Clear sky, typical Japanese roadside street with low buildings and power lines.
```

### /industries/cafe（一覧カード・ヒーロー）

#### `industry-cafe` 

- 場所：業種の代表写真
- 比率：4:3（目安 1600×1200px）／優先度：B
- 保存先：`public/images/visual/industry-cafe.jpg`
- 現在の代替写真：`/images/sign-types/channel-letter/gallery-orvena-lit.jpg`
- alt（生成後）：黒い外壁に白い立体文字の看板とA型黒板を置いたカフェの外観

```
Small Japanese specialty coffee shop facade with a black fascia and white dimensional letters "KANADE COFFEE", a chalkboard A-frame sign reading "本日のコーヒー 500円", potted plants and a wooden door. Daytime, a customer walking in.
```

### /industries/izakaya（一覧カード・ヒーロー）

#### `industry-izakaya` 

- 場所：業種の代表写真
- 比率：4:3（目安 1600×1200px）／優先度：B
- 保存先：`public/images/visual/industry-izakaya.jpg`
- 現在の代替写真：`/images/sign-types/projecting-sign/gallery-izakaya-kyutaro.jpg`
- alt（生成後）：赤提灯と光る突き出し看板の居酒屋の入口（夕方）

```
Japanese izakaya entrance at dusk: a red paper lantern, indigo noren curtain, a glowing round projecting sign reading "炉端 まる八", and a chalkboard stand reading "本日のおすすめ". Warm light spilling onto the street.
```

### /industries/ramen（一覧カード・ヒーロー）

#### `industry-ramen` 

- 場所：業種の代表写真
- 比率：4:3（目安 1600×1200px）／優先度：B
- 保存先：`public/images/visual/industry-ramen.jpg`
- 現在の代替写真：`/images/sign-types/channel-letter/gallery-ramen-red.jpg`
- alt（生成後）：赤く光る看板と縦型の幕を掲げたラーメン店の夜の外観

```
Ramen shop facade at night with a bold red backlit fascia sign reading "らーめん 一心", a vertical black fabric banner reading "濃厚豚骨", steam drifting from the door, a few customers waiting in line.
```

### /industries/bakery（一覧カード・ヒーロー）

#### `industry-bakery` 

- 場所：業種の代表写真
- 比率：4:3（目安 1600×1200px）／優先度：B
- 保存先：`public/images/visual/industry-bakery.jpg`
- 現在の代替写真：`/images/sign-types/channel-letter/gallery-patisserie.jpg`
- alt（生成後）：木製の看板とパンが並ぶショーウィンドウのベーカリー外観

```
Cream-colored Japanese bakery facade with a warm wooden fascia sign reading "パン工房 こむぎ", a display window full of breads, and a small fabric flag reading "焼きたて". Morning light, a customer with a paper bag.
```

### /industries/bar-snack（一覧カード・ヒーロー）

#### `industry-bar-snack` 

- 場所：業種の代表写真
- 比率：4:3（目安 1600×1200px）／優先度：B
- 保存先：`public/images/visual/industry-bar-snack.jpg`
- 現在の代替写真：`/images/sign-types/projecting-sign/gallery-bar-mimoza.jpg`
- alt（生成後）：階数ごとに店名を表示した雑居ビルのバー・スナックの袖看板（夜）

```
Narrow Japanese bar building at night with a vertical stack of illuminated floor signs reading "2F BAR LUNA" and "3F スナック さくら", soft warm lighting, and a small glowing stand sign with an arrow at the stairway entrance.
```

### /industries/dental（一覧カード・ヒーロー）

#### `industry-dental` 

- 場所：業種の代表写真
- 比率：4:3（目安 1600×1200px）／優先度：B
- 保存先：`public/images/visual/industry-dental.jpg`
- 現在の代替写真：`/images/sign-types/channel-letter/gallery-yuimaru-dental.jpg`
- alt（生成後）：白い外壁に青い切文字の院名とすりガラスの診療時間表示がある歯科医院

```
Clean modern Japanese dental clinic entrance with white walls and blue stainless dimensional letters "さくら歯科クリニック", frosted window film showing "診療時間 9:00-18:00", and a small parking sign "P". Bright daytime.
```

### /industries/music-school（一覧カード・ヒーロー）

#### `industry-music-school` 

- 場所：業種の代表写真
- 比率：4:3（目安 1600×1200px）／優先度：B
- 保存先：`public/images/visual/industry-music-school.jpg`
- 現在の代替写真：`/images/sign-types/projecting-sign/product-steel-studio.jpg`
- alt（生成後）：住宅の門に掲げた上品な木製のピアノ教室の看板

```
Quiet residential street in Japan: the gate of a house with an elegant small wooden plate sign reading "ひまわり ピアノ教室" and a soft green flag reading "生徒募集中", flowers by the gate. Daytime, gentle light.
```

### /sign-types/led-sign

#### `hero-led-sign` 

- 場所：ページ上部（ヒーロー）・一覧カード
- 比率：16:9（目安 1920×1080px）／優先度：A
- 保存先：`public/images/visual/hero-led-sign.jpg`
- 現在の代替写真：`/images/sign-types/channel-letter/hero.jpg`
- alt（生成後）：夜の居酒屋で赤く光る内照式の壁面看板とLED突き出し看板

```
Japanese izakaya facade at night with a glowing internally lit fascia sign reading "炉端 まる八" in white letters on a deep red backlit panel, plus a round LED projecting sign reading "生ビール". Wet street reflections, warm interior light through indigo noren curtains, a couple about to walk in.
```
