import { LANGS, useLang, useT } from '../lib/i18n'
import { AppHeader, Select } from '../ui'

export function LangSelect() {
  const { lang, setLang } = useLang()
  const t = useT()
  return (
    <Select aria-label={t.langLabel} value={lang} onChange={(e) => setLang(e.target.value as typeof lang)}>
      {LANGS.map((l) => <option key={l} value={l}>{l.toUpperCase()}</option>)}
    </Select>
  )
}

export default function MenuHeader() {
  const t = useT()
  return <AppHeader title={t.title} subtitle={t.subtitle} right={<LangSelect />} />
}

export function MenuFooter() {
  const t = useT()
  return (
    <footer className="ui-footer">
      <p>{t.footerLeft}</p>
      <p>{t.footerRight}</p>
    </footer>
  )
}
