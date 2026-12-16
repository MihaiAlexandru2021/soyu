import { LANGS, useLang, useT } from '../lib/i18n'
import { Select } from '../ui'

// Dropdown de limbă (admin). Meniul public folosește LangSwitch (litere), ca în tema SOYU.
export default function LangSelect() {
  const { lang, setLang } = useLang()
  const t = useT()
  return (
    <Select aria-label={t.langLabel} value={lang} onChange={(e) => setLang(e.target.value as typeof lang)}>
      {LANGS.map((l) => <option key={l} value={l}>{l.toUpperCase()}</option>)}
    </Select>
  )
}
