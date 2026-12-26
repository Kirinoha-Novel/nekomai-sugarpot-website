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
├── components/     ページの各部分（Header / FirstView / Character / KeyVisual / News / Movie / Footer / Cursor / Loader / TeaCup）
│   ├── first-view/ ファーストビューの部品（なでる案内）
│   ├── key-visual/ キービジュアルの部品（Key Visual の印字、SCROLL DOWN）
│   ├── movie/      MOVIE の部品（再生マーク、動画のポップアップ）
│   └── utils/      ページをまたぐ部品（額縁、レース、セクションと見出し、セクションの絵、メイドの画像、カップ、白縁の線、猫ボタン）
├── lib/
│   ├── site.ts     サイト名（と別名）・説明・キャッチコピー・テーマ色・著作権表示の年・サークルと X のリンク・セクションの id・動画
│   ├── news.ts     NEWS の項目
│   ├── character.ts  catchlight のキャラクター（モデルの読み込みと画角）
│   ├── petting.ts  キャラクターの待機モーションとなでる動き
│   ├── scroll.ts   時間を指定したスクロール（メニュー用）
│   ├── spring.ts   減衰ばね（カーソルのメイド、なでる動き）
│   ├── cup.ts      上から見たカップとソーサーの寸法（MOVIE の再生マーク、418 の紅茶）
│   ├── math.ts / time.ts  clamp / sleep・nextFrame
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

`public/ogp.png`（1200×630）はトップページのファーストビューのスクリーンショットです。デザインが変わったら、dev サーバーを起動した状態で、リポジトリのルートから撮り直します。ローディング画面が消えるのを待ち、右上のメニューボタンとなでる案内（手と吹き出し）は隠して撮ります。キャラクターは瞬きするので、数枚撮って目が開いているものを選んでください。

```sh
nix develop -c sh -c '
export AGENT_BROWSER_SESSION=ogp AGENT_BROWSER_EXECUTABLE_PATH=/run/current-system/sw/bin/google-chrome
agent-browser set viewport 1200 630
agent-browser open http://localhost:4321/
agent-browser wait 8000
agent-browser eval "document.querySelector(\"astro-dev-toolbar\")?.remove(); document.querySelector(\"[class*=header]\")?.style.setProperty(\"display\", \"none\"); document.querySelector(\"[data-petting-hint]\")?.style.setProperty(\"display\", \"none\")"
for i in 1 2 3 4; do agent-browser screenshot /tmp/ogp-$i.png; agent-browser wait 1300; done
agent-browser close'
# 選んだものを public/ogp.png に置き、アイコンと同じく圧縮する
nix shell nixpkgs#pngquant nixpkgs#oxipng -c sh -c \
  'pngquant --quality=80-95 --strip --force --ext .png frontend/public/ogp.png && oxipng -o max --strip safe frontend/public/ogp.png'
```

## 他社ロゴの使用ルール（フッターの X / GitHub）

フッターのリンク用ロゴ（`src/components/Footer.astro`）は、各社の規約に従って表示している。変更するときはここを確認すること。どちらも `simple-icons` は使わない（GitHub は廃止された旧 Invertocat、X は公式より横幅が約 3% 狭い）。

- **X**: [Brand Quick Guide for External Partners（2023年8月 v1.0）](https://about.x.com/content/dam/about-twitter/x/brand-toolkit/x-brand-guidelines.pdf)
  - 素材: PDF 9 ページから配布されている `x-logo.zip` の `logo.svg`。パスは無加工のまま、黒地を足して `src/assets/footer/x-logo.svg` にしている。
  - 色（p.3）: ロゴは黒か白だけ。「黒地に白」か「白地に黒」で置く。オレンジの地に直接は置かない。
  - 余白（p.3）: ロゴの周りの空きは上下左右とも同じ幅以上。ロゴ 1200×1227 の四方に 200（幅の 1/6、GitHub と同じ）ずつ空けている。
  - 形（p.3）: 読みやすく、形の一貫性を保つ。外部向けには大きく、はっきり見せる。
  - 用語（p.7）: Twitter → X、Tweet → post など。
  - 規約への同意（p.9）: X のブランドを使うと、このガイドラインと X の利用規約に同意したことになる。違反すると使用許可は自動的に失効する。
- **GitHub**: [Logo ガイドライン](https://brand.github.com/foundations/logo)
  - 素材: 公式ロゴパッケージ `GitHub_Logos.zip` の `SVG/GitHub_Invertocat_White.svg`。パスは無加工のまま、黒地を足して `src/assets/footer/github-invertocat.svg` にしている。2015〜2025 年版の Invertocat は廃止された。
  - 色: 白か黒（まれにグレー・緑）だけ。コントラストが足りない地には置かない。白をオレンジ（#ff7f56）に直接置くと対比が 2.49:1 しかないため、X と同じく黒地に白にしている。
  - 余白: 公式の Clearspace 版（ロゴ幅の約 1/6）以上を取る。それと同じロゴ幅の 1/6（98×96 の四方に 16.33）を空け、X もこれに揃えている。
  - 禁止: 変形・圧縮・傾け・伸縮、影・グラデーションなどの効果、配色の混在、要素の組み替え、ごちゃついた背景に置くこと。自分のロゴとして使うこと、GitHub との提携や推薦を匂わせること。
  - 表記: 「GitHub」（G と H が大文字の一語）。
- どちらも各社の商標。リンクの目印としてだけ使う。

## 外部素材のクレジット

- フッターのティーポット（`src/assets/footer/teapot.svg`、`/teapot` へのリンク）: [Pinhead Map Icons](https://github.com/waysidemapping/pinhead) の "teapot"、[CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)（パブリックドメイン。表記の義務はありませんが出典として記します）。`viewBox` を絵の範囲に切り詰めた以外は手を加えていません。
- ファーストビューの撫でる案内の手（`src/assets/first-view/hand.svg`）: [Material Design Icons](https://pictogrammers.com/library/mdi/)（Pictogrammers）の "hand-back-right"、[Apache License 2.0](https://www.apache.org/licenses/LICENSE-2.0)。大きさの属性を外した以外は手を加えていません。
