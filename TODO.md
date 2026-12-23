# TODO

仮のまま残っているもの、公開までにやること。

## 中身の差し替え

- [x] **NEWS の項目**: `frontend/src/lib/news.ts` の 6 件は Figma からの仮（日付 `202X.MM.DD`、リンク先 `example.com`）。本物のお知らせに差し替える（新しいものを上に足す）。
- [ ] **MOVIE の動画**: `frontend/src/lib/site.ts` の `MOVIE.youtubeId` は仮（z08k__1jYL4）。告知ムービーができたら差し替える。

- [ ] **キービジュアル**: `frontend/src/assets/key-visual/poster.webp` はサイトの素材から作ったモック（B2 比 515:728, 2400×3392）。完成版ができたら同じ縦横比で差し替える（横 2400px 程度。画面幅いっぱいに出すため）。

## 公開時

- [ ] **検索よけ（noindex）を外す**: `frontend/src/layouts/Layout.astro` の `NOINDEX_ALL` を `false` にし、`frontend/public/_headers` の `X-Robots-Tag` を消す。
