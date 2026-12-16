import { createContext, useContext, useState, type ReactNode } from 'react'

export const LANGS = ['ro', 'ru', 'en'] as const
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
  ro: { ingredients: 'Ingrediente', allergens: 'Alergeni', pcs: 'buc', welcome: 'Bine ați venit', menu: 'Meniu', error: 'Nu am putut încărca meniul.' },
  en: { ingredients: 'Ingredients', allergens: 'Allergens', pcs: 'pcs', welcome: 'Welcome', menu: 'Menu', error: 'Could not load the menu.' },
  ru: { ingredients: 'Состав', allergens: 'Аллергены', pcs: 'шт', welcome: 'Добро пожаловать', menu: 'Меню', error: 'Не удалось загрузить меню.' },
}
export const useT = () => UI[useLang().lang]
