import { Code2, Globe2, Terminal } from 'lucide-react'
import awards from '../assets/img/ender-awards.webp'
import { useI18n } from '../i18n/context.js'
import { Reveal, Section, SectionLabel } from './ui.jsx'

const statIcons = [Terminal, Globe2, Code2]

export default function About() {
  const { t } = useI18n()
  const a = t.about

  return (
    <Section id="about">
      <div className="grid items-center gap-12 lg:grid-cols-[340px_1fr] lg:gap-16">
        <Reveal>
          <SectionLabel className="mb-5">{a.label}</SectionLabel>
          <div className="corners relative mx-auto max-w-[280px] sm:max-w-[340px]">
            {/* Barra lateral pontilhada como no exemplo */}
            <span className="absolute top-8 -left-3 h-28 w-1 bg-[repeating-linear-gradient(to_bottom,var(--color-accent)_0_4px,transparent_4px_8px)] opacity-70" />
            <div className="overflow-hidden rounded-lg border border-line bg-card">
              <img
                src={awards}
                alt={a.photoAlt}
                width="1000"
                height="1501"
                loading="lazy"
                className="aspect-[4/5] w-full object-cover object-top"
              />
            </div>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 rounded-b-lg bg-gradient-to-t from-bg/90 to-transparent" />
            <span className="absolute bottom-3 left-3 rounded border border-accent/40 bg-black/70 px-2 py-1 font-mono text-[10px] tracking-wider text-accent uppercase backdrop-blur">
              {a.photoBadge}
            </span>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <h3 className="text-2xl leading-snug font-medium text-ink sm:text-3xl">
            {a.titleLead} <span className="text-accent">{a.highlight1}</span> {a.and}{' '}
            <span className="text-accent">{a.highlight2}</span>.
          </h3>
          <p className="mt-6 leading-relaxed text-muted">{a.p1}</p>
          <p className="mt-4 leading-relaxed text-muted">{a.p2}</p>

          {/* 3 cards de mesma altura: número em cima, rótulo embaixo (curto no celular, completo a partir de sm) */}
          <ul className="mt-8 grid grid-cols-3 gap-2.5 border-t border-line pt-8 sm:gap-4">
            {a.stats.map((stat, i) => {
              const Icon = statIcons[i]
              return (
                <li
                  key={stat.label}
                  className="group relative flex min-w-0 flex-col overflow-hidden rounded-lg border border-line bg-card p-2.5 transition hover:border-accent/40 sm:p-4"
                >
                  {/* Linha de destaque no topo */}
                  <span className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-accent/70 via-accent/20 to-transparent" />
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-mono text-2xl leading-none font-bold text-accent sm:text-3xl">{stat.value}</p>
                    <Icon size={16} className="hidden shrink-0 text-faint transition group-hover:text-accent sm:block" />
                  </div>
                  <p className="mt-2.5 font-mono text-[10px] leading-snug tracking-normal text-balance text-muted uppercase [overflow-wrap:anywhere] sm:tracking-wider">
                    <span className="sm:hidden">{stat.short}</span>
                    <span className="hidden sm:inline">{stat.label}</span>
                  </p>
                </li>
              )
            })}
          </ul>
        </Reveal>
      </div>
    </Section>
  )
}
