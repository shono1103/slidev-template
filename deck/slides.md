---
# ===== ここから headmatter（デッキ全体の設定）=====
# テーマ: default / seriph / apple-basic など（package.json に追加すれば任意のテーマを利用可）
theme: default
# 共通のレイアウト / コンポーネント / スタイル（shared/）を読み込む
addons:
  - shared

# ブラウザのタブや PDF のタイトルになる
title: プレゼンテーションのタイトル
titleTemplate: '%s'

# 発表者ツールや共有時に表示される概要
info: |
  ## プレゼンテーションのタイトル

  ここに発表の概要を書きます。

  作成: [Slidev](https://sli.dev)
author: Your Name
keywords: slidev,presentation

# 1 枚目のスライドの設定も headmatter に書く
layout: cover
class: text-center

# スライド切り替えアニメーション
transition: slide-left

# Markdown 内で Vue コンポーネントの props を書ける MDC 構文を有効化
mdc: true

# light / dark / auto
colorSchema: light

# 画面比率とレンダリング幅（数値を上げると相対的に文字が小さくなる）
aspectRatio: 16/9
canvasWidth: 980

# コードブロックの行番号
lineNumbers: false

# 手書き注釈をファイルに保存するか（true にすると .slidev/drawings に保存される）
drawings:
  persist: false

# Google Fonts から自動ロードされる。日本語は Noto 系が無難
fonts:
  sans: Noto Sans JP
  serif: Noto Serif JP
  mono: Fira Code
  weights: '300,400,600,700'
  italic: false

# エクスポート既定値（CLI の引数が優先される）
exportFilename: slides
export:
  format: pdf
  dark: false
  withClicks: false
  withToc: false

seoMeta:
  ogTitle: プレゼンテーションのタイトル
  ogDescription: ここに発表の概要を書きます。
# ===== headmatter ここまで =====
---

# プレゼンテーションのタイトル

サブタイトルや一言説明をここに

<p class="abs-br m-6 text-sm opacity-60">
  2026-01-01 / Your Name
</p>

<!--
これはスピーカーノートです。発表者ツール（Presenter Mode）にだけ表示されます。
`pnpm dev` 実行後、右下のツールバーまたは http://localhost:3030/presenter から開けます。
-->

---
layout: default
---

# 目次

<Toc minDepth="1" maxDepth="1" columns="2" />

---
layout: section-divider
number: "01"
---

# 基本の書き方

Markdown でスライドを書く

---

# Markdown がそのままスライドになる

`---` で区切った 1 ブロックが 1 枚のスライドです。

- **太字**、*斜体*、~~打ち消し~~、`インラインコード`
- [リンク](https://sli.dev) と画像の埋め込み
- 表やリストなど、通常の Markdown 記法はすべて使えます

| 記法 | 用途 | 備考 |
| --- | --- | --- |
| `---` | スライド区切り | 前後に空行が必要 |
| `<!-- -->` | スピーカーノート | スライドの最後に置く |
| `<v-click>` | クリックで表示 | 後述 |

<style>
/* このブロックのスタイルは、このスライドにのみ適用されます */
table { font-size: 0.9em; }
</style>

---

# スライドごとの設定

各スライドの `---` 直後に YAML を書くと、そのスライドだけに設定が効きます。

```md
一つ前のスライド

（区切り線とYAMLをここに記述）
layout: two-cols
class: text-sm
transition: fade
（区切り線）

# このスライドは 2 カラムになる
```

よく使うキー:

- `layout` — レイアウトの指定
- `class` — UnoCSS のユーティリティクラスを付与
- `transition` — このスライドへの切り替えアニメーション
- `clicks` — クリック数の明示指定
- `hide: true` — このスライドをスキップ

---
layout: section-divider
number: "02"
---

# レイアウトとアニメーション

---
layout: two-cols
layoutClass: gap-8
---

# 2 カラムレイアウト

`layout: two-cols` を指定し、`::right::` で右カラムに切り替えます。

- 左カラムの内容
- 図と説明を並べたいときに便利

::right::

## 右カラム

```ts
const slides = defineSlides({
  theme: 'default',
})
```

<p class="mt-4 p-3 rounded bg-blue-50 text-sm dark:bg-blue-900/30">
  補足やハイライトはこのようなボックスで。
</p>

---
layout: center
class: text-center
---

# 中央寄せレイアウト

`layout: center` は、章の切り替えや一言メッセージに向いています

---

# クリックアニメーション

<v-clicks>

- クリックすると 1 つずつ表示されます
- `<v-clicks>` で囲むと子要素が順番に出ます
- 単体で出したいときは `<v-click>` を使います

</v-clicks>

<v-click>

```ts {1|2-3|all}
// コードブロックも行単位でハイライトを進められる
const total = items.length
const done = items.filter(i => i.done).length
```

</v-click>

<p v-click class="mt-4 text-teal-600 font-bold">
  v-click は任意の HTML 要素に属性として付けられます
</p>

<!--
クリックの順序は `v-click="3"` のように数値で明示指定もできます。
`v-after` を使うと、直前の要素と同じタイミングで表示されます。
-->

---
transition: fade
---

# コードブロック

行のハイライトを `{}` で指定します。`|` 区切りでクリックごとに切り替わります。

```ts {2-3|5-7|all}{lines:true}
export function calculateTotal(items: Item[]): number {
  const subtotal = items.reduce((sum, item) => sum + item.price, 0)
  const tax = Math.floor(subtotal * TAX_RATE)

  if (subtotal >= FREE_SHIPPING_THRESHOLD)
    return subtotal + tax

  return subtotal + tax + SHIPPING_FEE
}
```

外部ファイルの取り込みも可能です（`deck/snippets/external.ts` の region を参照）:

<<< @/snippets/external.ts#greet ts {1-3}

---

# 図とダイアグラム

<div class="grid grid-cols-2 gap-8">

<div>

## Mermaid

```mermaid {scale: 0.62}
graph LR
  A[原稿を書く] --> B[slides.md]
  B --> C{確認}
  C -->|OK| D[export PDF]
  C -->|修正| B
```

</div>

<div>

## 数式（KaTeX）

インライン: $E = mc^2$

$$
\begin{aligned}
\text{score} &= \sum_{i=1}^{n} w_i x_i \\
             &= w^\top x
\end{aligned}
$$

</div>

</div>

---

# Vue コンポーネント

`components/` に置いた `.vue` ファイルは import 不要でそのまま使えます。

<p class="flex justify-center my-8">
  <Counter :count="3" />
</p>

Slidev 組み込みのコンポーネントも利用できます:

- `<Toc />` — 目次
- `<Link to="5">5 枚目へ</Link>` — スライド間リンク
- `<Tweet id="..." />` / `<Youtube id="..." />` — 埋め込み
- `<SlidevVideo>` — 動画の再生制御

---
layout: image-right
image: /images/placeholder.svg
---

# 画像レイアウト

`layout: image-right`（または `image-left`）で、片側に画像を置けます。

画像は `deck/public/` に配置し、`/images/xxx.png` のように絶対パスで参照します。

```md
（区切り線）
layout: image-right
image: /images/screenshot.png
（区切り線）
```

背景画像にしたい場合は `background: /images/bg.jpg` を指定します。

---
src: ./pages/appendix.md
---

---
layout: section-divider
number: "03"
---

# 発表とエクスポート

---

# 使えるコマンド

| コマンド | 内容 |
| --- | --- |
| `pnpm dev` | 開発サーバー起動（ブラウザが自動で開く） |
| `pnpm build` | 静的サイトとして `dist/` に出力 |
| `pnpm pdf` | PDF を `export/slides.pdf` に出力 |
| `pnpm png` | 各スライドを PNG で出力 |
| `pnpm notes` | スピーカーノートを PDF で出力 |

発表時のショートカット:

<ul class="!list-none grid grid-cols-2 gap-x-8 text-sm">
  <li><kbd>→</kbd> / <kbd>←</kbd> … 次へ / 前へ</li>
  <li><kbd>o</kbd> … スライド一覧</li>
  <li><kbd>f</kbd> … フルスクリーン</li>
  <li><kbd>d</kbd> … ダークモード切り替え</li>
  <li><kbd>g</kbd> … 番号を入力してジャンプ</li>
</ul>

---
layout: center
class: text-center
---

# ありがとうございました

[ドキュメント](https://sli.dev) · [テーマ一覧](https://sli.dev/resources/theme-gallery) · [構文リファレンス](https://sli.dev/guide/syntax)

<p class="mt-8 text-sm opacity-60">
  ご質問はお気軽にどうぞ
</p>
