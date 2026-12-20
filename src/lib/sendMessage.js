// Envio do formulário de contato.
// Com VITE_WEB3FORMS_KEY definida, a mensagem vai pelo Web3Forms direto para o e-mail
// cadastrado na chave (sem backend). Sem a chave, abre o app de e-mail do visitante (mailto).
import { profile } from '../data/profile.js'

const ENDPOINT = 'https://api.web3forms.com/submit'
const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_KEY

export const hasEmailService = Boolean(ACCESS_KEY)

function buildSubject({ name, type }, fallbackType) {
  return `[Portfólio] ${type || fallbackType} — ${name}`
}

export async function sendMessage(form, { fallbackType, lang, botcheck }) {
  const subject = buildSubject(form, fallbackType)

  const response = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      access_key: ACCESS_KEY,
      subject,
      from_name: `Portfólio — ${form.name}`,
      // O "Responder" do seu e-mail vai direto para quem escreveu
      replyto: form.email,
      name: form.name,
      email: form.email,
      assunto: form.type || fallbackType,
      idioma: lang.toUpperCase(),
      message: form.message,
      // Honeypot anti-spam: bots preenchem, pessoas não veem o campo
      botcheck,
    }),
  })

  const data = await response.json().catch(() => ({}))
  if (!response.ok || !data.success) {
    throw new Error(data.message || `HTTP ${response.status}`)
  }
  return data
}

export function openMailto(form, { fallbackType, greeting, from }) {
  const subject = buildSubject(form, fallbackType)
  const body = `${greeting}\n\n${form.message}\n\n— ${from}: ${form.name} <${form.email}>`
  window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}
