import { profile } from '../data/profile.js'

// Link do WhatsApp com mensagem pronta (no idioma do visitante).
// Se o visitante já preencheu o formulário, usa nome, assunto e mensagem dele.
export function whatsappUrl(t, form = {}) {
  if (!profile.whatsapp) return ''
  const w = t.contact.whatsappText
  const name = form.name?.trim()
  const topic = form.type?.trim()
  const message = form.message?.trim()

  const lines = [name || topic || message ? w.intro : w.default]
  if (name) lines.push(`${w.name} ${name}.`)
  if (topic) lines.push(`${w.topic}: ${topic}`)
  if (message) lines.push('', message)

  return `${profile.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`
}
