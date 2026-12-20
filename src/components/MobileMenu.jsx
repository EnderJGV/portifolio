import { ArrowUpRight, Download, Mail, X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { profile, sections } from '../data/profile.js'
import { getSocialLinks } from '../data/social.js'
import { useI18n } from '../i18n/context.js'
import { whatsappUrl } from '../lib/whatsapp.js'
import { WhatsappIcon } from './icons.jsx'
import LanguageSwitch from './LanguageSwitch.jsx'

// Menu em TELA CHEIA do celular/tablet (< lg). Cobre topo e barra inferior,
// abre com um círculo que se expande a partir do botão ☰.
export default function MobileMenu({ open, active, onClose }) {
  const { t } = useI18n()
  const closeRef = useRef(null)

  // Trava a rolagem, foca o botão fechar, fecha com Esc e ao virar desktop
  useEffect(() => {
    if (!open) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus({ preventScroll: true })
    const onKey = (e) => e.key === 'Escape' && onClose()
    const mql = window.matchMedia('(width >= 64rem)')
    const onDesktop = (e) => e.matches && onClose()
    window.addEventListener('keydown', onKey)
    mql.addEventListener('change', onDesktop)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
      mql.removeEventListener('change', onDesktop)
    }
  }, [open, onClose])

  const socials = getSocialLinks(t).filter((s) => s.label === 'GitHub' || s.label === 'LinkedIn')
  const reveal = (i) => ({
    style: { transitionDelay: open ? `${150 + i * 45}ms` : '0ms' },
    className: `transition duration-500 motion-reduce:transition-none ${
      open ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
    }`,
  })

  return (
    <div
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label={t.nav.tabbar}
      inert={!open}
      className={`fixed inset-0 z-[60] flex h-[100dvh] flex-col overflow-hidden bg-bg transition-[clip-path,visibility] duration-500 ease-[cubic-bezier(0.7,0,0.2,1)] motion-reduce:transition-none lg:hidden ${
        open
          ? 'visible [clip-path:circle(150%_at_calc(100%-2.5rem)_1.75rem)]'
          : 'invisible [clip-path:circle(0%_at_calc(100%-2.5rem)_1.75rem)]'
      }`}
    >
      {/* Fundo: grade + brilho lima */}
      <div className="grid-bg pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -top-32 -right-32 size-96 rounded-full bg-accent/10 blur-3xl" />

      {/* Topo do menu */}
      <div className="relative shrink-0 pt-[env(safe-area-inset-top)]">
        <div className="container-page flex h-14 items-center justify-between">
          <a href="#home" onClick={onClose} className="font-mono text-xl font-extrabold tracking-tight text-accent">
            EG<span className="animate-blink">_</span>
          </a>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label={t.nav.close}
            className="grid size-10 place-items-center rounded-md border border-accent/60 text-accent transition active:scale-95"
          >
            <X size={20} />
          </button>
        </div>
      </div>

      {/* Seções */}
      <nav className="relative flex-1 overflow-y-auto overscroll-contain">
        <ol className="container-page flex min-h-full flex-col justify-center py-4">
          {sections.map((id, i) => {
            const isActive = active === id
            const r = reveal(i)
            return (
              <li key={id} style={r.style} className={r.className}>
                <a
                  href={`#${id}`}
                  onClick={onClose}
                  aria-current={isActive ? 'page' : undefined}
                  className="group flex items-center gap-4 border-b border-line/70 py-3 active:bg-card/60"
                >
                  <span className={`w-6 font-mono text-xs ${isActive ? 'text-accent' : 'text-faint'}`}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span
                    className={`flex-1 font-mono text-[clamp(1.5rem,7.5vw,2.25rem)] leading-tight font-extrabold tracking-tight uppercase ${
                      isActive ? 'text-accent [text-shadow:0_0_28px_rgb(198_255_61/0.45)]' : 'text-ink'
                    }`}
                  >
                    {t.nav[id]}
                  </span>
                  {isActive ? (
                    <span className="size-2.5 rounded-full bg-accent animate-pulse-dot" />
                  ) : (
                    <ArrowUpRight size={20} className="text-faint transition group-active:text-accent" />
                  )}
                </a>
              </li>
            )
          })}
        </ol>
      </nav>

      {/* Rodapé do menu: idioma + atalhos */}
      <div
        style={reveal(sections.length).style}
        className={`relative shrink-0 border-t border-line bg-card/70 pb-[calc(1rem+env(safe-area-inset-bottom))] backdrop-blur ${reveal(sections.length).className}`}
      >
        <div className="container-page pt-4">
          <div className="flex items-center justify-between">
            <LanguageSwitch size="lg" className="-ml-1.5" />
            <div className="flex gap-2">
              {socials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="grid size-11 place-items-center rounded-full border border-line text-muted transition active:scale-95 active:text-accent"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div className="mt-4 grid grid-cols-[1fr_auto_auto] gap-2">
            {profile.whatsapp && (
              <a href={whatsappUrl(t)} target="_blank" rel="noreferrer" className="btn-primary justify-center px-3">
                <WhatsappIcon size={16} /> WhatsApp
              </a>
            )}
            <a href={profile.cv} download aria-label={t.hero.downloadCv} className="btn-ghost justify-center px-4">
              <Download size={16} /> CV
            </a>
            {profile.email && (
              <a href={`mailto:${profile.email}`} aria-label="E-mail" className="btn-ghost justify-center px-4">
                <Mail size={16} />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
