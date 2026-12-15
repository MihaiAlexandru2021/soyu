import { LANGS, useLang } from '../lib/i18n'

export default function LangSwitch() {
  const { lang, setLang } = useLang()
  return (
    <div className="row" style={{ justifyContent: 'flex-end', gap: 4 }}>
      {LANGS.map((l) => (
        <button key={l} onClick={() => setLang(l)} disabled={l === lang}>{l.toUpperCase()}</button>
      ))}
    </div>
  )
}
