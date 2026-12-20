import { Award, GraduationCap, Languages } from 'lucide-react'
import lab from '../assets/img/team-lab.webp'
import { certifications, education, languages } from '../data/profile.js'
import { useI18n } from '../i18n/context.js'
import { TechIcon } from './TechIcon.jsx'
import { Reveal, Section, SectionLabel } from './ui.jsx'

// Substitui a seção "Testimonials" do exemplo: formação, certificações e idiomas.
export default function Education() {
  const { t } = useI18n()
  const ed = t.education

  return (
    <Section id="education">
      <SectionLabel>{ed.label}</SectionLabel>

      <Reveal className="relative mt-8 overflow-hidden rounded-xl border border-line">
        <img
          src={lab}
          alt={ed.photoAlt}
          width="1920"
          height="1080"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover object-[50%_60%]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-bg via-bg/85 to-bg/40" />
        <div className="absolute inset-0 bg-accent/5 mix-blend-overlay" />
        <div className="relative max-w-xl px-5 py-10 sm:px-10 sm:py-20">
          <h3 className="text-xl font-medium text-ink sm:text-3xl">{ed.title}</h3>
          <p className="mt-4 leading-relaxed text-muted">{ed.text}</p>
        </div>
      </Reveal>

      <div className="mt-5 grid gap-5 md:grid-cols-3">
        {education.map((item, i) => (
          <Reveal key={item.id} delay={i * 90} className="card card-hover p-5">
            <div className="flex items-start justify-between gap-3">
              <GraduationCap size={22} className="text-accent" strokeWidth={1.6} />
              {item.current && (
                <span className="rounded border border-accent/50 px-2 py-0.5 font-mono text-[9px] font-bold tracking-widest text-accent uppercase">
                  {ed.current}
                </span>
              )}
            </div>
            <h4 className="mt-4 leading-snug font-semibold text-ink">{ed.items[item.id].title}</h4>
            <p className="mt-1 text-sm text-muted">{item.school}</p>
            <p className="mt-3 font-mono text-[11px] text-faint">{ed.items[item.id].period}</p>
          </Reveal>
        ))}
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-[1.6fr_1fr]">
        <Reveal className="card p-5">
          <p className="flex items-center gap-2 font-mono text-[11px] font-bold tracking-widest text-ink uppercase">
            <Award size={15} className="text-accent" /> {ed.certsLabel}
          </p>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {certifications.map((c) => (
              <li
                key={c.name}
                className="flex items-center gap-3 rounded-md border border-line bg-card-2 px-3 py-2.5"
              >
                <TechIcon name={c.tech} size={16} />
                <span className="flex-1 text-sm text-ink/90">{c.name}</span>
                <span className="shrink-0 font-mono text-[10px] text-accent">{c.issuer}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={100} className="card p-5">
          <p className="flex items-center gap-2 font-mono text-[11px] font-bold tracking-widest text-ink uppercase">
            <Languages size={15} className="text-accent" /> {ed.langsLabel}
          </p>
          <ul className="mt-4 space-y-4">
            {languages.map((l) => (
              <li key={l.id}>
                <div className="flex justify-between text-sm">
                  <span className="text-ink">{ed.languages[l.id].name}</span>
                  <span className="font-mono text-[11px] text-muted">{ed.languages[l.id].level}</span>
                </div>
                <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-line">
                  <div
                    className="h-full rounded-full bg-accent shadow-[0_0_10px_rgb(198_255_61/0.6)]"
                    style={{ width: `${l.level}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  )
}
