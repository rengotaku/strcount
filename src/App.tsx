import { useMemo, useState, useCallback } from 'react'
import { computeStats } from './lib/counter'

export default function App() {
  const [text, setText] = useState('')
  const stats = useMemo(() => computeStats(text), [text])
  const [copied, setCopied] = useState(false)

  const onCopy = useCallback(async () => {
    if (!text) return
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch {
      setCopied(false)
    }
  }, [text])

  const onReset = useCallback(() => setText(''), [])

  return (
    <div className="min-h-full">
      <header className="border-b border-slate-200 bg-white/80 backdrop-blur dark:border-slate-800 dark:bg-slate-950/80">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <div>
            <h1 className="text-xl font-bold tracking-tight sm:text-2xl">
              strcount<span className="ml-2 text-sm font-normal text-slate-500 dark:text-slate-400">文字数カウンター</span>
            </h1>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              入力はブラウザ内で処理され、サーバーに送信されません。
            </p>
          </div>
          <a
            href="https://github.com/rengotaku/strcount"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-md border border-slate-300 px-3 py-1.5 text-sm text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            GitHub
          </a>
        </div>
      </header>

      <main className="mx-auto grid max-w-6xl gap-6 px-4 py-6 lg:grid-cols-5">
        <section className="lg:col-span-3">
          <div className="mb-3 flex items-center gap-2">
            <button
              type="button"
              onClick={onReset}
              className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-sm hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:hover:bg-slate-800"
            >
              リセット
            </button>
            <button
              type="button"
              onClick={onCopy}
              disabled={!text}
              className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-sm hover:bg-slate-100 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-900 dark:hover:bg-slate-800"
            >
              {copied ? 'コピーしました' : 'コピー'}
            </button>
            <span className="ml-auto text-xs text-slate-500 dark:text-slate-400">
              {stats.total.toLocaleString()} 文字 / {stats.lines.toLocaleString()} 行
            </span>
          </div>
          <textarea
            aria-label="カウント対象テキスト"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="ここに文章を入力または貼り付けてください..."
            className="h-[60vh] w-full resize-y rounded-lg border border-slate-300 bg-white p-4 font-mono text-sm leading-relaxed shadow-sm focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/30 dark:border-slate-700 dark:bg-slate-900"
            spellCheck={false}
          />
        </section>

        <aside className="space-y-4 lg:col-span-2">
          <PrimaryCards
            total={stats.total}
            withoutNewlines={stats.withoutNewlines}
            withoutWhitespace={stats.withoutWhitespace}
            lines={stats.lines}
            words={stats.words}
          />

          <Card title="バイト数">
            <Row label="UTF-8" value={`${stats.bytes.utf8.toLocaleString()} B`} />
            <Row label="UTF-16" value={`${stats.bytes.utf16.toLocaleString()} B`} />
            <Row label="Shift_JIS (近似)" value={`${stats.bytes.shiftJis.toLocaleString()} B`} />
          </Card>

          <Card title="文字種別">
            <Row label="漢字" value={fmt(stats.types.kanji)} />
            <Row label="ひらがな" value={fmt(stats.types.hiragana)} />
            <Row label="カタカナ" value={fmt(stats.types.katakana)} />
            <Row label="半角カナ" value={fmt(stats.types.halfKana)} />
            <Row label="英字" value={fmt(stats.types.alphabet)} />
            <Row label="数字" value={fmt(stats.types.digit)} />
            <Row label="全角英数字" value={fmt(stats.types.fullwidthAlnum)} />
            <Row label="記号" value={fmt(stats.types.symbol)} />
            <Row label="空白" value={fmt(stats.types.space)} />
            <Row label="改行" value={fmt(stats.types.newline)} />
            <Row label="その他" value={fmt(stats.types.other)} />
          </Card>
        </aside>
      </main>

      <footer className="border-t border-slate-200 py-6 text-center text-xs text-slate-500 dark:border-slate-800 dark:text-slate-500">
        <p>
          © strcount ·
          <a
            href="https://github.com/rengotaku/strcount"
            className="ml-1 underline hover:text-slate-700 dark:hover:text-slate-300"
            target="_blank"
            rel="noopener noreferrer"
          >
            source
          </a>
        </p>
      </footer>
    </div>
  )
}

function fmt(n: number): string {
  return n.toLocaleString()
}

function PrimaryCards({
  total,
  withoutNewlines,
  withoutWhitespace,
  lines,
  words,
}: {
  total: number
  withoutNewlines: number
  withoutWhitespace: number
  lines: number
  words: number
}) {
  const items = [
    { label: '総文字数', value: total, hint: '改行含む' },
    { label: '改行を除く', value: withoutNewlines },
    { label: '空白を除く', value: withoutWhitespace, hint: '改行・全半角空白も除く' },
    { label: '行数', value: lines },
    { label: '単語数', value: words, hint: '英語ベース' },
  ]
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      {items.map((it) => (
        <div
          key={it.label}
          className="rounded-lg border border-slate-200 bg-white p-3 shadow-sm dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="text-xs text-slate-500 dark:text-slate-400">{it.label}</div>
          <div className="mt-1 text-2xl font-bold tabular-nums">{it.value.toLocaleString()}</div>
          {it.hint && (
            <div className="mt-0.5 text-[10px] text-slate-400 dark:text-slate-500">{it.hint}</div>
          )}
        </div>
      ))}
    </div>
  )
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-200 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:border-slate-800 dark:text-slate-400">
        {title}
      </div>
      <div className="divide-y divide-slate-100 text-sm dark:divide-slate-800">{children}</div>
    </div>
  )
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between px-4 py-2">
      <span className="text-slate-600 dark:text-slate-400">{label}</span>
      <span className="tabular-nums font-medium">{value}</span>
    </div>
  )
}
