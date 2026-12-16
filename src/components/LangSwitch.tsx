import { LANGS, useLang } from '../lib/i18n'

export default function LangSwitch() {
  const { lang, setLang } = useLang()
  return (
    <div className="langsw" role="group" aria-label="Language">
      {LANGS.map((l) => (
        <button key={l} onClick={() => setLang(l)} aria-pressed={l === lang} className={l === lang ? 'on' : ''}>{l.toUpperCase()}</button>
      ))}
    </div>
  )
}
