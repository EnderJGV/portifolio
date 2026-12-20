import { companies } from '../data/profile.js'
import { useI18n } from '../i18n/context.js'

// Escala dos logos neste bloco compacto (as alturas em profile.js são a referência "cheia").
const SCALE = 0.75

// Logo como "máscara": a forma do logo pintada em branco (lima no hover).
// Assim logos de cores diferentes (texto preto, branco, verde) ficam uniformes no fundo escuro.
function Logo({ company }) {
  const style = {
    height: `${company.height * SCALE}rem`,
    aspectRatio: company.ratio,
    maskImage: `url(${company.logo})`,
    WebkitMaskImage: `url(${company.logo})`,
    maskSize: 'contain',
    WebkitMaskSize: 'contain',
    maskRepeat: 'no-repeat',
    WebkitMaskRepeat: 'no-repeat',
    maskPosition: 'center',
    WebkitMaskPosition: 'center',
  }
  return (
    <li title={company.name}>
      <span
        role="img"
        aria-label={company.name}
        style={style}
        className="block bg-ink transition duration-300 hover:bg-accent"
      />
    </li>
  )
}

// Logos das empresas onde trabalhei: pequenos, agrupados à direita, abaixo do card de código.
export default function CompaniesStrip() {
  const { t } = useI18n()

  return (
    <div className="mt-6 flex flex-col items-end gap-3">
      <p className="font-mono text-[11px] font-bold tracking-widest text-accent uppercase">
        <span className="text-accent/60">//</span> {t.hero.companies}
      </p>
      <ul className="flex flex-wrap items-center justify-end gap-x-7 gap-y-3">
        {companies.map((company) => (
          <Logo key={company.id} company={company} />
        ))}
      </ul>
    </div>
  )
}
