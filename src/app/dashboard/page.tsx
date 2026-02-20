import Link from 'next/link'

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      <header className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link
            href="/"
            className="text-lg font-semibold text-zinc-900 dark:text-zinc-50"
          >
            Trend Gap Finder
          </Link>
          <nav className="text-sm text-zinc-500">
            <span className="font-medium text-zinc-900 dark:text-zinc-50">
              Dashboard
            </span>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-12">
        <h1 className="mb-2 text-3xl font-bold text-zinc-900 dark:text-zinc-50">
          リサーチダッシュボード
        </h1>
        <p className="mb-8 text-zinc-600 dark:text-zinc-400">
          キーワードの需給ギャップを分析し、GOサインが出たテーマを管理する
        </p>

        <div className="rounded-xl border border-dashed border-zinc-300 bg-white p-12 text-center dark:border-zinc-700 dark:bg-zinc-900">
          <div className="mb-4 text-4xl">🔍</div>
          <h2 className="mb-2 text-xl font-semibold text-zinc-900 dark:text-zinc-50">
            Phase 1: リサーチ自動化
          </h2>
          <p className="mx-auto max-w-md text-sm text-zinc-500 dark:text-zinc-400">
            ここにキーワード分析ツール、トレンドチャート、需給ギャップスコアなどが表示されます。
            Supabaseとの連携後に実装予定。
          </p>
          <div className="mt-6 text-xs text-zinc-400">
            次のステップ: Supabaseプロジェクトの作成 → テーブル設計 →
            データ取得API → UI実装
          </div>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <div className="rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
            <div className="text-sm font-medium text-zinc-500">
              リサーチ済みキーワード
            </div>
            <div className="mt-1 text-2xl font-bold text-zinc-900 dark:text-zinc-50">
              0
            </div>
          </div>
          <div className="rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
            <div className="text-sm font-medium text-zinc-500">
              GO判定キーワード
            </div>
            <div className="mt-1 text-2xl font-bold text-zinc-900 dark:text-zinc-50">
              0
            </div>
          </div>
          <div className="rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
            <div className="text-sm font-medium text-zinc-500">
              公開済みコンテンツ
            </div>
            <div className="mt-1 text-2xl font-bold text-zinc-900 dark:text-zinc-50">
              0
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
