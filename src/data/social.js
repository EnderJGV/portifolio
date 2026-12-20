import { Mail } from 'lucide-react'
import { GithubIcon, LinkedinIcon, WhatsappIcon } from '../components/icons.jsx'
import { whatsappUrl } from '../lib/whatsapp.js'
import { profile } from './profile.js'

// Links sociais no idioma atual; e-mail e WhatsApp só aparecem se estiverem no .env.
// O WhatsApp já abre com uma mensagem padrão.
export function getSocialLinks(t) {
  return [
    { label: 'GitHub', href: profile.github, Icon: GithubIcon },
    { label: 'LinkedIn', href: profile.linkedin, Icon: LinkedinIcon },
    { label: 'E-mail', href: profile.email && `mailto:${profile.email}`, Icon: Mail },
    { label: 'WhatsApp', href: whatsappUrl(t), Icon: WhatsappIcon },
  ].filter((link) => link.href)
}
