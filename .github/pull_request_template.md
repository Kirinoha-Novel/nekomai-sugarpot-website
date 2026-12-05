## 概要

<!-- 何を・なぜ変更したか -->

## プレビュー

Workers Builds が push ごとにプレビューを作成・更新します（結果は Checks の「Workers Builds」）。

```
https://<ブランチ名の "/" を "-" にしたもの>-nekomai-sugarpot-website.raspy-wildflower-f6ca.workers.dev
```

例: `feat/top-page` → https://feat-top-page-nekomai-sugarpot-website.raspy-wildflower-f6ca.workers.dev

<!-- 必要ならここに実際の URL を貼る -->

## 確認

- [ ] `/` が表示される（200）
- [ ] `/teapot` が 418 を返す
- [ ] 存在しないパスが 404 ページになる
- [ ] 見た目の確認（PC / スマホ）

## メモ

- マージするとブランチが自動削除され、プレビューも消えます
- マージせずに閉じる場合は、ブランチを手動で削除してください（プレビューが残るため）
