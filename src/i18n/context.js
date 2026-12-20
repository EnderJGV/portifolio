import { createContext, useContext } from 'react'
import en from './en.js'
import es from './es.js'
import pt from './pt.js'

export const dictionaries = { pt, es, en }
export const languageCodes = Object.keys(dictionaries)
export const LanguageContext = createContext(null)

export function useI18n() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useI18n must be used inside <LanguageProvider>')
  return ctx
}
