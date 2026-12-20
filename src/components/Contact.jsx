import { ArrowRight, CircleAlert, CircleCheck, LoaderCircle, Mail, MapPin } from 'lucide-react'
import { useState } from 'react'
import suit from '../assets/img/ender-suit.webp'
import { profile } from '../data/profile.js'
import { useI18n } from '../i18n/context.js'
import { hasEmailService, openMailto, sendMessage } from '../lib/sendMessage.js'
import { whatsappUrl } from '../lib/whatsapp.js'
import { WhatsappIcon } from './icons.jsx'
import { Reveal, Section, SectionLabel } from './ui.jsx'

const emptyForm = { name: '', email: '', type: '', message: '' }

// text-base no celular evita o zoom automático do iOS ao focar o campo (< 16px)
const field =
  'min-h-12 w-full rounded-md border border-line bg-card-2 px-3.5 py-3 text-base text-ink placeholder:text-faint transition outline-none focus:border-accent/60 sm:min-h-0 sm:text-sm'

export default function Contact() {
  const { t, lang } = useI18n()
  const c = t.contact
  const [form, setForm] = useState(emptyForm)
  const [botcheck, setBotcheck] = useState(false)
  // idle | sending | success | error
  const [status, setStatus] = useState('idle')
  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const onSubmit = async (e) => {
    e.preventDefault()
    if (status === 'sending') return
    const fallbackType = c.form.types[0]

    if (!hasEmailService) {
      if (!profile.email) return
      openMailto(form, { fallbackType, greeting: c.form.greeting, from: c.form.from })
      return
    }

    setStatus('sending')
    try {
      await sendMessage(form, { fallbackType, lang, botcheck })
      setStatus('success')
      setForm(emptyForm)
    } catch {
      setStatus('error')
    }
  }

  const info = [
    profile.email && { Icon: Mail, text: profile.email, href: `mailto:${profile.email}` },
    { Icon: MapPin, text: c.location },
    { Icon: CircleCheck, text: c.availability },
  ].filter(Boolean)

  return (
    <Section id="contact">
      <SectionLabel>{c.label}</SectionLabel>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
        <Reveal className="grid gap-8 sm:grid-cols-[180px_1fr] lg:grid-cols-1 xl:grid-cols-[190px_1fr]">
          <div className="corners mx-auto w-40 sm:mx-0 sm:w-full">
            <img
              src={suit}
              alt={c.photoAlt}
              width="900"
              height="1600"
              loading="lazy"
              className="aspect-[3/4] w-full rounded-lg border border-line object-cover object-[50%_6%]"
            />
          </div>

          <div>
            <h3 className="text-2xl font-medium text-ink">{c.title}</h3>
            <p className="mt-3 leading-relaxed text-muted">{c.text}</p>

            <ul className="mt-6 space-y-3">
              {info.map(({ Icon, text, href }) => (
                <li key={text} className="flex items-center gap-3 text-sm">
                  <span className="grid size-9 place-items-center rounded-md border border-line bg-card text-accent">
                    <Icon size={16} />
                  </span>
                  {href ? (
                    <a href={href} className="text-ink transition hover:text-accent">
                      {text}
                    </a>
                  ) : (
                    <span className="text-ink">{text}</span>
                  )}
                </li>
              ))}
            </ul>

            {profile.whatsapp && (
              <div className="mt-6">
                <a
                  href={whatsappUrl(t, form)}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-ghost w-full justify-center border-accent/40 text-accent sm:w-auto"
                >
                  <WhatsappIcon size={16} /> {c.whatsapp}
                </a>
                <p className="mt-2 font-mono text-[10px] text-faint">{c.whatsappHint}</p>
              </div>
            )}
          </div>
        </Reveal>

        <Reveal delay={120}>
          <form
            onSubmit={onSubmit}
            className="card space-y-3 p-5 shadow-[0_0_60px_-30px_rgb(198_255_61/0.35)] sm:p-6"
          >
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="sr-only" htmlFor="c-name">{c.form.name}</label>
              <input
                id="c-name"
                required
                autoComplete="name"
                enterKeyHint="next"
                className={field}
                placeholder={c.form.name}
                value={form.name}
                onChange={update('name')}
              />
              <label className="sr-only" htmlFor="c-email">{c.form.email}</label>
              <input
                id="c-email"
                required
                type="email"
                inputMode="email"
                autoComplete="email"
                autoCapitalize="off"
                enterKeyHint="next"
                className={field}
                placeholder={c.form.email}
                value={form.email}
                onChange={update('email')}
              />
            </div>
            <label className="sr-only" htmlFor="c-type">{c.form.type}</label>
            <select id="c-type" className={`${field} ${form.type ? '' : 'text-faint'}`} value={form.type} onChange={update('type')}>
              <option value="">{c.form.type}</option>
              {c.form.types.map((type) => (
                <option key={type} value={type} className="text-ink">
                  {type}
                </option>
              ))}
            </select>
            <label className="sr-only" htmlFor="c-msg">{c.form.message}</label>
            <textarea
              id="c-msg"
              required
              rows={5}
              className={`${field} resize-none`}
              placeholder={c.form.message}
              value={form.message}
              onChange={update('message')}
            />
            {/* Honeypot anti-spam (invisível para pessoas) */}
            <input
              type="checkbox"
              name="botcheck"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="hidden"
              checked={botcheck}
              onChange={(e) => setBotcheck(e.target.checked)}
            />

            <button
              type="submit"
              disabled={status === 'sending'}
              className="btn-primary w-full justify-center disabled:cursor-wait disabled:opacity-70"
            >
              {status === 'sending' ? (
                <>
                  {c.form.sending} <LoaderCircle size={16} className="animate-spin" />
                </>
              ) : (
                <>
                  {c.form.send} <ArrowRight size={16} />
                </>
              )}
            </button>

            <div aria-live="polite">
              {status === 'success' && (
                <p className="flex items-center justify-center gap-2 rounded-md border border-accent/40 bg-accent/10 px-3 py-2.5 text-sm text-accent">
                  <CircleCheck size={16} /> {c.form.success}
                </p>
              )}
              {status === 'error' && (
                <p className="flex items-start gap-2 rounded-md border border-red-500/40 bg-red-500/10 px-3 py-2.5 text-sm text-red-300">
                  <CircleAlert size={16} className="mt-0.5 shrink-0" />
                  <span>
                    {c.form.error}{' '}
                    {profile.email ? (
                      <a href={`mailto:${profile.email}`} className="underline hover:text-red-200">
                        {profile.email}
                      </a>
                    ) : (
                      'LinkedIn'
                    )}
                  </span>
                </p>
              )}
              {status === 'idle' && (
                <p className="text-center font-mono text-[10px] text-faint">
                  {hasEmailService ? c.form.noteDirect : c.form.note}
                </p>
              )}
            </div>
          </form>
        </Reveal>
      </div>
    </Section>
  )
}
