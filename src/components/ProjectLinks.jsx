import { ExternalLink } from 'lucide-react'
import { useI18n } from '../i18n/context.js'
import { GithubIcon } from './icons.jsx'

// Botões "Demo" e "Código" de um projeto.
export function ProjectLinks({ project, title }) {
  const { t } = useI18n()
  return (
    <div className="flex shrink-0 flex-wrap gap-2">
      {project.links.map((link) => (
        <a
          key={link.href}
          href={link.href}
          target="_blank"
          rel="noreferrer"
          aria-label={`${link.type === 'demo' ? t.projects.demo : t.projects.code} ${link.label ?? ''}: ${title}`}
          className={`inline-flex h-10 items-center gap-1.5 rounded-md border px-3 font-mono sm:h-8 sm:px-2.5 text-[10px] font-bold tracking-wider uppercase transition ${
            link.type === 'demo'
              ? 'border-accent/60 text-accent hover:bg-accent hover:text-black'
              : 'border-line text-muted hover:border-accent/60 hover:text-accent'
          }`}
        >
          {link.type === 'demo' ? <ExternalLink size={12} /> : <GithubIcon size={12} />}
          {link.type === 'demo' ? t.projects.demo : (link.label ?? t.projects.code)}
        </a>
      ))}
    </div>
  )
}
