# strcount

文字数カウントに特化したブラウザ内完結の Web ツール。入力はサーバーに一切送信されず、ローカルで即時に集計します。

本番: https://strcount.v41.me/

## 集計項目

- 総文字数 / 改行を除く / 空白（全半角・タブ）を除く
- 行数 / 単語数（英語ベース）
- バイト数（UTF-8 / UTF-16 / Shift_JIS 近似）
- 文字種別（漢字 / ひらがな / カタカナ / 半角カナ / 英字 / 数字 / 全角英数 / 記号 / 空白 / 改行 / その他）

## 開発

```bash
npm install
npm run dev        # 開発サーバ
npm run test       # ユニットテスト（Vitest）
npm run typecheck  # 型チェック
npm run build      # 本番ビルド (dist/)
npm run preview    # dist をローカル配信
```

## デプロイ

`main` への push で GitHub Actions が自動デプロイします（`.github/workflows/deploy.yml`）。

必要なリポジトリ Secret:

| Name | 用途 |
|------|------|
| `CLOUDFLARE_API_TOKEN` | Cloudflare Pages `Edit` 権限のあるトークン |
| `CLOUDFLARE_ACCOUNT_ID` | 対象アカウントの ID |

手動デプロイ:

```bash
npm run build
npx wrangler pages deploy dist --project-name strcount
```

## ライセンス

MIT
