import type { Product } from '../lib/types'
import { tr, useLang, useT } from '../lib/i18n'

// Poza preparatului. Dacă produsul e marcat "în curând", afișează în loc un placeholder cu textul tradus
// (static, fără fișier per limbă). Fără poză și fără "în curând" nu randează nimic.
export function DishMedia({ p, className }: { p: Product; className?: string }) {
  const { lang } = useLang()
  const t = useT()
  if (p.coming_soon) {
    return (
      <div className={`sy-soon ${className ?? ''}`} role="img" aria-label={`${tr(p, 'name', lang)} — ${t.comingSoon}`}>
        <span>{t.comingSoon}</span>
      </div>
    )
  }
  return p.image_url ? <img className={className} src={p.image_url} alt={tr(p, 'name', lang)} loading="lazy" /> : null
}
