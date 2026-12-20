import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { useState } from 'react'
import { profile, projects } from '../data/profile.js'
import { useI18n } from '../i18n/context.js'
import { GithubIcon } from './icons.jsx'
import { ProjectLinks } from './ProjectLinks.jsx'
import ProjectMock from './ProjectMock.jsx'
import ProjectSpotlight from './ProjectSpotlight.jsx'
import { TechChip } from './TechIcon.jsx'
import { Reveal, Section, SectionLabel } from './ui.jsx'

const spotlight = projects.find((p) => p.spotlight)
const others = projects.filter((p) => !p.spotlight)

function ProjectCard({ project, index }) {
  const { t } = useI18n()
  const text = t.projects.items[project.id]

  return (
    <Reveal delay={(index % 3) * 90} as="article" className="card card-hover group flex flex-col overflow-hidden">
      <div className="relative border-b border-line">
        {project.image ? (
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-black">
            <img
              src={project.image}
              alt={text.imageAlt}
              loading="lazy"
              className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-105"
            />
            <span className="absolute bottom-2.5 left-2.5 rounded bg-black/75 px-2 py-0.5 font-mono text-[9px] tracking-wider text-accent uppercase">
              {t.projects.realShot}
            </span>
          </div>
        ) : (
          <ProjectMock type={project.mock} />
        )}
        {project.featured && (
          <span className="absolute top-2.5 right-2.5 rounded border border-accent/50 bg-black/70 px-2 py-0.5 font-mono text-[9px] font-bold tracking-widest text-accent uppercase">
            {t.projects.featured}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="font-mono text-[10px] tracking-wider text-faint uppercase">{t.projects.kinds[project.kind]}</p>
        <div className="mt-1.5 flex items-start justify-between gap-3">
          <h3 className="font-semibold text-ink">{text.title}</h3>
          <ProjectLinks project={project} title={text.title} />
        </div>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{text.desc}</p>

        <ul className="mt-5 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <li key={tag}>
              <TechChip name={tag} />
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  )
}

export default function Projects() {
  const { t } = useI18n()
  const [showAll, setShowAll] = useState(false)
  const visible = showAll ? others : others.filter((p) => p.featured)

  return (
    <Section id="projects">
      <div className="flex items-center justify-between">
        <SectionLabel>{t.projects.label}</SectionLabel>
        <button
          type="button"
          onClick={() => setShowAll((v) => !v)}
          aria-expanded={showAll}
          className="-my-2 inline-flex items-center gap-2 py-2 font-mono text-[11px] font-bold tracking-widest text-accent uppercase transition hover:gap-3"
        >
          {showAll ? t.projects.viewLess : t.projects.viewAll}
          <ArrowRight size={14} className={showAll ? '-rotate-90 transition' : 'transition'} />
        </button>
      </div>

      <div className="mt-8">
        <ProjectSpotlight project={spotlight} />
      </div>

      <div className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} />
        ))}
      </div>

      <div className="mt-8 flex justify-center">
        <a href={profile.githubRepos} target="_blank" rel="noreferrer" className="btn-ghost">
          <GithubIcon size={15} /> {t.projects.github} <ArrowUpRight size={14} />
        </a>
      </div>
    </Section>
  )
}
