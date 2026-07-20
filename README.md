# strcount

文字数カウントに特化したブラウザ内完結の Web ツール。入力はサーバーに一切送信されず、ローカルで即時に集計します。

## 集計項目

- 総文字数 / 改行を除く / 空白（全半角・タブ）を除く
- 行数 / 単語数（英語ベース）
- バイト数（UTF-8 / UTF-16 / Shift_JIS 近似）
- SNS 制限残数（X / LINE / Instagram / Facebook）
- 原稿用紙換算（400 字）
- 読了時間（600 字/分）/ 発表時間（300 字/分）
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

Cloudflare Pages に静的サイトとしてデプロイします。

```bash
npm run build
npx wrangler pages deploy dist --project-name strcount
```

## ライセンス

MIT
