import { useCallback, useEffect, useMemo, useState } from 'react'
import { dictionaries, LanguageContext } from './context.js'

// Só guarda o idioma quando o visitante ESCOLHE uma bandeira.
// (Chave nova: ignora valores antigos gravados automaticamente pela versão anterior.)
const STORAGE_KEY = 'portfolio-lang-choice'
const FALLBACK = 'en'

// Idioma do dispositivo: percorre as preferências do navegador (ex.: ['es-VE', 'en-US'])
// e usa a primeira que o site suporta; se nenhuma, inglês.
function detectDeviceLanguage() {
  const prefs = navigator.languages?.length ? navigator.languages : [navigator.language]
  for (const pref of prefs) {
    const code = pref?.slice(0, 2).toLowerCase()
    if (dictionaries[code]) return code
  }
  return FALLBACK
}

function initialLanguage() {
  try {
    const chosen = localStorage.getItem(STORAGE_KEY)
    if (chosen && dictionaries[chosen]) return chosen
  } catch {
    // localStorage indisponível (modo privado antigo): segue com o idioma do dispositivo
  }
  return detectDeviceLanguage()
}

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(initialLanguage)
  const t = dictionaries[lang]

  const setLang = useCallback((code) => {
    setLangState(code)
    try {
      localStorage.setItem(STORAGE_KEY, code)
    } catch {
      // sem persistência, apenas troca nesta visita
    }
  }, [])

  useEffect(() => {
    document.documentElement.lang = t.meta.htmlLang
    document.title = t.meta.title
  }, [t])

  const value = useMemo(() => ({ lang, setLang, t }), [lang, setLang, t])
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}
