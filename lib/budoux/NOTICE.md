# BudouX について

このフォルダは、Google の [BudouX](https://github.com/google/budoux)（Apache License 2.0）の
日本語モデルと判定ロジックを、このサイト向けに最小限だけ移植したものです。

- `ja-model.ts` … BudouX 0.11.0 の日本語モデル（`src/data/models/ja.ts`）をそのまま収録。
- `index.ts` … BudouX の `Parser.parseBoundaries` を TypeScript で書き直したもの。
  このサイトでは日本語の見出し・短い文だけを扱うため、結合文字や絵文字の特殊処理は省き、
  代わりに「分割したくない用語」の指定と行分けの機能を追加しています。

Copyright 2021 Google LLC

Licensed under the Apache License, Version 2.0 (the "License");
you may not use this file except in compliance with the License.
You may obtain a copy of the License at

    https://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software
distributed under the License is distributed on an "AS IS" BASIS,
WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
See the License for the specific language governing permissions and
limitations under the License.
