// Ícones de linguagens e tecnologias (simple-icons) + alternativas para as que não existem lá.
import { ChartColumn, CreditCard, Database, Hash, ShieldCheck, Sparkles, Globe } from 'lucide-react'
import {
  siAngular,
  siCss,
  siDjango,
  siDocker,
  siDotnet,
  siFastapi,
  siFlask,
  siGit,
  siGithub,
  siGithubactions,
  siHtml5,
  siJavascript,
  siKotlin,
  siMysql,
  siN8n,
  siNextdotjs,
  siNodedotjs,
  siPostgresql,
  siPython,
  siPytest,
  siReact,
  siSqlalchemy,
  siSqlite,
  siSupabase,
  siSwagger,
  siTailwindcss,
  siTypescript,
  siVercel,
  siVite,
  siWordpress,
} from 'simple-icons'

export const tech = {
  TypeScript: siTypescript,
  JavaScript: siJavascript,
  React: siReact,
  'Next.js': siNextdotjs,
  Angular: siAngular,
  'Tailwind CSS': siTailwindcss,
  Vite: siVite,
  'Node.js': siNodedotjs,
  '.NET': siDotnet,
  '.NET (C#)': siDotnet,
  Python: siPython,
  Django: siDjango,
  FastAPI: siFastapi,
  Flask: siFlask,
  Kotlin: siKotlin,
  PostgreSQL: siPostgresql,
  MySQL: siMysql,
  SQLite: siSqlite,
  SQLAlchemy: siSqlalchemy,
  Supabase: siSupabase,
  Docker: siDocker,
  Git: siGit,
  GitHub: siGithub,
  'GitHub Actions': siGithubactions,
  Swagger: siSwagger,
  'Swagger / OpenAPI': siSwagger,
  pytest: siPytest,
  n8n: siN8n,
  WordPress: siWordpress,
  Vercel: siVercel,
  HTML5: siHtml5,
  CSS: siCss,
  CSS3: siCss,
  // Sem logo no simple-icons: ícone genérico + cor da marca
  'C#': { lucide: Hash, hex: '9B4F96' },
  'Power BI': { lucide: ChartColumn, hex: 'F2C811' },
  Fiserv: { lucide: CreditCard, hex: 'FF6600' },
  Widevine: { lucide: ShieldCheck, hex: 'C6FF3D' },
  SQL: { lucide: Database, hex: 'C6FF3D' },
  IA: { lucide: Sparkles, hex: 'C6FF3D' },
  i18n: { lucide: Globe, hex: 'C6FF3D' },
}

// Marcas com cor muito escura ficam invisíveis no fundo preto: usa o tom claro do tema.
export function techColor(hex) {
  const n = parseInt(hex, 16)
  const r = (n >> 16) & 255
  const g = (n >> 8) & 255
  const b = n & 255
  const luminance = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255
  return luminance < 0.28 ? '#ececec' : `#${hex}`
}
