# 看板の「そもそも・仕様」がわかる画像の作り方

看板のことを知らない人に、ひと目でわかってもらうための画像を、3Dで自作している（写真の素材が少ないため）。
同じやり方で、業種やシーンを足していける。

## どんな画像があるか

| 置き場所（`public/images/` の下） | 中身 | 使っているところ |
| --- | --- | --- |
| `explain/dress/<看板>-day.webp`・`-night.webp` | 同じパン屋に、看板だけ付け替えた昼と夜。`none`＝看板なし、`set`＝組み合わせ | トップと記事の「着せ替え」、昼夜の見くらべ、種類一覧 |
| `explain/anatomy/<看板>.webp` | つくりがわかる近い写真（どこが何でできているか） | 看板ページと記事の「つくり」の図。印の位置は `data/sign-explain.ts` の `ANATOMY` |
| `explain/ec/*.webp` | 通販の商品（アルミ複合板、カッティングシート、マグネット、のぼりのポール、既製の案内板、照明、メニュースタンド、ポスターフレーム） | サインシティへの案内 |
| `explain/font/*.webp` | 書体のちがう立体文字6種類 | 記事の書体の見本 |
| `explain/hint/*.webp` | 見積もり計算の選択肢の説明（穴あけ、角丸、取り付け方など） | 料金計算 |
| `explain/scene/*.jpg` | のぼり11種類、駐車場の看板、スタンドプレート、縦の幕、野立て看板、車のマグネット、駐車場の見取り図（`parking-map`）とフェンスの6枚（`parking-fence`）、居抜きの看板（`inuki-old`・`inuki-swap`・`inuki-fit`）、開店の日（`open-day`）、木の看板（`wood-*` 6枚。`scenes/w_wood.py`）、吊り下げ看板（`hang-*` 7枚。`scenes/w_hang.py`）、メニュー看板（`menu-*` 5枚）と値段の書きかえ（`price-*` 3枚。どちらも `scenes/m_menu.py`） | 業種ページ、看板ページ、記事 |
| `sign-types/stand-sign/scene-*.jpg` | スタンド看板を店先に置いた場面。`sizes`（大きさ比べ）`sides`（表と裏）`swap`（板の入れ替え）`weight`（水の重り） | スタンド看板ページ、業種ページ、記事 |
| `sign-types/projecting-sign/scene-*.jpg`・`plate-sign/scene-juku.jpg` | 手元の写真の看板面だけを作り替えたもの（不動産店・学習塾） | 業種ページ |
| `sign-types/stainless-letter/scene-clinic.jpg` | クリニックのステンレス文字 | 業種ページ、診断 |

記事の代表画像（共有したときに出る画像）には `.jpg` を使う。webp は出ない環境がある。

## 作り方（`scripts/explain-3d/`）

1. 道具を入れる（サイト本体の依存には入れない）

   ```bash
   cd scripts/explain-3d && python3 -m venv venv && ./venv/bin/pip install bpy pillow numpy fonttools
   mkdir -p art fonts hdri out log
   ```

2. 書体（Google Fonts、OFL）を `fonts/` に、空の明かり（Poly Haven、CC0。three.js の `examples/textures/equirectangular` にもある）を `hdri/` に置く。必要なファイル名は `mkfonts.py` と各 `scenes/*.py` に書いてある。太さ別のフォントは `mkfonts.py` で作る。

3. 看板の印刷面を作る（HTMLで文字と絵を組んで画像にする。`art/` に出る）

   ```bash
   node art.cjs && node art3.cjs && node art4.cjs && node art5.cjs && node art6.cjs && node art7.cjs && node art8.cjs && node art9.cjs && node art10.cjs && node art11.cjs && ./venv/bin/python art_stand.py
   ```

4. 場面を描く。まず `d` を付けた下描き（20〜30秒）で確かめ、よければ本番（1枚3〜7分）

   ```bash
   ./venv/bin/python scenes/n_nobori.py lunch d
   ./venv/bin/python scenes/n_nobori.py lunch
   ```

   たくさん描くときは、1行に1つずつ書いたファイルを `./queue.sh 名前 ファイル` に渡す。描いている途中で下描きだけ先に見たいときは `./drafts.sh "scenes/… d"`、別の本番を割り込ませるときは `./first.sh 名前 "scenes/…"`（描いている途中のものを止めて、終わったら自動で再開する）。

5. サイト用に書き出す：`./venv/bin/python to_webp.py`（本番が無いものは下描きを使い、`missing` に出す。3Dは灰色がかるので、ここで明るさと色を整える）

着せ替え（`explain/dress/`）と並べて見せる画像は、同じ店・同じ明るさにする（`to_webp.py` で明るさを変えずに書き出す）。1枚の絵に番号を置く図（駐車場・吊り下げ看板・木の文字・メニュー看板）は `data/article-figures.ts` に番号の位置を％で書く。

木目・彫り文字・のれん・鎖などの部品は `woodkit.py`、店や棚などの部品は `shop.py`・`lib.py` にある。記事の中の画像は 16:10 に切り抜かれるので、端まで見せたい図は 1600×1000 で描く。

写真の看板面だけを作り替えるときは `compose_photo.py`（四隅の座標を測って、印刷面を貼る。元の写真の明るさのむらを掛けるので浮かない）。

## 決まり

- **説明文は、画像を開いて見てから書く。** 写っていないものを書かない。逆に、業種と合わない写真を使わない。
- 店名・電話番号は架空のもの（「あおば○○」「BAKERY」など）か、当社の番号を使う。
- 「施工事例」とは書かない。「こんな看板が作れます」「デザイン例」とする（断り書きは要らない）。
- 金額や大きさを画像に入れるときは、`docs/guide-writing-brief.md` の事実シートと合わせる。
- 白地・無地の看板にしない。文字は遠くからも読める大きさに。
