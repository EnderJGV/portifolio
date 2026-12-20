import { useRef } from 'react'
import { skills, stack } from '../data/profile.js'
import { useCarousel } from '../hooks/useCarousel.js'
import { useI18n } from '../i18n/context.js'
import CarouselDots from './CarouselDots.jsx'
import { TechChip, TechIconRow } from './TechIcon.jsx'
import { Reveal, Section, SectionLabel } from './ui.jsx'

export default function Skills() {
  const { t } = useI18n()
  const trackRef = useRef(null)
  const { index, goTo } = useCarousel(trackRef, skills.length)

  return (
    <Section id="skills">
      <SectionLabel>{t.skills.label}</SectionLabel>

      {/* Celular: carrossel com swipe (vê-se a ponta do próximo card); a partir de sm: grid */}
      <div
        ref={trackRef}
        className="snap-row -mx-5 mt-8 scroll-px-5 gap-3 px-5 pb-1 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3"
      >
        {skills.map(({ id, icon: Icon, tech }, i) => (
          <Reveal key={id} delay={(i % 3) * 70} className="card card-hover flex w-[80%] flex-col p-5 sm:w-auto">
            <Icon size={24} className="text-accent" strokeWidth={1.6} />
            <h3 className="mt-5 text-sm font-semibold text-ink">{t.skills.items[id].title}</h3>
            <p className="mt-2 flex-1 text-xs leading-relaxed text-muted">{t.skills.items[id].desc}</p>
            <div className="mt-4 border-t border-line pt-4">
              <TechIconRow names={tech} />
            </div>
          </Reveal>
        ))}
      </div>
      <CarouselDots
        count={skills.length}
        index={index}
        onSelect={goTo}
        label={t.skills.label}
        className="mt-3 sm:hidden"
      />

      <Reveal className="mt-10">
        <p className="mb-4 font-mono text-[11px] tracking-widest text-faint uppercase">{t.skills.stackLabel}</p>
        <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]">
          <ul className="flex w-max animate-marquee gap-3 hover:[animation-play-state:paused]">
            {[...stack, ...stack].map((name, i) => (
              <li key={`${name}-${i}`} aria-hidden={i >= stack.length}>
                <TechChip name={name} size="lg" />
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </Section>
  )
}
