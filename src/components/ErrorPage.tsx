import { Link } from 'react-router-dom'
import Backdrop from './Backdrop'
import { Button, LinkButton } from '../ui'
import { useT } from '../lib/i18n'

// Pagină de eroare / 404: aceeași structură neagră + scândurile din stânga ca adminul, fără desene.
// `detail` (mesaj tehnic) se arată doar în dezvoltare; în producție doar în consolă.
export default function ErrorPage({ code, title, text, detail, onRetry }: {
  code?: string; title: string; text: string; detail?: string; onRetry?: () => void
}) {
  const t = useT()
  return (
    <div className="ui-page">
      <Backdrop minimal />
      <main className="ui-main ui-error" role="alert">
        <Link to="/" className="ui-error-brand" aria-label="SOYU">SOYU</Link>
        {code && <p className="ui-error-code" aria-hidden="true">{code}</p>}
        <h1 className="ui-display ui-error-title">{title}</h1>
        <p className="ui-muted">{text}</p>
        {detail && import.meta.env.DEV && <pre className="ui-error-detail">{detail}</pre>}
        <div className="ui-row ui-error-actions">
          <LinkButton to="/">{t.back}</LinkButton>
          {onRetry && <Button variant="ghost" onClick={onRetry}>{t.retry}</Button>}
        </div>
      </main>
    </div>
  )
}

// Variante gata făcute pentru cazurile uzuale
export function NotFoundPage() {
  const t = useT()
  return <ErrorPage code="404" title={t.notFoundTitle} text={t.notFoundText} />
}
export function LoadErrorPage({ detail }: { detail?: string }) {
  const t = useT()
  return <ErrorPage title={t.errorTitle} text={t.errorText} detail={detail} onRetry={() => location.reload()} />
}
