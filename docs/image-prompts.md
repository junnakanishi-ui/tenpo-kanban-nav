# 画像生成プロンプト集・差し替えガイド

店舗看板ナビで「お客様が“こんな看板いいな”と依頼を想起できる」画像を増やすためのプロンプト集です。
生成した画像は、このガイドのパスに上書き（または指定の新ファイル名で保存）してコミットすれば、コード変更なしで反映されます。

---

## 1. 共通ルール（全プロンプト共通）

生成時に必ず守ること（プロンプト末尾の「共通サフィックス」に入れてあります）。

- **実写風**: 日本の実在しそうな街並み・店舗。イラスト調・3DCG調は不可。
- **看板には必ず文字を入れる**: 白地・無地の看板は不可。店名／業種名／キャッチコピーを**短く**（3〜8文字）指定する。
- **文字は短く・大きく**: 文字崩れを避けるため、看板の主文言は1〜2語。細かい文章は入れない。
- **架空の店名のみ**: 実在ブランド・ロゴ・チェーン店名は入れない。人物は後ろ姿・手元・遠景中心（顔のアップは避ける）。
- **透かし・サイト名・URL・QRコードは入れない**。
- **1スロットにつき3〜4枚生成し、文字が正しく読めるものを採用**。崩れた文字だけ画像編集（Canva等）で直すのも可。

### 共通サフィックス（各プロンプトの末尾に付ける）

```
photorealistic, shot on a full-frame camera, 35mm lens, natural daylight, Japanese city street, clean and realistic signage with legible typographically-correct text, no watermark, no logo of real brands, no blank signs, high detail, 8k
```

ネガティブプロンプトが使えるツール（Stable Diffusion 等）の場合:

```
blank sign, empty sign, garbled text, gibberish, misspelled, illustration, anime, cartoon, 3d render, watermark, logo, text overlay, low quality, blurry, extra fingers, face close-up
```

### 推奨サイズ・形式

| 用途 | 比率 | 生成サイズ目安 | 保存サイズ | 形式 |
| --- | --- | --- | --- | --- |
| ヒーロー・業種ページ・予算カード | 16:9 | 1792×1024 以上 | 横1600px | JPEG 品質80 |
| ギャラリー・事例カード | 4:3 | 1536×1152 以上 | 横1400px | JPEG 品質80 |
| トップのヒーロー小カード | 1:1 | 1024×1024 以上 | 1200×1200 | JPEG 品質80 |
| OGP（SNS共有画像） | 1200×630 固定 | 1200×630 | 1200×630 | JPEG |

ファイルサイズの目安は **1枚 150〜300KB**。画像最適化（next/image）を無効にしているので、サイズは保存前に落としてください。

```bash
# ImageMagick（Mac: brew install imagemagick）での一括変換例
magick input.png -resize 1600x1600\> -strip -quality 80 output.jpg
```

GUIなら https://squoosh.app/ （MozJPEG 品質80・リサイズ指定）でもOKです。

---

## 2. 優先度A：今すぐ効く画像（まずここから）

### A-1. トップページのヒーロー3枚（現在700pxで解像度不足）

| 上書き先 | 比率 | プロンプト |
| --- | --- | --- |
| `public/images/hero/hero-storefront-main.jpg` | 16:9 | Street-level photo of a small Japanese cafe facade at golden hour. A wide aluminum composite fascia sign above the entrance reads "CAFE KOTORI" in warm cream letters on dark navy, with smaller Japanese text "珈琲と焼き菓子" below. A wooden A-frame sign at the door with a handwritten-style "本日のケーキ" menu. Warm interior light visible through large windows. |
| `public/images/hero/hero-dimensional-letter.jpg` | 1:1 | Close-up of a hair salon entrance wall in Japan. White painted brick wall with dimensional 3D letters "MIO HAIR" in matte gold, casting soft shadows, and a small frosted-glass door with "予約制" sticker. Potted olive tree beside the door. Afternoon light. |
| `public/images/hero/hero-promotion-sign.jpg` | 1:1 | Entrance of a Japanese ramen shop in the evening. A red fabric storefront banner (店頭幕) above the door reads "濃厚とんこつ" in bold white brush-style letters, a paper lantern glowing beside it, and a lit LED A-frame stand sign on the sidewalk showing "ランチ 900円". Steam from the kitchen window. |

