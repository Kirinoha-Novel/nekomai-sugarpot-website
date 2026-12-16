# frontend

『猫妹＊しゅが〜ぽっと』ティザーサイトの Astro プロジェクト。ビルド結果（`dist/`）は `../backend` の Worker が静的アセットとして配信します。

## コマンド

| コマンド                       | 内容                                                                             |
| :----------------------------- | :------------------------------------------------------------------------------- |
| `bun install`                  | 依存のインストール                                                               |
| `astro dev --background`       | dev サーバーを裏で起動（`localhost:4321`、`astro dev stop` / `status` / `logs`） |
| `bun run build`                | `dist/` にビルド                                                                 |
| `bun run test`                 | 型チェック（`astro check`）                                                      |
| `bun run lint` / `bun run fmt` | oxlint / oxfmt（リポジトリのルートで実行、backend も対象）                       |

## 構成

```text
src/
├── pages/          index（トップ）、404 / 500 / teapot（エラーページ）、robots.txt と manifest.json の生成
├── layouts/        Layout（<head> 一式）、ErrorLayout（エラーページ共通）
├── components/     ページの各部分（Header / FirstView / News / Movie / Footer / Cursor / Loader / TeaCup）
│   └── utils/      それらの部品（額縁、レース、セクションの絵、メイドの画像、カップ）
├── lib/
│   ├── site.ts     サイト名（と別名）・説明・キャッチコピー・テーマ色・著作権表示の年・サークルと X のリンク・セクションの id
│   ├── news.ts     NEWS の項目
│   ├── character.ts  catchlight のキャラクター（モデルの読み込みと画角）
│   ├── petting.ts  キャラクターの待機モーションとなでる動き
│   ├── loading.ts  キャラクターの描画完了をローディング画面に知らせる
│   ├── scroll.ts   時間を指定したスクロール（メニュー用）
│   ├── spring.ts   減衰ばね（カーソルのメイド、なでる動き）
│   ├── cup.ts      上から見たカップとソーサーの寸法（MOVIE の再生マーク、418 の紅茶）
│   ├── math.ts / time.ts  clamp / sleep
│   └── motion.ts   「視差効果を減らす」設定の判定
├── styles/global.css  色・文字サイズ・行の高さ・余白のスケール、重なり順、壁紙
└── assets/         画像とモデル（素材の出どころは ../figma/README.md）
```

- サイト名・URL・テーマ色などは `src/lib/site.ts` だけを書き換えます。`manifest.json`、`<head>`、CSS の `--orange` もここから作られます。
- 文字サイズ・行の高さ・余白は `global.css` のスケール（rem）から選びます。

## キャラクターの頭の範囲

ファーストビューでは、キャラクターの頭だけが額縁の手前に出ます。その範囲は `src/assets/models/nekomai.head.png`（頭のところだけ透明なマスク画像）に前もって保存してあります。モデル（`nekomai.clm`）を差し替えたら、dev サーバーを起動した状態で `nix develop` の中から作り直してください（数分かかります）。

```sh
astro dev --background
./scripts/head-mask.sh
```

## キャラクターの静止画

ライブのキャラクターは描けるまでに数秒かかることがあるので、それまでは最初のフレームと同じ静止画（`src/assets/models/nekomai.still.webp`）を表示し、描けたら入れ替えます。ローディング画面はキャラクターではなく、この静止画を含むページの読み込みを待ちます。モデルを差し替えたら、頭の範囲と同じ手順で作り直してください。

```sh
astro dev --background
./scripts/still.sh
```

## アイコン

`public/` のアイコンは `src/assets/icon-source.png`（1410×1410）から作ります。

```sh
# apple-touch-icon.png 180 / icon-192.png 192 / icon-512.png 512 / icon-mask.png 512
ffmpeg -i src/assets/icon-source.png -vf "scale=<N>:<N>:flags=lanczos" public/<file>.png
# favicon.ico は 32×32 の PNG を ICO に包んだもの
# 最後に PNG を圧縮する
nix shell nixpkgs#pngquant nixpkgs#oxipng -c sh -c \
  'pngquant --quality=80-95 --strip --force --ext .png public/*.png && oxipng -o max --strip safe public/*.png'
```

## OGP 画像

`public/ogp.png`（1200×630）はトップページのファーストビューのスクリーンショットです。デザインが変わったら、dev サーバーを起動した状態で、リポジトリのルートから撮り直します。ローディング画面が消えるのを待ち、右上のメニューボタンは隠して撮ります。キャラクターは瞬きするので、数枚撮って目が開いているものを選んでください。

```sh
nix develop -c sh -c '
export AGENT_BROWSER_SESSION=ogp AGENT_BROWSER_EXECUTABLE_PATH=/run/current-system/sw/bin/google-chrome
agent-browser set viewport 1200 630
agent-browser open http://localhost:4321/
agent-browser wait 8000
agent-browser eval "document.querySelector(\"astro-dev-toolbar\")?.remove(); document.querySelector(\"[class*=header]\")?.style.setProperty(\"display\", \"none\")"
for i in 1 2 3 4; do agent-browser screenshot /tmp/ogp-$i.png; agent-browser wait 1300; done
agent-browser close'
# 選んだものを public/ogp.png に置き、アイコンと同じく圧縮する
nix shell nixpkgs#pngquant nixpkgs#oxipng -c sh -c \
  'pngquant --quality=80-95 --strip --force --ext .png frontend/public/ogp.png && oxipng -o max --strip safe frontend/public/ogp.png'
```

## 外部素材のクレジット

- フッターのティーポット（`src/assets/footer/teapot.svg`、`/teapot` へのリンク）: [Pinhead Map Icons](https://github.com/waysidemapping/pinhead) の "teapot"、[CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)（パブリックドメイン。表記の義務はありませんが出典として記します）。`viewBox` を絵の範囲に切り詰めた以外は手を加えていません。
