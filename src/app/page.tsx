import Link from 'next/link'

const routes = [
  {
    title: '経路A: 有料コンテンツ',
    description:
      '需給ギャップのあるテーマで note / Zenn に有料記事を公開。非エンジニア × AI活用の実体験ベースのコンテンツで収益化。',
    target: '¥2,980 × 18部/月 = ¥53,640',
    status: '準備中',
  },
  {
    title: '経路B: Micro-SaaS',
    description:
      'サロン向け電子カルテWebアプリ。小規模サロンに特化した安価な顧客管理・施術記録システム。',
    target: '¥2,980/月 × 17店舗 = ¥50,660',
    status: '設計中',
  },
  {
    title: '経路C: テンプレート販売',
    description:
      'Claude Code用プロンプトテンプレート集、CLAUDE.mdのベストプラクティス集など、AI開発ノウハウを販売。',
    target: '¥980〜¥1,980 × 必要数',
    status: '準備中',
  },
]

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      <main className="mx-auto max-w-4xl px-6 py-16">
        <header className="mb-16 text-center">
          <h1 className="mb-4 text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            Trend Gap Finder
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-zinc-600 dark:text-zinc-400">
            データ上の需給ギャップを発見し、空いている穴を埋める。
            <br />
            月¥51,000の収益達成を目指すトレンド・アービトラージ戦略。
          </p>
          <div className="mt-8">
            <Link
              href="/dashboard"
              className="inline-flex items-center rounded-lg bg-zinc-900 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
            >
              リサーチダッシュボードへ
            </Link>
          </div>
        </header>

        <section>
          <h2 className="mb-8 text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
            収益化の3経路
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            {routes.map((route) => (
              <div
                key={route.title}
                className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
              >
                <div className="mb-3 inline-block rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400">
                  {route.status}
                </div>
                <h3 className="mb-2 text-lg font-semibold text-zinc-900 dark:text-zinc-50">
                  {route.title}
                </h3>
                <p className="mb-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {route.description}
                </p>
                <div className="rounded-lg bg-zinc-50 px-3 py-2 text-xs font-mono text-zinc-500 dark:bg-zinc-800 dark:text-zinc-500">
                  {route.target}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-16 rounded-xl border border-zinc-200 bg-white p-8 dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="mb-4 text-xl font-semibold text-zinc-900 dark:text-zinc-50">
            勝利条件（3条件同時成立）
          </h2>
          <div className="grid gap-4 md:grid-cols-3">
            <div>
              <h3 className="mb-1 font-medium text-zinc-900 dark:text-zinc-50">
                Breakout
              </h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                検索数が右肩上がりだが大手が未参入
              </p>
            </div>
            <div>
              <h3 className="mb-1 font-medium text-zinc-900 dark:text-zinc-50">
                Information Gap
              </h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                検索しても質の低い記事しかない
              </p>
            </div>
            <div>
              <h3 className="mb-1 font-medium text-zinc-900 dark:text-zinc-50">
                High Intent
              </h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                「買いたい」「解決したい」系の検索意図
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
