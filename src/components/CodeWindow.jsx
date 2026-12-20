import { useMediaQuery } from '../hooks/useMediaQuery.js'
import { useI18n } from '../i18n/context.js'

// Tipos de token -> cor (tema do exemplo: chaves em branco, strings em lima)
const colors = {
  kw: 'text-[#c792ea]',
  var: 'text-accent',
  key: 'text-ink',
  str: 'text-accent/90',
  punct: 'text-muted',
  comment: 'text-faint italic',
}

const s = (text) => ['str', `'${text}'`]
const p = (text) => ['punct', text]

const STACK = ['TypeScript', 'React', 'Node.js', '.NET (C#)', 'Python', 'Django', 'FastAPI', 'Kotlin', 'Docker', 'PostgreSQL']

// compact = celular: stack em linhas de 2 itens para não precisar de rolagem horizontal
function buildLines(t, compact) {
  const list = (items) => items.flatMap((item, i) => (i ? [p(', '), s(item)] : [s(item)]))
  const perLine = compact ? 2 : 5
  const stackLines = []
  for (let i = 0; i < STACK.length; i += perLine) {
    const isLast = i + perLine >= STACK.length
    stackLines.push([p('    '), ...list(STACK.slice(i, i + perLine)), ...(isLast ? [] : [p(',')])])
  }

  return [
    [['kw', 'const '], ['var', 'enderGuaina'], p(' = {')],
    [['key', '  role'], p(': '), s('Full Stack Developer'), p(',')],
    [['key', '  location'], p(': '), s('Belo Horizonte, BR'), p(',')],
    [['key', '  focus'], p(': ['), ...list(['Frontend', 'Backend', 'APIs REST']), p('],')],
    [['key', '  languages'], p(': ['), ...list(['ES', 'PT', 'EN']), p('],')],
    [['key', '  stack'], p(': [')],
    ...stackLines,
    [p('  ],')],
    [['key', '  mission'], p(': '), s(t.hero.code.mission), p(',')],
    [p('};')],
    [],
    [['comment', `// ${t.hero.code.comment}`]],
  ]
}

export default function CodeWindow() {
  const { t } = useI18n()
  const compact = useMediaQuery('(width < 40rem)')
  const lines = buildLines(t, compact)

  return (
    <div className="corners relative overflow-hidden rounded-xl border border-line bg-[#0d0d0d]/90 shadow-[0_30px_80px_-30px_rgb(0_0_0/0.9),0_0_60px_-30px_rgb(198_255_61/0.4)] backdrop-blur">
      <div className="flex items-center justify-between border-b border-line px-4 py-3">
        <div className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-[#3a3a3a]" />
          <span className="size-2.5 rounded-full bg-[#3a3a3a]" />
          <span className="size-2.5 rounded-full bg-[#3a3a3a]" />
        </div>
        <span className="flex items-center gap-2 font-mono text-[11px] text-muted">
          ender@dev
          <span className="size-1.5 rounded-full bg-accent animate-pulse-dot" />
        </span>
      </div>
      <pre className="overflow-x-auto px-3.5 py-4 font-mono text-[11px] leading-[1.75] sm:px-4 sm:text-[12.5px]">
        <code>
          {lines.map((tokens, i) => (
            <div key={i} className="flex">
              <span className="mr-3 w-5 shrink-0 text-right text-faint select-none sm:mr-5">
                {String(i + 1).padStart(2, '0')}
              </span>
              {/* No celular, linhas longas (missão, comentário) quebram em vez de rolar */}
              <span className="min-w-0 whitespace-pre-wrap break-words sm:whitespace-pre">
                {tokens.map(([type, text], j) => (
                  <span key={j} className={colors[type]}>
                    {text}
                  </span>
                ))}
                {i === lines.length - 1 && (
                  <span className="ml-0.5 inline-block h-4 w-2 translate-y-0.5 bg-accent animate-blink" />
                )}
              </span>
            </div>
          ))}
        </code>
      </pre>
    </div>
  )
}
