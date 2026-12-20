import { BriefcaseBusiness, FolderKanban, House, Send, UserRound } from 'lucide-react'
import { sections } from '../data/profile.js'
import { useActiveSection } from '../hooks/useActiveSection.js'
import { useI18n } from '../i18n/context.js'

// Abas da barra inferior; cada aba cobre uma ou mais seções da página.
const tabs = [
  { id: 'home', icon: House, covers: ['home'] },
  { id: 'about', icon: UserRound, covers: ['about', 'skills'] },
  { id: 'projects', icon: FolderKanban, covers: ['projects'] },
  { id: 'experience', icon: BriefcaseBusiness, covers: ['experience', 'education'] },
  { id: 'contact', icon: Send, covers: ['contact'] },
]

// Vibração curtinha ao tocar (só Android/Chrome; ignorado onde não existe)
const tap = () => navigator.vibrate?.(8)

// Dock flutuante de navegação no celular/tablet (< lg), com "pílula" que desliza até a aba ativa.
export default function MobileTabBar() {
  const { t } = useI18n()
  const active = useActiveSection(sections)
  const activeIndex = Math.max(
    0,
    tabs.findIndex((tab) => tab.covers.includes(active)),
  )

  return (
    <nav
      aria-label={t.nav.tabbar}
      className="pointer-events-none fixed inset-x-0 bottom-0 z-50 px-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] lg:hidden"
    >
      <div className="pointer-events-auto relative mx-auto max-w-md rounded-2xl border border-line/80 bg-[#0d0d0d]/85 p-1.5 shadow-[0_12px_40px_-8px_rgb(0_0_0/0.95)] backdrop-blur-xl">
        {/* Brilho lima sutil na borda superior */}
        <span className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent" />

        {/* Pílula da aba ativa (desliza) */}
        <span
          aria-hidden="true"
          className="absolute top-1.5 bottom-1.5 left-1.5 w-[calc((100%-0.75rem)/5)] rounded-xl border border-accent/40 bg-accent/12 shadow-[0_0_20px_-4px_rgb(198_255_61/0.55)] transition-transform duration-500 ease-[cubic-bezier(0.34,1.4,0.5,1)] motion-reduce:transition-none"
          style={{ transform: `translateX(${activeIndex * 100}%)` }}
        />

        <ul className="relative grid grid-cols-5">
          {tabs.map(({ id, icon: Icon }, i) => {
            const isActive = i === activeIndex
            return (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={tap}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex h-14 flex-col items-center justify-center gap-1 rounded-xl transition active:scale-90 ${
                    isActive ? 'text-accent' : 'text-muted'
                  }`}
                >
                  <Icon
                    size={20}
                    strokeWidth={isActive ? 2.3 : 1.7}
                    className={`transition-transform duration-300 ${isActive ? '-translate-y-0.5' : ''}`}
                  />
                  <span
                    className={`max-w-full truncate px-1 font-mono text-[10px] tracking-wide ${
                      isActive ? 'font-bold' : ''
                    }`}
                  >
                    {t.nav[id]}
                  </span>
                </a>
              </li>
            )
          })}
        </ul>
      </div>
    </nav>
  )
}
