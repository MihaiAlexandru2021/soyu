import { createContext, useContext, useState, type ReactNode } from 'react'

export const LANGS = ['ro', 'en', 'hu'] as const
export type Lang = (typeof LANGS)[number]

const Ctx = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: 'ro', setLang: () => {} })

export function LangProvider({ children }: { children: ReactNode }) {
  const saved = localStorage.getItem('lang') as Lang | null
  const [lang, set] = useState<Lang>(saved && LANGS.includes(saved) ? saved : 'ro')
  const setLang = (l: Lang) => { localStorage.setItem('lang', l); set(l) }
  return <Ctx.Provider value={{ lang, setLang }}>{children}</Ctx.Provider>
}
export const useLang = () => useContext(Ctx)

// Ia câmpul tradus (name / description) din rând; dacă lipsește, cade pe română.
export function tr(row: any, field: string, lang: Lang): string {
  return row?.[`${field}_${lang}`] || row?.[`${field}_ro`] || ''
}

const UI = {
  ro: { ingredients: 'Ingrediente', allergens: 'Alergeni', pcs: 'buc', error: 'Nu am putut încărca meniul.' },
  en: { ingredients: 'Ingredients', allergens: 'Allergens', pcs: 'pcs', error: 'Could not load the menu.' },
  hu: { ingredients: 'Összetevők', allergens: 'Allergének', pcs: 'db', error: 'A menü nem tölthető be.' },
}
export const useT = () => UI[useLang().lang]