### A-2. のぼり旗LPの“店頭”写真（現在はキッチンカー・イベント写真のみ）

新規ファイルとして `public/images/sign-types/original-nobori/` に保存してください（揃ったら `data/sign-types/lp/original-nobori.ts` のギャラリーに差し込みます）。

| 新ファイル名 | 比率 | プロンプト |
| --- | --- | --- |
| `shop-ramen.jpg` | 4:3 | Three identical red nobori flags (Japanese vertical banner flags, 600×1800mm) lined up along the sidewalk in front of a ramen shop. Each flag reads "ラーメン" in large white brush-style vertical text with a smaller "営業中" at the bottom. Water-filled bases visible. Daytime, shop entrance with noren curtain in background. |
| `shop-seikotsu.jpg` | 4:3 | Two green and white nobori flags standing at the entrance of a small Japanese osteopathic clinic (整骨院). The flags read "肩こり・腰痛" in large white vertical text and "交通事故治療" in smaller text. Clean white tiled facade, glass door with opening hours sticker. Overcast soft light. |
| `shop-juku.jpg` | 4:3 | Blue and yellow nobori flag in front of a cram school (学習塾) on the ground floor of a small building in a Japanese residential street. The flag reads "無料体験" in bold white vertical text with "受付中" below. A plate sign above the door reads "さくら学習塾". Late afternoon, children's bicycles parked nearby. |
| `shop-fudosan.jpg` | 4:3 | Yellow nobori flags along the glass facade of a Japanese real estate office. Flags read "賃貸" and "売買" in large black vertical text. Property listing sheets visible in the window behind. Bright daylight, street with a parked car. |
| `shop-cafe.jpg` | 4:3 | A single pink and white nobori flag at the door of a small takeout cafe in Japan. The flag reads "テイクアウト" in vertical rounded white letters with a small coffee cup icon. A chalkboard A-frame sign beside it reads "本日のおすすめ". Pastel storefront, morning light. |
| `shop-event-sale.jpg` | 4:3 | Row of five identical orange nobori flags lined along the parking lot fence of a Japanese roadside shop. Each flag reads "SALE" in white with "感謝祭" in red vertical text. Blue sky, cars parked, suburban Japan. |
| `hero.jpg`（LPヒーロー上書き用。現在 `public/images/sign-types/original-nobori-flag.jpg`） | 16:9 | Wide shot of a lively Japanese shopping street storefront: a bakery with three colorful nobori flags on the sidewalk reading "焼きたて", "パン", "食パン", a cloth storefront banner above the door reading "ベーカリー ひだまり", and customers walking past (backs to camera). Bright noon light. |

### A-3. 写真相談ページのヒーロー（現在700pxで解像度不足）

| 上書き先 | 比率 | プロンプト |
| --- | --- | --- |
| `public/images/hero/hero-photo-consult.jpg` | 4:3 | Over-the-shoulder shot of a Japanese shop owner holding a smartphone, photographing the facade of their small restaurant from across a narrow street. The phone screen shows the storefront with an old faded sign reading "喫茶". Daylight, shallow depth of field on the phone. |

---

## 3. 優先度B：ページの説得力を上げる画像

### B-1. 料金ページ「予算別・できること」4枚（現在はLPギャラリーの流用）

| 上書き先 | 比率 | プロンプト |
| --- | --- | --- |
| `public/images/price-ranges/budget-small.jpg` | 16:9 | Small Japanese takeout shop entrance with only two inexpensive signs: a yellow nobori flag reading "からあげ" and an LED A-frame stand sign showing "1個 100円". Simple facade, evening light, warm glow from the stand sign. |
| `public/images/price-ranges/budget-medium.jpg` | 16:9 | Newly opened Japanese bistro facade with a full-width aluminum composite fascia sign reading "BISTRO AOBA" in white on dark green, plus a wooden A-frame menu board on the sidewalk reading "LUNCH 1,200円". Fresh, clean, daytime. |
| `public/images/price-ranges/budget-large.jpg` | 16:9 | Upscale Japanese dental clinic entrance: brushed stainless steel cut letters "AOBA DENTAL" on a white wall, a round LED projecting sign with a tooth icon and "歯科" on the corner, and frosted window film with "診療時間 9:00-19:00". Blue hour, warm interior light. |
| `public/images/price-ranges/budget-premium.jpg` | 16:9 | Night photo of a Japanese roadside clinic building with large illuminated channel letters "SORA CLINIC" on the facade, a tall freestanding pole sign at the parking entrance reading "そらクリニック 内科・小児科", and a glowing LED projecting sign. Cars in the lot, deep blue sky. |

