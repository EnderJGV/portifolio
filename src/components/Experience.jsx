import { ChevronDown } from 'lucide-react'
import { useState } from 'react'
import field from '../assets/img/ender-field.webp'
import office from '../assets/img/ender-office.webp'
import setup from '../assets/img/ender-setup.webp'
import { experience } from '../data/profile.js'
import { useI18n } from '../i18n/context.js'
import { TechChip } from './TechIcon.jsx'
import { Reveal, Section, SectionLabel } from './ui.jsx'

// Galeria de bastidores: em campo (alta, ocupa 2 linhas), dia a dia e home office.
const gallery = [
  { key: 'field', src: field, alt: (e) => e.fieldAlt, className: 'row-span-2 aspect-[9/16]', position: 'object-[55%_30%]' },
  { key: 'office', src: office, alt: (e) => e.photoAlt, className: '', position: 'object-[75%_35%]' },
  { key: 'setup', src: setup, alt: (e) => e.photoAlt2, className: '', position: 'object-[72%_45%]' },
]

function yearsLabel(years, present) {
  if (years.length === 1) return years[0]
  return `${years[0]} — ${years[1] ?? present}`
}

function TimelineItem({ job, isFirst, isLast, index }) {
  const { t } = useI18n()
  const [open, setOpen] = useState(false)
  const text = t.experience.items[job.id]
  const Icon = job.icon

  return (
    <Reveal
      as="li"
      delay={index * 70}
      className="relative grid grid-cols-[18px_minmax(0,1fr)] gap-4 sm:grid-cols-[110px_18px_minmax(0,1fr)] sm:gap-5"
    >
      <p className="hidden pt-4 text-right font-mono text-[11px] text-accent sm:block">
        {yearsLabel(job.years, t.experience.present)}
      </p>

      {/* Linha do tempo */}
      <div className="relative flex justify-center">
        <span
          className={`absolute w-px bg-accent/40 ${isFirst ? 'top-5' : 'top-0'} ${isLast ? 'h-5' : 'bottom-0'}`}
        />
        <span
          className={`relative mt-4 size-3 rounded-full border-2 border-accent ${
            isFirst ? 'bg-accent animate-pulse-dot' : 'bg-bg'
          }`}
        />
      </div>

      <div className="card mb-4 p-4 sm:p-5">
        <div className="flex gap-4">
          <span className="hidden size-10 shrink-0 place-items-center rounded-md border border-line bg-card-2 text-ink sm:grid">
            <Icon size={18} strokeWidth={1.6} />
          </span>
          <div className="min-w-0 flex-1">
            <p className="font-mono text-[11px] text-accent sm:hidden">
              {yearsLabel(job.years, t.experience.present)}
            </p>
            <h3 className="font-semibold text-ink">{text.role}</h3>
            <p className="text-sm text-muted">
              {job.company} · <span className="font-mono text-xs">{text.period}</span>
            </p>
            <p className="mt-2 text-sm leading-relaxed text-ink/75">{text.summary}</p>

            {job.tech && (
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {job.tech.map((name) => (
                  <li key={name}>
                    <TechChip name={name} />
                  </li>
                ))}
              </ul>
            )}

            {/* Projetos dentro do cargo (ex.: Teknisa: Face Eye + Pagamento Mesa e Comanda) */}
            {job.projects && (
              <div className="mt-5 space-y-5">
                {job.projects.map((p) => {
                  const pt = text.projects[p.id]
                  return (
                    <div key={p.id} className="border-l-2 border-accent/50 pl-3 sm:pl-4">
                      <h4 className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                        <span className="font-semibold text-ink">{pt.name}</span>
                        {pt.period && <span className="font-mono text-[11px] text-faint">{pt.period}</span>}
                      </h4>
                      <ul className="mt-2 space-y-1.5">
                        {pt.bullets.map((b) => (
                          <li key={b} className="flex gap-2 text-sm text-muted">
                            <span className="mt-2 size-1 shrink-0 rounded-full bg-accent" />
                            {b}
                          </li>
                        ))}
                      </ul>
                      <ul className="mt-3 flex flex-wrap gap-1.5">
                        {p.tech.map((name) => (
                          <li key={name}>
                            <TechChip name={name} />
                          </li>
                        ))}
                      </ul>
                    </div>
                  )
                })}
              </div>
            )}

            {open && text.bullets && (
              <ul className="mt-3 space-y-1.5 border-t border-line pt-3">
                {text.bullets.map((b) => (
                  <li key={b} className="flex gap-2 text-sm text-muted">
                    <span className="mt-2 size-1 shrink-0 rounded-full bg-accent" />
                    {b}
                  </li>
                ))}
              </ul>
            )}

            {text.bullets && (
              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                className="mt-1 -mb-2 inline-flex items-center gap-1 py-2 font-mono text-[10px] font-bold tracking-widest text-accent uppercase"
              >
                {open ? t.experience.less : t.experience.more}
                <ChevronDown size={13} className={`transition ${open ? 'rotate-180' : ''}`} />
              </button>
            )}
          </div>
        </div>
      </div>
    </Reveal>
  )
}

export default function Experience() {
  const { t } = useI18n()
  const e = t.experience

  return (
    <Section id="experience">
      <SectionLabel>{e.label}</SectionLabel>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_320px]">
        <ol>
          {experience.map((job, i) => (
            <TimelineItem
              key={job.id}
              job={job}
              index={i}
              isFirst={i === 0}
              isLast={i === experience.length - 1}
            />
          ))}
        </ol>

        {/* Fotos com headset: do suporte N2 ao desenvolvimento */}
        <Reveal as="aside" delay={150} className="lg:sticky lg:top-24 lg:self-start">
          <div className="corners mx-auto grid grid-cols-2 grid-rows-2 gap-2 sm:max-w-sm">
            {gallery.map((photo) => (
              <figure
                key={photo.key}
                className={`group relative overflow-hidden rounded-lg border border-line ${photo.className}`}
              >
                <img
                  src={photo.src}
                  alt={photo.alt(e)}
                  loading="lazy"
                  className={`h-full w-full object-cover transition duration-700 group-hover:scale-105 ${photo.position}`}
                />
                <figcaption className="absolute bottom-2 left-2 rounded bg-black/70 px-1.5 py-0.5 font-mono text-[9px] tracking-wider text-accent uppercase">
                  {e.gallery[photo.key]}
                </figcaption>
              </figure>
            ))}
          </div>
          <h3 className="mt-4 font-mono text-sm font-bold text-ink">
            <span className="text-accent">&gt;</span> {e.photoTitle}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">{e.photoText}</p>
        </Reveal>
      </div>
    </Section>
  )
}
