import { useT } from '../lib/i18n'
import LangSwitch from './LangSwitch'

// Antetul meniului public: comutator limbă + wordmark SOYU + script. `compact` = fără script (pagina de produs).
export default function Hero({ compact }: { compact?: boolean }) {
  const t = useT()
  return (
    <header className={compact ? 'hero hero--compact' : 'hero'}>
      <LangSwitch />
      <h1 className="wordmark">SOYU</h1>
      <div className="wm-sub"><span />RESTAURANT<span /></div>
      {!compact && <p className="script">{t.welcome}</p>}
    </header>
  )
}

export function MenuFooter() {
  const t = useT()
  return (
    <footer className="sy-footer">
      <p>{t.footerLeft}</p>
      <p>{t.footerRight}</p>
    </footer>
  )
}