### B-2. 業種ページのヒーロー8枚（現在1000px・差し替え任意）

現状のままでも使えます。より高解像度にしたい場合は以下で再生成し、`public/images/industries/<業種>.jpg` に上書きしてください（16:9）。

| 上書き先 | プロンプト |
| --- | --- |
| `restaurant.jpg` | Japanese izakaya facade at dusk: a black fascia sign with white calligraphy "居酒屋 まる八", a red paper lantern, a fabric storefront banner reading "炭火焼鳥", and an LED stand sign with "生ビール 390円". |
| `beauty-salon.jpg` | Minimal Japanese hair salon facade: white wall with gold dimensional letters "MIO SALON", frosted window film with a small white logo and "HAIR & SPA", a white A-frame sign reading "カット 4,400円". Morning light. |
| `osteopathic-clinic.jpg` | Friendly Japanese osteopathic clinic (整骨院) facade: green and white plate sign reading "みなと整骨院", window film listing "肩こり・腰痛・交通事故", an LED stand sign reading "受付 9:00-20:00". Daytime. |
| `medical-clinic.jpg` | Modern Japanese internal medicine clinic entrance: clear acrylic sign with "あおば内科クリニック" in navy letters on a stone wall, stainless cut letters "AOBA CLINIC" above the automatic door, frosted glass film with "診療時間". |
| `real-estate.jpg` | Japanese real estate shop with yellow window film band reading "賃貸・売買" across the glass, property sheets displayed inside, a plate sign above reading "ひかり不動産", a nobori flag reading "賃貸". Daylight. |
| `cram-school.jpg` | Ground-floor cram school in Japan: blue fascia plate sign reading "ミナミアカデミー 個別指導", window film reading "無料体験 受付中", a white A-frame sign with "小・中・高". Afternoon, students' bicycles. |
| `office.jpg` | Office building entrance in Japan: brushed stainless cut letters "HOKUTO CONSULTING" on a dark stone wall, a slim acrylic floor-guide sign listing "3F 受付", glass doors, soft daylight. |
| `factory-warehouse.jpg` | Large Japanese factory gate with a big aluminum composite plate sign on the wall reading "株式会社 東海テクノ 第二工場" in bold navy letters, a freestanding sign at the entrance reading "来客用駐車場", clear sky, trucks. |

### B-3. 「写真の撮り方」3枚（現在800px・差し替え任意）

| 上書き先 | 比率 | プロンプト |
| --- | --- | --- |
| `public/images/photo-guide/storefront-wide.jpg` | 4:3 | Straight-on daytime photo of an entire small Japanese shop facade taken from across the street, showing the whole building front from sidewalk to roofline, with an existing faded plate sign reading "喫茶 あおぞら". Nothing cropped. |
| `public/images/photo-guide/install-surface-close.jpg` | 4:3 | Close-up of the wall above a Japanese shop entrance where a sign will be mounted: painted concrete surface with an electrical conduit and an old bracket, a tape measure held against the wall by a hand. |
| `public/images/photo-guide/pedestrian-view.jpg` | 4:3 | View along a Japanese sidewalk at pedestrian eye level toward a small shop 20 meters ahead, showing neighboring shop signs and a projecting sign reading "2F ネイル" on the next building. |

---

## 4. 優先度C：あれば差がつく画像（任意）

