# Trend Gap Finder

## このプロジェクトについて
トレンド・アービトラージ戦略を実行するためのWebアプリケーション。
データ上の需給ギャップを発見し、コンテンツ制作・販売で月¥51,000の収益達成を目指す。

## オーナーのプロフィール
- 非エンジニア（SIer折衝業務の経験あり）
- Claude Code を使って開発している
- コードの説明は日本語で行うこと
- 複雑な実装より、シンプルで保守しやすい実装を優先すること

## 技術スタック
- Next.js 15 (App Router) + TypeScript
- Supabase (認証, DB, Storage)
- Tailwind CSS v4
- Vercel にデプロイ

## プロジェクト構造
- `src/app/page.tsx` - LP・ポートフォリオ
- `src/app/dashboard/` - リサーチダッシュボード (Phase 1)
- `src/app/salon/` - サロン電子カルテ (Phase 3)
- `src/lib/supabase/` - Supabaseクライアント（client.ts / server.ts）
- `scripts/` - CLIツール群（リサーチ自動化、コンテンツ生成）
- `docs/` - 戦略書・運用ドキュメント
- `prompts/` - Claude Code用プロンプトテンプレート

## 開発規約
- コンポーネントは関数コンポーネント + TypeScript
- Server Components をデフォルトとし、必要な場合のみ "use client"
- Supabase クライアントは `src/lib/supabase/` の共通モジュールを使う
- コミットメッセージは日本語可。Conventional Commits 形式推奨
  例: `feat: リサーチダッシュボードの検索機能を追加`

## 現在のフェーズ
Phase 1: リサーチ自動化ツール

## よく使うコマンド
- `npm run dev` - 開発サーバー起動
- `npm run build` - ビルド
- `npm run lint` - Lint実行

## 重要な背景ドキュメント
- `docs/strategy/trend-arbitrage-strategy.md` - 戦略書全文
