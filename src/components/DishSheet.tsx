import { useEffect } from 'react'
import type { Product } from '../lib/types'
import { tr, useLang, useT } from '../lib/i18n'
import { dishView, fmtPrice, portionText } from '../lib/dish'
import DishDetails from './DishDetails'
import { Button } from '../ui'

// Bottom sheet cu detaliile preparatului (mobil / tabletă).
export default function DishSheet({ p, variantId, onClose }: { p: Product; variantId?: string; onClose: () => void }) {
  const { lang } = useLang()
  const t = useT()
  const { price, pieces, grams } = dishView(p, variantId)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = prev }
  }, [onClose])

  const desc = tr(p, 'description', lang)
  return (
    <div className="sy-sheet-root" role="dialog" aria-modal="true" aria-labelledby="sy-sheet-title">
      <div className="sy-scrim" onClick={onClose} />
      <div className="sy-sheet">
        <div className="sy-handle" />
        <div className="sy-sheet-scroll">
          {p.image_url && <img className="sy-sheet-img" src={p.image_url} alt={tr(p, 'name', lang)} />}
          <div className="sy-block-plain">
            <div className="sy-line">
              <h2 id="sy-sheet-title" className="sy-sheet-title">{tr(p, 'name', lang)}</h2>
              <span className="sy-price">{fmtPrice(price, t.currency)}</span>
            </div>
            {portionText(pieces, grams, t.pcs) && <span className="sy-meta">{portionText(pieces, grams, t.pcs)}</span>}
            {desc && <p className="sy-desc">{desc}</p>}
          </div>
          <DishDetails p={p} />
        </div>
        <div className="sy-sheet-foot"><Button block onClick={onClose}>{t.back}</Button></div>
      </div>
    </div>
  )
}
