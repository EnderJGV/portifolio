// Dados neutros (sem idioma) extraídos do currículo e do GitHub.
// Os textos traduzidos ficam em src/i18n/{pt,es,en}.js, usando os mesmos ids.
import {
  Blocks,
  Code2,
  CreditCard,
  Database,
  Headset,
  LayoutTemplate,
  MonitorCog,
  Server,
  Smartphone,
  Workflow,
  Wrench,
} from 'lucide-react'
import capAccounts from '../assets/img/capitalis/accounts.webp'
import capCard from '../assets/img/capitalis/card.webp'
import capDashboardDark from '../assets/img/capitalis/dashboard-dark.webp'
import capDashboard from '../assets/img/capitalis/dashboard.webp'
import capGoals from '../assets/img/capitalis/goals.webp'
import capMobile from '../assets/img/capitalis/mobile.webp'
import capMovements from '../assets/img/capitalis/movements.webp'
import logoAiko from '../assets/img/empresas/aiko.webp'
import logoCogna from '../assets/img/empresas/cogna.webp'
import logoSalta from '../assets/img/empresas/salta.webp'
import logoTeknisa from '../assets/img/empresas/teknisa.webp'

const GH = 'https://github.com/EnderJGV'
const RAW = 'https://raw.githubusercontent.com/EnderJGV'

export const profile = {
  name: 'Ender Guaina',
  firstName: 'Ender',
  lastName: 'Guaina',
  fullName: 'Ender Josue Guaina Vera',
  // Dados de contato vêm do .env (veja .env.example)
  email: import.meta.env.VITE_CONTACT_EMAIL || '',
  whatsapp: import.meta.env.VITE_WHATSAPP_NUMBER
    ? `https://wa.me/${import.meta.env.VITE_WHATSAPP_NUMBER.replace(/\D/g, '')}`
    : '',
  linkedin: 'https://linkedin.com/in/ender-josue',
  github: GH,
  githubRepos: `${GH}?tab=repositories`,
  cv: '/Curriculo_Ender_Guaina.pdf',
}

export const sections = ['home', 'about', 'skills', 'projects', 'experience', 'education', 'contact']

export const skills = [
  { id: 'frontend', icon: Code2, tech: ['React', 'Next.js', 'Angular', 'TypeScript', 'Tailwind CSS', 'Vite'] },
  { id: 'backend', icon: Server, tech: ['Node.js', '.NET', 'C#', 'Python', 'Django', 'FastAPI', 'Swagger'] },
  { id: 'mobile', icon: Smartphone, tech: ['Kotlin', 'Widevine'] },
  { id: 'database', icon: Database, tech: ['PostgreSQL', 'MySQL', 'SQLite', 'SQLAlchemy', 'Supabase'] },
  { id: 'devops', icon: Workflow, tech: ['Docker', 'Git', 'GitHub Actions', 'n8n', 'pytest'] },
  { id: 'integrations', icon: CreditCard, tech: ['Fiserv', 'Power BI', 'Vercel'] },
]

export const stack = [
  'TypeScript',
  'JavaScript',
  'React',
  'Next.js',
  'Angular',
  'Tailwind CSS',
  'Vite',
  'Node.js',
  '.NET',
  'C#',
  'Python',
  'Django',
  'FastAPI',
  'Kotlin',
  'PostgreSQL',
  'MySQL',
  'SQLite',
  'SQLAlchemy',
  'Supabase',
  'Docker',
  'Git',
  'GitHub Actions',
  'Swagger',
  'pytest',
  'Power BI',
  'n8n',
  'HTML5',
  'CSS',
]

