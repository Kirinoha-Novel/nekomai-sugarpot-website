# TODO

仮のまま残っているもの、公開までにやること。

## 中身の差し替え

- [ ] **NEWS の項目**: `frontend/src/lib/news.ts` の 6 件は Figma からの仮（日付 `202X.MM.DD`、リンク先 `example.com`）。本物のお知らせに差し替える（新しいものを上に足す）。
- [ ] **MOVIE の動画**: `frontend/src/components/Movie.astro` はスクリーンの絵だけ。告知ムービーができたら、暗いスクリーンの上に動画を載せる。
- [ ] **ファーストビューの背景**: キャラクターの後ろは仮の単色（`frontend/src/components/FirstView.astro` の `--window: #f5ebdd`）。喫茶店の絵ができたら差し替える。

## `<head>` まわり

- [ ] **OGP 画像**: トップページのデザインが固まったら、スクリーンショット（1200×630 の PNG、5MB 未満）を `frontend/public/ogp.png` として撮る。アニメーションの途中やローディング画面が写らないよう注意。

  ```sh
  google-chrome --headless --hide-scrollbars --window-size=1200,630 \
    --screenshot=frontend/public/ogp.png http://localhost:8787/
  ```

  撮ったら `frontend/src/layouts/Layout.astro` の `image` のデフォルトを `"/ogp.png"` にし、`og:image:width` / `og:image:height` も足す。

## 公開時

- [ ] **検索よけ（noindex）を外す**: `frontend/src/layouts/Layout.astro` の `NOINDEX_ALL` を `false` にし、`frontend/public/_headers` の `X-Robots-Tag` を消す。

## 検討中

- [ ] **ティーポットのクレジット表記**: フッターのアイコンは CC BY 3.0（"Teapot" by Lorc, game-icons.net）。今はファイル内のコメントと `frontend/README.md` にだけ書いてある。サイトを見る人にも見える場所（アイコンの `title` など）にも書くか決める。
