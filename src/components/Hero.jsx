import { ArrowRight, Download } from 'lucide-react'
import { profile } from '../data/profile.js'
import { useI18n } from '../i18n/context.js'
import CodeWindow from './CodeWindow.jsx'
import CompaniesStrip from './CompaniesStrip.jsx'
import Globe from './Globe.jsx'

export default function Hero() {
  const { t } = useI18n()

  return (
    <section id="home" className="relative overflow-hidden pt-24 pb-16 sm:pt-32 sm:pb-20 lg:min-h-[640px] lg:pb-24">
      <div className="grid-bg pointer-events-none absolute inset-0" />
      {/* Cantos do "visor" no hero, como no exemplo */}
      <span className="pointer-events-none absolute top-20 right-5 hidden h-6 w-6 border-t-2 border-r-2 border-accent/70 sm:block" />
      <span className="pointer-events-none absolute right-5 bottom-6 hidden h-6 w-6 border-r-2 border-b-2 border-accent/70 sm:block" />

      {/* Globo de fundo no celular/tablet (no desktop ele fica ao lado do código) */}
      <Globe className="pointer-events-none absolute top-14 -right-24 size-[300px] opacity-35 sm:-right-16 sm:size-[380px] lg:hidden" />

      <div className="container-page relative grid items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
        <div>
          <p className="font-mono text-sm text-accent">{t.hero.hello}</p>
          <h1 className="mt-4 font-mono text-[clamp(2.75rem,13vw,3.75rem)] leading-[0.95] font-extrabold tracking-tight sm:text-6xl lg:text-7xl">
            {profile.firstName.toUpperCase()}{' '}
            <span className="text-accent [text-shadow:0_0_40px_rgb(198_255_61/0.35)]">
              {profile.lastName.toUpperCase()}
            </span>
          </h1>
          <p className="mt-4 font-mono text-sm tracking-[0.2em] text-ink uppercase sm:text-base">
            {t.hero.role}
          </p>
          <p className="mt-6 max-w-md leading-relaxed text-muted">{t.hero.bio}</p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
            <a href="#projects" className="btn-primary justify-center">
              {t.hero.viewWork} <ArrowRight size={16} />
            </a>
            <a href={profile.cv} download className="btn-ghost justify-center">
              {t.hero.downloadCv} <Download size={15} />
            </a>
          </div>

          <p className="mt-8 font-mono text-[11px] tracking-wider text-accent/80 uppercase">
            {t.hero.available}
          </p>
        </div>

        <div className="relative">
          <Globe className="pointer-events-none absolute top-1/2 -right-40 hidden size-[460px] -translate-y-1/2 opacity-90 lg:block" />
          <div className="relative lg:-ml-4">
            <CodeWindow />
            {/* Logos das empresas onde trabalhei, à direita, abaixo do card */}
            <CompaniesStrip />
          </div>
        </div>
      </div>
    </section>
  )
}
