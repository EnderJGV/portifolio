import { useI18n } from '../i18n/context.js'

// Pré-visualizações ilustrativas (CSS/SVG) para projetos sem captura de tela no repositório.
function Frame({ title, children }) {
  return (
    <div className="flex h-full flex-col overflow-hidden bg-[#0e0e0e] text-ink">
      <div className="flex items-center gap-1.5 border-b border-white/5 px-3 py-2">
        <span className="size-1.5 rounded-full bg-white/25" />
        <span className="size-1.5 rounded-full bg-white/25" />
        <span className="size-1.5 rounded-full bg-white/25" />
        <span className="ml-2 font-mono text-[9px] text-muted">{title}</span>
      </div>
      <div className="relative flex-1 p-3">{children}</div>
    </div>
  )
}

function Finance({ m }) {
  const bars = [30, 45, 38, 55, 50, 68, 62, 80]
  return (
    <Frame title="capitalis.app">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[9px] tracking-wider text-muted uppercase">{m.balance}</p>
          <p className="font-mono text-base font-bold">
            R$ 128.450 <span className="text-[10px] text-accent">+12,4%</span>
          </p>
        </div>
        <span className="rounded border border-white/10 px-1.5 py-0.5 font-mono text-[8px] text-muted">ES · PT · EN</span>
      </div>
      <div className="mt-2 grid grid-cols-[1fr_auto] items-end gap-3">
        <div className="flex h-16 items-end gap-1">
          {bars.map((h, i) => (
            <span
              key={i}
              className={`flex-1 rounded-t-sm ${i === bars.length - 1 ? 'bg-accent' : 'bg-accent/30'}`}
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
        <svg viewBox="0 0 36 36" className="size-14 -rotate-90">
          <circle cx="18" cy="18" r="14" fill="none" stroke="#222" strokeWidth="6" />
          <circle cx="18" cy="18" r="14" fill="none" stroke="#c6ff3d" strokeWidth="6" strokeDasharray="48 88" />
          <circle cx="18" cy="18" r="14" fill="none" stroke="#6b8f1a" strokeWidth="6" strokeDasharray="22 88" strokeDashoffset="-48" />
        </svg>
      </div>
      <div className="mt-2">
        <p className="flex justify-between text-[9px] text-muted">
          <span>{m.goals}</span>
          <span className="font-mono">72%</span>
        </p>
        <div className="mt-1 h-1 rounded-full bg-white/10">
          <div className="h-full w-[72%] rounded-full bg-accent" />
        </div>
      </div>
    </Frame>
  )
}

function MapMock({ m }) {
  const pins = [
    { x: 28, y: 35, label: m.shelter, c: 'bg-sky-400' },
    { x: 62, y: 28, label: m.collection, c: 'bg-amber-300' },
    { x: 48, y: 68, label: '', c: 'bg-red-400' },
    { x: 80, y: 60, label: '', c: 'bg-sky-400' },
  ]
  return (
    <Frame title="helpmap · ES / EN / PT">
      <div className="absolute inset-0 bg-[#0f1410] [background-image:linear-gradient(rgb(255_255_255/0.04)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.04)_1px,transparent_1px)] [background-size:18px_18px]">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
          <path d="M0 55 C 25 45, 40 70, 60 55 S 90 40, 100 48" stroke="#2a3a2a" strokeWidth="6" fill="none" />
          <path d="M20 80 L 35 62 L 48 68 L 62 30" stroke="#c6ff3d" strokeWidth="1.4" strokeDasharray="3 2" fill="none" />
        </svg>
        <span
          className="absolute size-3 -translate-1/2 rounded-full border-2 border-white bg-accent"
          style={{ left: '20%', top: '80%' }}
        />
        {pins.map((p) => (
          <span
            key={`${p.x}-${p.y}`}
            className="absolute -translate-x-1/2 -translate-y-full"
            style={{ left: `${p.x}%`, top: `${p.y}%` }}
          >
            {p.label && (
              <span className="mb-0.5 block rounded bg-black/70 px-1 text-[8px] whitespace-nowrap">{p.label}</span>
            )}
            <span className={`mx-auto block size-2.5 rounded-full ${p.c} ring-2 ring-black/50`} />
          </span>
        ))}
        <span className="absolute right-2 bottom-2 rounded bg-accent px-1.5 py-0.5 text-[9px] font-bold text-black">
          {m.route} · GPS
        </span>
      </div>
    </Frame>
  )
}

function Api() {
  const routes = [
    ['GET', '/api/persons', 'bg-sky-500'],
    ['POST', '/api/persons', 'bg-emerald-500'],
    ['GET', '/api/persons/{id}', 'bg-sky-500'],
    ['PUT', '/api/persons/{id}', 'bg-amber-500'],
    ['DELETE', '/api/persons/{id}', 'bg-red-500'],
  ]
  return (
    <Frame title="swagger · Person CRUD API v1">
      <p className="mb-2 font-mono text-[9px] text-accent">.NET 8 · EF Core · SQLite</p>
      <ul className="space-y-1">
        {routes.map(([method, path, color]) => (
          <li key={method + path} className="flex items-center gap-2 rounded border border-white/10 bg-white/[0.03] px-1.5 py-1">
            <span className={`w-11 rounded-sm text-center font-mono text-[8px] font-bold text-black ${color}`}>
              {method}
            </span>
            <span className="font-mono text-[9px] text-ink/80">{path}</span>
          </li>
        ))}
      </ul>
    </Frame>
  )
}

function Crypto({ m }) {
  const coins = [
    ['BTC', 'Bitcoin', '512.380', '+2,4%', true],
    ['ETH', 'Ethereum', '18.940', '+1,1%', true],
    ['SOL', 'Solana', '1.020', '-0,8%', false],
    ['ADA', 'Cardano', '3,92', '+4,7%', true],
  ]
  return (
    <Frame title={`bithype · ${m.market}`}>
      <div className="grid grid-cols-[1fr_auto_auto] gap-x-3 gap-y-1.5 text-[9px]">
        <span className="text-muted uppercase">Coin</span>
        <span className="text-right text-muted uppercase">BRL</span>
        <span className="text-right text-muted uppercase">24h</span>
        {coins.map(([sym, name, price, change, up]) => (
          <div key={sym} className="contents">
            <span className="flex items-center gap-1.5">
              <span className="grid size-4 place-items-center rounded-full bg-accent/20 font-mono text-[7px] text-accent">
                {sym[0]}
              </span>
              {name} <span className="text-muted">{sym}</span>
            </span>
            <span className="text-right font-mono">R$ {price}</span>
            <span className={`text-right font-mono ${up ? 'text-accent' : 'text-red-400'}`}>{change}</span>
          </div>
        ))}
      </div>
      <p className="absolute right-3 bottom-2 flex gap-1 font-mono text-[8px] text-muted">
        <span className="rounded bg-accent px-1 text-black">1</span>
        <span>2</span>
        <span>3</span>
      </p>
    </Frame>
  )
}

const variants = { finance: Finance, map: MapMock, api: Api, crypto: Crypto }

export default function ProjectMock({ type }) {
  const { t } = useI18n()
  const Mock = variants[type]
  return (
    <div className="aspect-[16/10] w-full" aria-hidden="true">
      <Mock m={t.projects.mocks} />
    </div>
  )
}
