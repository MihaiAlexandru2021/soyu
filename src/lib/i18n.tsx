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
  ro: {
    ingredients: 'Ingrediente principale', allergens: 'Alergeni', pcs: 'buc', g: 'g', ml: 'ml', l: 'L', flavors: 'Gusturi', error: 'Nu am putut încărca meniul.',
    title: 'Meniu', welcome: 'Bine ați venit', subtitle: 'Sushi Bar · Bucătărie Japoneză', all: 'Toate', categories: 'Categorii meniu', langLabel: 'Selectare limbă',
    back: 'Înapoi la meniu', similar: 'Preparate asemănătoare', viewAll: 'Vezi tot meniul', close: 'Închide',
    sheetAllergens: 'Alergeni & detalii alimentare', noAllergens: 'Fără alergeni declarați', contains: 'Alergeni',
    footerLeft: 'SOYU Sushi Bar · Prețurile includ TVA', footerRight: 'Întrebați ospătarul pentru alergii severe',
    notFound: 'Preparatul nu a fost găsit.', empty: 'Niciun preparat în această categorie.', currency: 'lei', loading: 'Se încarcă…', comingSoon: 'În curând…',
    notFoundTitle: 'Pagina nu a fost găsită', notFoundText: 'Adresa nu există sau a fost mutată.', errorTitle: 'Ceva nu a mers bine', errorText: 'Nu am putut încărca meniul. Încearcă din nou în câteva momente.', retry: 'Încearcă din nou',
  },
  en: {
    ingredients: 'Main ingredients', allergens: 'Allergens', pcs: 'pcs', g: 'g', ml: 'ml', l: 'L', flavors: 'Flavors', error: 'Could not load the menu.',
    title: 'Menu', welcome: 'Welcome', subtitle: 'Sushi Bar · Japanese Kitchen', all: 'All', categories: 'Menu categories', langLabel: 'Select language',
    back: 'Back to menu', similar: 'Similar dishes', viewAll: 'View full menu', close: 'Close',
    sheetAllergens: 'Allergens & dietary notes', noAllergens: 'No declared allergens', contains: 'Allergens',
    footerLeft: 'SOYU Sushi Bar · Prices include VAT', footerRight: 'Ask your server for severe allergies',
    notFound: 'Dish not found.', empty: 'No dishes in this category.', currency: 'lei', loading: 'Loading…', comingSoon: 'Coming soon…',
    notFoundTitle: 'Page not found', notFoundText: 'This address does not exist or has moved.', errorTitle: 'Something went wrong', errorText: 'We could not load the menu. Please try again in a moment.', retry: 'Try again',
  },
  ru: {
    ingredients: 'Основные ингредиенты', allergens: 'Аллергены', pcs: 'шт', g: 'г', ml: 'мл', l: 'л', flavors: 'Вкусы', error: 'Не удалось загрузить меню.',
    title: 'Меню', welcome: 'Добро пожаловать', subtitle: 'Суши-бар · Японская кухня', all: 'Все', categories: 'Категории меню', langLabel: 'Выбор языка',
    back: 'Назад в меню', similar: 'Похожие блюда', viewAll: 'Смотреть всё меню', close: 'Закрыть',
    sheetAllergens: 'Аллергены и состав', noAllergens: 'Аллергены не указаны', contains: 'Аллергены',
    footerLeft: 'SOYU Sushi Bar · Цены указаны с НДС', footerRight: 'Уточните у официанта при сильной аллергии',
    notFound: 'Блюдо не найдено.', empty: 'В этой категории нет блюд.', currency: 'лей', loading: 'Загрузка…', comingSoon: 'Скоро…',
    notFoundTitle: 'Страница не найдена', notFoundText: 'Такого адреса не существует, или страница была перемещена.', errorTitle: 'Что-то пошло не так', errorText: 'Не удалось загрузить меню. Попробуйте ещё раз чуть позже.', retry: 'Повторить',
  },
}
export const useT = () => UI[useLang().lang]