// Projetos pessoais do GitHub (os projetos corporativos ficam na seção Experiência)
export const projects = [
  {
    id: 'capitalis',
    kind: 'personal',
    spotlight: true,
    gallery: [
      { key: 'dashboardDark', src: capDashboardDark },
      { key: 'card', src: capCard },
      { key: 'goals', src: capGoals },
      { key: 'movements', src: capMovements },
      { key: 'accounts', src: capAccounts },
      { key: 'dashboard', src: capDashboard },
    ],
    mobile: capMobile,
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'FastAPI', 'PostgreSQL', 'SQLAlchemy'],
    links: [
      { type: 'demo', href: 'https://capitalis-frontend.vercel.app' },
      { type: 'code', label: 'front', href: `${GH}/capitalis-frontend` },
      { type: 'code', label: 'back', href: `${GH}/capitalis-backend` },
    ],
  },
  {
    id: 'shortener',
    kind: 'personal',
    featured: true,
    image: `${RAW}/url-shorterner/main/docs/tela-escura.png`,
    tags: ['Python', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'React', 'GitHub Actions'],
    links: [{ type: 'code', href: `${GH}/url-shorterner` }],
  },
  {
    id: 'helpmap',
    kind: 'volunteer',
    featured: true,
    mock: 'map',
    tags: ['Next.js', 'TypeScript', 'Supabase', 'n8n', 'i18n'],
    links: [{ type: 'code', href: `${GH}/helpmap-venezuela` }],
  },
  {
    id: 'personApi',
    kind: 'personal',
    featured: true,
    mock: 'api',
    tags: ['.NET', 'C#', 'SQLite', 'Swagger'],
    links: [{ type: 'code', href: `${GH}/person-crud-api` }],
  },
  {
    id: 'bithype',
    kind: 'personal',
    mock: 'crypto',
    tags: ['React', 'Vite', 'Tailwind CSS', 'JavaScript'],
    links: [{ type: 'code', href: `${GH}/BitHype` }],
  },
  {
    id: 'gitfind',
    kind: 'personal',
    image: `${RAW}/GitFind/main/src/assets/preview.png`,
    tags: ['React', 'JavaScript', 'CSS'],
    links: [{ type: 'code', href: `${GH}/GitFind` }],
  },
]

// Logos das empresas (carrossel do hero). ratio = largura/altura do logo recortado;
// height ajusta o equilíbrio visual (logos largos ficam mais baixos).
export const companies = [
  { id: 'teknisa', name: 'Teknisa', logo: logoTeknisa, ratio: 5.09, height: 1.45 },
  { id: 'aiko', name: 'Aiko Digital', logo: logoAiko, ratio: 2.09, height: 2 },
  { id: 'salta', name: 'Grupo Salta Educação', logo: logoSalta, ratio: 1.91, height: 2.35 },
  { id: 'cogna', name: 'Cogna Educação', logo: logoCogna, ratio: 2.8, height: 2 },
]

export const experience = [
  {
    id: 'teknisa',
    company: 'Teknisa Service S.A.',
    icon: LayoutTemplate,
    years: ['2026', null],
    // Dois projetos na Teknisa, cada um com sua stack (textos em i18n: experience.items.teknisa.projects)
    projects: [
      { id: 'faceeye', tech: ['React', 'Tailwind CSS', 'Node.js', 'Django', 'Kotlin', 'Docker', 'Widevine'] },
      { id: 'payment', tech: ['React', 'Tailwind CSS', 'Node.js', 'FastAPI', 'Python', 'Docker', 'Fiserv'] },
    ],
  },
  {
    id: 'aikoDev',
    company: 'Aiko Digital',
    icon: MonitorCog,
    years: ['2026'],
    tech: ['TypeScript', 'Next.js', 'React', 'Tailwind CSS', 'Node.js', 'Power BI'],
  },
  { id: 'aikoSupport', company: 'Aiko Digital', icon: Headset, years: ['2024', '2026'], tech: ['SQL', 'n8n'] },
  { id: 'salta', company: 'Grupo Salta Educação', icon: Wrench, years: ['2024'] },
  { id: 'cogna', company: 'Cogna Educação', icon: Blocks, years: ['2022', '2024'] },
]

export const education = [
  { id: 'postgrad', school: 'PUC Minas', current: true },
  { id: 'ads', school: 'Faculdade Anhanguera' },
  { id: 'technical', school: 'Guerino Casasanta' },
]

export const certifications = [
  { name: 'Developer .NET', issuer: 'DIO', tech: '.NET' },
  { name: 'Developer Backend Python', issuer: 'DIO', tech: 'Python' },
  { name: 'Developer React.js', issuer: 'DIO', tech: 'React' },
  { name: 'JavaScript Algorithms and Data Structures', issuer: 'freeCodeCamp', tech: 'JavaScript' },
  { name: 'Responsive Web Design', issuer: 'freeCodeCamp', tech: 'HTML5' },
]

export const languages = [
  { id: 'es', level: 100 },
  { id: 'pt', level: 100 },
  { id: 'en', level: 60 },
]
