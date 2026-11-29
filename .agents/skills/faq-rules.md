# 記事の FAQ（よくある質問）の決まり

2026-11-29 ユーザー承認。`src/content/config.ts` の tactics・column・fishing-facility に `faq` を足した。FAQ は各記事の末尾か、読者に注意してほしい箇所に置く。

## 書き方

質問と答えは frontmatter の `faq` に書き、本文（`.mdx`）では `<Faq>` で表示する。記事ページ（`src/pages/{tactics,column,fishing-facility}/[...slug].astro`）は `faq` 全体から FAQPage の構造化データを出す（`src/components/common/FaqJsonLd.astro`）。

```yaml
faq:
  - q: 虫のエサが苦手でも楽しめる？
    a: 海上釣り堀では、ダンゴやササミなどもエサに使います。
    link: { text: エサ選びと付け方の基本, href: /tactics/beginner/bait-guide/ }
  - q: 青物が掛かったら周りに声をかける？
    a: …
    group: bluefish   # 本文の途中に置く質問
```

```mdx
import Faq from "~/components/common/Faq.astro";

（注意してほしい節の終わり）
<Faq items={frontmatter.faq} group="bluefish" title="この節でよくある質問" level={3} />

（記事の末尾。締めの段落の前）
<Faq items={frontmatter.faq} />
```

- `<Faq>` は `.mdx` でしか使えない。`.md` の記事に置くときは `.mdx` に改名する（中身に `{` `}` や閉じていない `<` がないか確かめる）
- `group` のない質問は末尾の `<Faq items={frontmatter.faq} />` に出る。`group` を付けた質問は、同じ `group` を指定した `<Faq>` の場所に出る
- 末尾は見出し h2「よくある質問」、途中に置くときは `level={3}`
- `link` の href は実在するページ（末尾に `/`）

## 中身の決まり

- 1記事 3〜6問。本文の言い直しではなく、読者が検索で打ちそうな問いにする
- 答えは2文まで。最初の1文で結論。続きは `link` か本文の節へ
- 料金・営業時間・休みなどの数値は答えに書かず、施設記事（数値の正本）へ `link` で送る（CLAUDE.md「数値の正本」）
- 筆者の体験を答えにしない。強調は使わない（frontmatter はプレーンテキスト）
- Google は 2023 年から FAQ のリッチリザルトを公的機関・医療サイトなどに限っている。この FAQ は読者と AI 検索の回答（AEO）に向けたもので、検索結果の見た目は変わらない前提で書く

## 置いた記事

- `tactics/beginner/index.mdx`（初心者ガイドの入口、3問。2026-11-29）
