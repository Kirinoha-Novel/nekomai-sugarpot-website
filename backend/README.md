# backend

`../frontend/dist` を静的アセットとして配信する Cloudflare Worker（Hono）。`/teapot`・`/404`・`/500` だけがこの Worker を通り、それぞれのページを正しいステータス（418 / 404 / 500）で返します。

| コマンド             | 内容                                                         |
| :------------------- | :----------------------------------------------------------- |
| `bun run dev`        | ローカルで起動（先に frontend をビルドしておく）             |
| `bun run deploy`     | 本番へデプロイ（ルートの `bun run deploy` はビルドしてから） |
| `bun run preview`    | ブランチごとのプレビューへデプロイ                           |
| `bun run cf-typegen` | `wrangler.jsonc` から `worker-configuration.d.ts` を作り直す |

lint とフォーマットはリポジトリのルートの `bun run lint` / `bun run fmt` で frontend と一緒にかかります。
