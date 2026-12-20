import br from 'flag-icons/flags/1x1/br.svg'
import es from 'flag-icons/flags/1x1/es.svg'
import us from 'flag-icons/flags/1x1/us.svg'
import { languageCodes, useI18n } from '../i18n/context.js'

// Bandeira de cada idioma (SVGs reais do pacote flag-icons)
const flags = {
  pt: { src: br, name: 'Português' },
  es: { src: es, name: 'Español' },
  en: { src: us, name: 'English' },
}

// Seletor de idioma com bandeiras em círculo.
export default function LanguageSwitch({ size = 'md', className = '' }) {
  const { lang, setLang, t } = useI18n()
  const big = size === 'lg'

  return (
    <div role="group" aria-label={t.nav.language} className={`flex items-center gap-1 ${className}`}>
      {languageCodes.map((code) => {
        const active = lang === code
        return (
          <button
            key={code}
            type="button"
            onClick={() => setLang(code)}
            aria-pressed={active}
            aria-label={flags[code].name}
            title={flags[code].name}
            className={`group grid place-items-center rounded-full ${big ? 'size-12' : 'size-9 lg:size-8'}`}
          >
            <span
              className={`block overflow-hidden rounded-full transition duration-300 ${
                big ? 'size-9' : 'size-6'
              } ${
                active
                  ? 'scale-110 ring-2 ring-accent ring-offset-2 ring-offset-bg shadow-[0_0_14px_rgb(198_255_61/0.55)]'
                  : 'opacity-55 ring-1 ring-white/15 grayscale-[45%] group-hover:opacity-100 group-hover:grayscale-0'
              }`}
            >
              <img src={flags[code].src} alt="" width="36" height="36" className="size-full object-cover" />
            </span>
          </button>
        )
      })}
    </div>
  )
}