| 用途 | 保存先（新規） | 比率 | プロンプト |
| --- | --- | --- | --- |
| スタンド看板LPヒーロー差し替え | `public/images/sign-types/stand-sign.jpg`（上書き） | 16:9 | Japanese cafe entrance in the evening with a glowing LED A-frame stand sign on the sidewalk. The sign shows a photo-style menu: "本日のパスタ 1,100円", "ケーキセット 850円" with large readable text. Warm light, wet pavement reflection. |
| ウィンドウサインLPヒーロー差し替え | `public/images/sign-types/window-sign/hero.jpg`（上書き） | 3:2 | Glass facade of a Japanese English conversation school at dusk: frosted window film with white cut-out letters "ENGLISH SCHOOL" and "無料体験レッスン", interior lights glowing through, a small cafe logo on the next window. |
| OGP画像（SNS共有時） | `public/og/default.jpg`（上書き・1200×630） | 1200×630 | Bright daytime photo of a small Japanese shop facade with a navy fascia sign reading "OPEN" in white letters and a wooden A-frame sign at the door. Keep the left 40% of the frame as calm wall and sky with no text, so a title can be overlaid later. |

---

## 5. 画像が揃ったあとの手順

1. 上の表の「上書き先」に同じファイル名で保存（新規ファイルは指定フォルダへ）。
2. `git add public/images && git commit -m "feat: 画像差し替え" && git push origin main`（Vercel が自動デプロイ）。
3. 新規ファイル（のぼり旗の `shop-*.jpg` など）は、保存後にこのプロジェクトのセッションで「のぼりの画像を入れた」と伝えてもらえれば、キャプション付きでギャラリーに差し込みます。
   - 自分で入れる場合: `data/sign-types/lp/original-nobori.ts` の `gallery.items` に `{ src: \`${IMG}/shop-ramen.jpg\`, alt: "...", caption: "...", tag: "ラーメン店" }` の形で追加。

### 文字崩れが出たときのコツ

- 文言をさらに短くする（例: 「無料体験 受付中」→「無料体験」）。
- 「the sign text must read exactly "ラーメン"」のように **exactly** を付けて再生成。
- 英語表記にできるものは英語の方が崩れにくい（CAFE / OPEN / SALE / LUNCH）。
- どうしても崩れる場合は、看板面だけ単色＋大きな文字の構図にし、Canva で文字を載せ直す。

---

## 6. フェーズ2で追加したページ用の画像（任意・差し替え推奨）

現状は既存の施工写真を流用しています。生成できたら同名で上書きしてください（共通ルール・サフィックス・ネガティブプロンプトは冒頭と同じ）。

