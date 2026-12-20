import { Check, ChevronLeft, ChevronRight } from 'lucide-react'
import { useRef, useState } from 'react'
import { useCarousel } from '../hooks/useCarousel.js'
import { useI18n } from '../i18n/context.js'
import CarouselDots from './CarouselDots.jsx'
import { ProjectLinks } from './ProjectLinks.jsx'
import { TechChip } from './TechIcon.jsx'
import { Reveal } from './ui.jsx'

// Galeria do celular (< sm): slides com swipe, contador e pontos.
function MobileGallery({ project, text }) {
  const { t } = useI18n()
  const trackRef = useRef(null)
  const slides = [
    { key: 'mobile', src: project.mobile, caption: text.mobileAlt, phone: true },
    ...project.gallery.map((shot) => ({ key: shot.key, src: shot.src, caption: text.shots[shot.key] })),
  ]
  const { index, goTo } = useCarousel(trackRef, slides.length)

  return (
    <div className="border-b border-line bg-black px-4 pt-4 pb-2 sm:hidden">
      <div className="relative overflow-hidden rounded-lg border border-line">
        <div ref={trackRef} className="snap-row" aria-label={text.title}>
          {slides.map((slide, i) => (
            <figure
              key={slide.key}
              aria-label={`${t.projects.slide} ${i + 1} / ${slides.length}`}
              className="relative aspect-[16/10] w-full overflow-hidden bg-[#0b0f0d]"
            >
              {slide.phone ? (
                <>
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_60%,rgb(198_255_61/0.18),transparent_65%)]" />
                  <img
                    src={slide.src}
                    alt={slide.caption}
                    loading="lazy"
                    className="relative mx-auto h-full w-auto rounded-lg border-2 border-[#1a1a1a] object-contain py-2"
                  />
                </>
              ) : (
                <img src={slide.src} alt={slide.caption} loading="lazy" className="h-full w-full object-cover object-top" />
              )}
              <figcaption className="absolute bottom-2 left-2 rounded bg-black/75 px-2 py-0.5 font-mono text-[10px] tracking-wider text-accent">
                {slide.caption}
              </figcaption>
            </figure>
          ))}
        </div>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-2 right-2 rounded-full bg-black/75 px-2 py-0.5 font-mono text-[10px] text-ink"
        >
          {index + 1}/{slides.length}
        </span>
      </div>
      <CarouselDots count={slides.length} index={index} onSelect={goTo} label={text.title} className="mt-2" />
    </div>
  )
}

// Card largo com galeria de capturas reais (usado no Capitalis).
export default function ProjectSpotlight({ project }) {
  const { t } = useI18n()
  const text = t.projects.items[project.id]
  const [index, setIndex] = useState(0)
  const shots = project.gallery
  const current = shots[index]
  const go = (step) => setIndex((i) => (i + step + shots.length) % shots.length)

  return (
    <Reveal as="article" className="card overflow-hidden lg:grid lg:grid-cols-[1.45fr_1fr]">
      {/* Galeria no celular: swipe, com a captura mobile como primeiro slide */}
      <MobileGallery project={project} text={text} />

      {/* Galeria a partir de sm */}
      <div className="relative hidden border-b border-line bg-black p-4 sm:block sm:p-6 lg:border-r lg:border-b-0">
        <div className="group relative overflow-hidden rounded-lg border border-line shadow-[0_30px_60px_-30px_rgb(0_0_0/0.9)]">
          <div className="flex items-center gap-1.5 border-b border-white/5 bg-[#111] px-3 py-2">
            <span className="size-1.5 rounded-full bg-white/25" />
            <span className="size-1.5 rounded-full bg-white/25" />
            <span className="size-1.5 rounded-full bg-white/25" />
            <span className="ml-2 font-mono text-[10px] text-muted">capitalis-frontend.vercel.app</span>
          </div>
          <img
            key={current.key}
            src={current.src}
            alt={text.shots[current.key]}
            width="1440"
            height="900"
            loading="lazy"
            className="aspect-[16/10] w-full object-cover object-top"
          />
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label={t.projects.prev}
            className="absolute top-1/2 left-2 grid size-9 -translate-y-1/2 place-items-center rounded-full border border-line bg-black/70 text-ink opacity-0 transition group-hover:opacity-100 hover:text-accent focus-visible:opacity-100 [@media(hover:none)]:opacity-100"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label={t.projects.next}
            className="absolute top-1/2 right-2 grid size-9 -translate-y-1/2 place-items-center rounded-full border border-line bg-black/70 text-ink opacity-0 transition group-hover:opacity-100 hover:text-accent focus-visible:opacity-100 [@media(hover:none)]:opacity-100"
          >
            <ChevronRight size={18} />
          </button>
          <span className="absolute bottom-2.5 left-2.5 rounded bg-black/75 px-2 py-0.5 font-mono text-[10px] tracking-wider text-accent">
            {text.shots[current.key]}
          </span>
        </div>

        {/* Celular sobreposto */}
        <img
          src={project.mobile}
          alt={text.mobileAlt}
          width="420"
          height="909"
          loading="lazy"
          className="absolute right-2 bottom-16 hidden w-[17%] rounded-xl border-4 border-[#1a1a1a] shadow-[0_20px_50px_-10px_rgb(0_0_0/0.9)] sm:block lg:right-3"
        />

        {/* Miniaturas */}
        <div className="mt-4 grid grid-cols-6 gap-2">
          {shots.map((shot, i) => (
            <button
              key={shot.key}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={text.shots[shot.key]}
              aria-current={i === index}
              className={`overflow-hidden rounded border transition ${
                i === index ? 'border-accent shadow-[0_0_14px_-4px_rgb(198_255_61/0.7)]' : 'border-line opacity-55 hover:opacity-100'
              }`}
            >
              <img src={shot.src} alt="" loading="lazy" className="aspect-[16/10] w-full object-cover object-top" />
            </button>
          ))}
        </div>
      </div>

      {/* Texto */}
      <div className="flex flex-col p-5 sm:p-8">
        <p className="flex items-center gap-2 font-mono text-[10px] font-bold tracking-widest text-accent uppercase">
          <span className="size-1.5 rounded-full bg-accent animate-pulse-dot" /> {text.spotlight}
        </p>
        <div className="mt-3 flex items-start justify-between gap-3">
          <h3 className="text-2xl font-semibold text-ink">{text.title}</h3>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-muted">{text.desc}</p>

        <ul className="mt-5 space-y-2">
          {text.highlights.map((h) => (
            <li key={h} className="flex gap-2.5 text-sm text-ink/85">
              <Check size={16} className="mt-0.5 shrink-0 text-accent" />
              {h}
            </li>
          ))}
        </ul>

        <ul className="mt-6 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <li key={tag}>
              <TechChip name={tag} />
            </li>
          ))}
        </ul>

        <div className="mt-6 border-t border-line pt-5 lg:mt-auto">
          <ProjectLinks project={project} title={text.title} />
        </div>
      </div>
    </Reveal>
  )
}
