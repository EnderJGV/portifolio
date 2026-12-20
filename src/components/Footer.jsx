import { ArrowUp } from 'lucide-react'
import { profile, sections } from '../data/profile.js'
import { getSocialLinks } from '../data/social.js'
import { useI18n } from '../i18n/context.js'
import { Logo } from './Navbar.jsx'

const YEAR = new Date().getFullYear()

export default function Footer() {
  const { t } = useI18n()
  const socialLinks = getSocialLinks(t)

  return (
    <footer className="border-t border-line/70 py-8">
      <div className="container-page flex flex-col items-center gap-6 lg:flex-row lg:justify-between">
        <div className="flex items-center gap-4">
          <Logo />
          <p className="text-xs text-muted">
            © {YEAR} {profile.name}. {t.footer.rights}
          </p>
        </div>

        <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2">
          {sections.map((id) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className="font-mono text-[10px] tracking-widest text-muted uppercase transition hover:text-accent"
              >
                {t.nav[id]}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-4">
          {socialLinks.map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel="noreferrer"
              aria-label={label}
              className="text-muted transition hover:text-accent"
            >
              <Icon size={16} />
            </a>
          ))}
          <a
            href="#home"
            aria-label={t.footer.top}
            className="ml-2 grid size-9 place-items-center rounded-md border border-line text-ink transition hover:border-accent hover:text-accent"
          >
            <ArrowUp size={16} />
          </a>
        </div>
      </div>
    </footer>
  )
}