| 用途 | 保存先（新規・上書き） | 比率 | プロンプト |
| --- | --- | --- | --- |
| 看板点検ページ ヒーロー | `public/images/service/inspection-hero.jpg`（新規。保存後 `app/service/inspection/page.tsx` の `HERO_IMG` を差し替え） | 4:3 | Japanese sign technician in a navy work uniform and white helmet on an aerial work platform, checking the steel bracket of a round projecting sign reading "整骨院" with a flashlight and a tablet checklist. Daytime, shop street, safety harness visible. |
| 看板撤去ページ ヒーロー | `public/images/service/removal-hero.jpg`（新規。`app/service/removal/page.tsx` の `HERO_IMG`） | 4:3 | Two Japanese workers removing an old faded fascia sign reading "らーめん 大将" from above a shop entrance with an aerial work platform, one unscrewing the bracket, the other guiding the panel down. Protective sheets on the sidewalk, cones. Daytime. |
| 看板修理ページ ヒーロー | `public/images/service/repair-hero.jpg`（新規。`app/service/repair/page.tsx` の `HERO_IMG`） | 4:3 | Close-up of a Japanese technician's gloved hands replacing an LED module strip inside an opened illuminated sign box, the acrylic face panel leaning beside it reading "CAFE LUCO". Shallow depth of field, evening light. |
| 看板デザインページ ヒーロー | `public/images/service/design-hero.jpg`（新規。`app/service/design/page.tsx` の `HERO_IMG`） | 4:3 | Over-the-shoulder view of a Japanese designer at a desk comparing a printed photo of a small cafe facade with a tablet showing the same facade with a new navy sign reading "KANADE COFFEE" composited on it, color swatches and a font sample sheet on the desk. |
| 対応エリアページ ヒーロー | `public/images/service/area-hero.jpg`（新規。`app/area/[slug]/page.tsx` の `HERO_IMG`） | 4:3 | A white Japanese sign-company van with an aerial work platform parked in front of a small suburban shop, two workers installing a fascia sign reading "炭火焼鳥 とり勝". Clear sky, typical Japanese roadside street with a convenience store in the background. |
| 電飾看板LP ヒーロー | `public/images/sign-types/led-sign.jpg`（上書き） | 16:9 | Japanese izakaya facade at night with a glowing internally lit fascia sign reading "炉端 まる八" in white letters on a deep red backlit panel, plus a round LED projecting sign reading "生ビール". Wet street reflections, warm interior light through noren curtains. |
| 記事カテゴリ「費用・相場」 | `public/images/guide/cost.jpg`（新規・記事 hero の差し替え用） | 16:10 | Flat lay on a wooden desk: a printed Japanese sign estimate sheet titled "お見積書", a calculator, a tape measure, and a small sample of aluminum composite panel with a cutting-sheet logo "HANA". Soft daylight. |
| 記事カテゴリ「デザイン」 | `public/images/guide/design.jpg`（新規） | 16:10 | Three design variations of the same Japanese cafe sign pinned on a corkboard: navy with white "KANADE", cream with brown "KANADE", black with gold "KANADE", with color chips and a marker beside them. |
| 記事カテゴリ「ルール・法律」 | `public/images/guide/rules.jpg`（新規） | 16:10 | A Japanese shop owner and a sign company staff member reviewing a printed sign-permit application form on a counter, with a smartphone photo of the shop facade and a city map. No readable body text on the form, only the heading "屋外広告物 許可申請". |
| 記事カテゴリ「自作・資材」 | `public/images/guide/diy.jpg`（新規） | 16:10 | A person applying a white cut-vinyl letter sheet "OPEN" to a white aluminum composite panel on a workbench using a felt squeegee, transfer tape half peeled, a spray bottle and craft knife nearby. Bright workshop. |
| 記事カテゴリ「開業」 | `public/images/guide/opening.jpg`（新規） | 16:10 | A young Japanese couple standing proudly in front of their newly opened small bakery with a fresh wooden fascia sign reading "パン工房 こむぎ", a banner flag reading "OPEN" and an A-frame sign at the door. Morning light. |
| 記事カテゴリ「点検・修理・撤去」 | `public/images/guide/maintenance.jpg`（新規） | 16:10 | Close-up of a rusted steel bracket and loose anchor bolt holding an old projecting sign on a concrete wall, with a technician's hand pointing at the rust. Daytime, slightly overcast. |
| 新業種：カフェ | `public/images/industries/cafe.jpg`（新規。`data/industries.ts` と `industries-lp.ts` の img を差し替え） | 4:3 | Small Japanese specialty coffee shop facade with a black fascia and white dimensional letters "KANADE COFFEE", a chalkboard A-frame reading "本日のコーヒー 500円", plants, daytime. |
| 新業種：居酒屋 | `public/images/industries/izakaya.jpg`（新規） | 4:3 | Japanese izakaya entrance at dusk: red lantern, noren curtain, a glowing projecting sign reading "炉端 まる八", a chalkboard reading "本日のおすすめ". |
| 新業種：ラーメン店 | `public/images/industries/ramen.jpg`（新規） | 4:3 | Ramen shop facade at night with a bold red backlit fascia sign reading "らーめん 一心", a vertical fabric banner reading "濃厚豚骨", steam from the door. |
| 新業種：パン屋・ケーキ店 | `public/images/industries/bakery.jpg`（新規） | 4:3 | Cream-colored bakery facade with a warm wooden fascia sign reading "パン工房 こむぎ", display window with breads, a small flag reading "焼きたて". Morning light. |
| 新業種：バー・スナック | `public/images/industries/bar-snack.jpg`（新規） | 4:3 | Narrow Japanese bar building at night with stacked floor signs: "2F BAR LUNA", "3F スナック さくら", soft warm illumination, a tiny glowing projecting sign at street level. |
| 新業種：歯科医院 | `public/images/industries/dental.jpg`（新規） | 4:3 | Clean modern Japanese dental clinic entrance with white walls, blue stainless letters "さくら歯科クリニック", frosted glass with "診療時間 9:00-18:00", a small parking sign "P". Daytime. |
| 新業種：ピアノ・音楽教室 | `public/images/industries/music-school.jpg`（新規） | 4:3 | Quiet residential-street house entrance in Japan with an elegant small wooden plate sign reading "ひまわり ピアノ教室" and a gentle green flag reading "生徒募集中", flowers by the gate. Daytime. |
