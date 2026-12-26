# 『猫妹＊しゅが〜ぽっと』のティザーサイト

[![test](https://github.com/Kirinoha-Novel/nekomai-sugarpot-website/actions/workflows/test.yaml/badge.svg?branch=main)](https://github.com/Kirinoha-Novel/nekomai-sugarpot-website/actions/workflows/test.yaml)
[![Astro](https://img.shields.io/badge/Astro-BC52EE?logo=astro&logoColor=white)](https://astro.build/)
[![Hono](https://img.shields.io/badge/Hono-E36002?logo=hono&logoColor=white)](https://hono.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Cloudflare Workers](https://img.shields.io/badge/Cloudflare%20Workers-F38020?logo=cloudflareworkers&logoColor=white)](https://workers.cloudflare.com/)
[![Bun](https://img.shields.io/badge/Bun-000000?logo=bun&logoColor=white)](https://bun.sh/)
[![Nix](https://img.shields.io/badge/Nix-5277C3?logo=nixos&logoColor=white)](https://nixos.org/)
[![Oxlint](https://img.shields.io/badge/Oxlint-32A9C3?logo=oxc&logoColor=white)](https://oxc.rs/docs/guide/usage/linter.html)
[![Oxfmt](https://img.shields.io/badge/Oxfmt-32A9C3?logo=oxc&logoColor=white)](https://oxc.rs/docs/guide/usage/formatter.html)

このレポジトリは、『猫妹＊しゅが〜ぽっと』ティザーサイトとして機能します。

公開URL: https://nekomai.kirinohanovel.com

## 構成

bunのworkspacesで、以下の2つを管理しています。詳細はそれぞれのREADMEを参照してください。

- [`frontend`](./frontend/README.md): サイト本体（Astro）
- [`backend`](./backend/README.md): ビルドしたサイトを配信するCloudflare Worker（Hono）

## セットアップ

### 前提条件

以下がインストールされていることを確認してください。

- Node.js 22.23.4 以上（`nix develop` を使うと揃います）
- bun（`nix develop` を使うと揃います）
- git
- [gitleaks](https://github.com/gitleaks/gitleaks)（コミット時のチェックで使用。`nix develop` を使うと揃います）

Visual Studio Codeを使用している場合は、以下の拡張機能をインストールしてください。

- astro-build.astro-vscode
- oxc.oxc-vscode

### 手順

以下の手順に従って、開発環境を構築してください。

1. レポジトリをcloneして、レポジトリのディレクトリに移動

```sh
git clone https://github.com/Kirinoha-Novel/nekomai-sugarpot-website.git
cd nekomai-sugarpot-website
```

2. 以下のコマンドをレポジトリのルートで実行

```sh
bun install --frozen-lockfile
```

コミット時のチェックを行うpre-commitフックも、このコマンドで登録されます。詳細は[コミット時のチェック](#コミット時のチェックpre-commit)を参照してください。

以降のコマンドも、すべてレポジトリのルートで実行します。

## 開発サーバーの起動

```sh
bun run dev:frontend
```

http://localhost:4321 で確認できます。

## ビルドとビルドのプレビュー

```sh
# build command
bun run build
# preview command (http://localhost:8787)
bun run dev:backend
```

`bun run dev:backend`は、ビルド結果を本番と同じWorkerを通してローカルで配信します。先にビルドしておいてください。

## コードのチェック

```sh
# lint
bun run lint
# lint（自動修正）
bun run lint:fix
# フォーマット
bun run fmt
# フォーマットの確認のみ
bun run fmt:check
# 型チェック
bun run --cwd frontend test
# 起動テスト（先にビルドしておく。agent-browserとChromeが必要）
bun run test:smoke
```

## コミット時のチェック（pre-commit）

[lefthook](https://lefthook.dev/)により、コミット時に以下が自動で実行されます。一つでも失敗すると、コミットは中断されます。設定は[`lefthook.yml`](./lefthook.yml)にあります。

| 名前        | 内容                                                                            |
| ----------- | ------------------------------------------------------------------------------- |
| `build`     | ビルドが通るかの確認                                                            |
| `fmt`       | コミット対象のファイルをoxfmtで整形（整形した結果は自動でコミットに含まれます） |
| `gitleaks`  | コミット対象にAPIキーなどの秘密情報が含まれていないかの確認                     |
| `lint`      | oxlint                                                                          |
| `typecheck` | 型チェック（`astro check`）                                                     |

コミットせずに実行する場合は、対象のファイルを`git add`してから以下を実行してください。

```sh
bunx lefthook run pre-commit
```

以前のhuskyの設定が残っている環境では、一度だけ以下を実行して切り替えてください。

```sh
git config --local --unset core.hooksPath
rm -rf .husky
bun install --frozen-lockfile
```

## デプロイ

どちらのコマンドも、ビルドしてからCloudflareへデプロイします。Cloudflareアカウントへのログインが必要です。

```sh
# ブランチごとのプレビュー環境へデプロイ（URLは公開されます）
bun run preview
# 本番環境へデプロイ
bun run deploy
```

公開までに必要な作業は、[TODO.md](./TODO.md)を参照してください。

## 依存の更新

依存パッケージと`flake.lock`は自動で更新され、CIを通ればそのまま本番に反映されます。詳細は[.github/WORKFLOW.md](./.github/WORKFLOW.md)を参照してください。

## `News`の更新

`frontend/src/lib/news.ts`を編集してください。

一つのNewsは以下のような形で記述します。

```ts
  {
    date: '日付を YYYY.MM.DD の形式で記述してください。',
    title: 'Newsのタイトルをここに記述してください。',
    url: 'News内容に関連したURLをここに記述してください。（サイト内のページは「/」から始まるパスで記述できます）',
    detail: 'Newsを開いたときに表示される詳細をここに記述してください。（省略できます）',
  },
```

Newsは、`NEWS_ENTRIES`配列の最上部が最新のNewsとして表示されます。

そのため、追加するNewsを配列の最上部に追加してください。

## ライセンス

[MIT License](./LICENSE)

## References

- Astro

https://docs.astro.build/ja/

- Cloudflare Workers（静的アセットの配信）

https://developers.cloudflare.com/workers/static-assets/

- Hono

https://hono.dev/docs/getting-started/cloudflare-workers

- pre-commit setting

https://lefthook.dev/

- oxlint / oxfmt setting

https://oxc.rs/docs/guide/usage/linter.html

https://oxc.rs/docs/guide/usage/formatter.html
