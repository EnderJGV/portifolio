import { getSocialLinks } from '../data/social.js'
import { useI18n } from '../i18n/context.js'

// Barra vertical fixa à esquerda, como no exemplo.
export default function SocialRail() {
  const { t } = useI18n()
  const socialLinks = getSocialLinks(t)
  return (
    <aside className="fixed top-24 left-6 z-40 hidden flex-col items-center gap-5 xl:flex">
      <span className="size-2 rounded-full bg-accent animate-pulse-dot" />
      <span className="h-24 w-px bg-gradient-to-b from-accent to-transparent" />
      {socialLinks.map(({ label, href, Icon }) => (
        <a
          key={label}
          href={href}
          target={href.startsWith('http') ? '_blank' : undefined}
          rel="noreferrer"
          aria-label={label}
          className="text-muted transition hover:-translate-y-0.5 hover:text-accent"
        >
          <Icon size={17} />
        </a>
      ))}
      <span className="h-16 w-px bg-line" />
    </aside>
  )
}
