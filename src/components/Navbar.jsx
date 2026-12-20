import { ArrowUpRight, Menu } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { sections } from '../data/profile.js'
import { useActiveSection } from '../hooks/useActiveSection.js'
import { useI18n } from '../i18n/context.js'
import LanguageSwitch from './LanguageSwitch.jsx'
import MobileMenu from './MobileMenu.jsx'

export function Logo() {
  return (
    <a href="#home" className="font-mono text-xl font-extrabold tracking-tight text-accent">
      EG<span className="animate-blink">_</span>
    </a>
  )
}

// Topo: no desktop, menu completo; no celular/tablet, logo + bandeiras + menu hambúrguer
// (a barra inferior MobileTabBar continua com os atalhos principais).
export default function Navbar() {
  const { t } = useI18n()
  const active = useActiveSection(sections)
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const burgerRef = useRef(null)
  // Ao fechar o menu, o foco volta para o botão ☰ (acessibilidade)
  const close = useCallback(() => {
    setOpen(false)
    burgerRef.current?.focus({ preventScroll: true })
  }, [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 pt-[env(safe-area-inset-top)] transition ${
          scrolled ? 'border-b border-line/80 bg-bg/85 backdrop-blur-md' : ''
        }`}
      >
        <nav className="container-page flex h-14 items-center justify-between gap-4 lg:h-16 lg:gap-6">
          <Logo />

          <ul className="hidden items-center gap-7 lg:flex">
            {sections.map((id) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className={`relative font-mono text-[11px] tracking-widest uppercase transition ${
                    active === id ? 'text-accent' : 'text-ink/80 hover:text-ink'
                  }`}
                >
                  {t.nav[id]}
                  {active === id && (
                    <span className="absolute -bottom-2 left-1/2 h-0.5 w-4 -translate-x-1/2 bg-accent" />
                  )}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2 lg:gap-3">
            <LanguageSwitch />
            <a
              href="#contact"
              className="hidden items-center gap-2 rounded-md border border-accent/60 px-4 py-2 font-mono text-[11px] font-bold tracking-wider text-accent uppercase transition hover:bg-accent hover:text-black lg:inline-flex"
            >
              {t.nav.cta} <ArrowUpRight size={14} />
            </a>
            <button
              ref={burgerRef}
              type="button"
              onClick={() => setOpen(true)}
              aria-label={t.nav.menu}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="grid size-10 place-items-center rounded-md border border-line text-ink transition active:scale-95 lg:hidden"
            >
              <Menu size={20} />
            </button>
          </div>
        </nav>
      </header>

      <MobileMenu open={open} active={active} onClose={close} />
    </>
  )
}
