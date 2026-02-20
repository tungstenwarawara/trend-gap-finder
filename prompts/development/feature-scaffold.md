# 機能開発: スキャフォールド

新しい機能を追加する際のテンプレート。

## 要件
- 機能名: [機能名]
- 配置先: `src/app/[パス]/`
- DBテーブル: [必要な場合のテーブル名]

## 実装手順
1. Supabaseマイグレーション作成（必要な場合）
2. 型定義の追加 (`src/types/`)
3. データ取得ロジック (`src/lib/`)
4. ページコンポーネント (`src/app/[パス]/`)
5. UIコンポーネント (`src/components/`)

## チェックリスト
- [ ] TypeScript エラーなし (`npm run build`)
- [ ] ESLint パス (`npm run lint`)
- [ ] レスポンシブ対応（モバイルファースト）
- [ ] Server Components をデフォルトで使用
- [ ] Supabaseクライアントは `src/lib/supabase/` の共通モジュールを利用
