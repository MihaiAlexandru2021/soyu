import { useEffect, useRef } from 'react'
import { DishMedia } from './DishMedia'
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
  const sheet = useRef<HTMLDivElement>(null)
  const scrim = useRef<HTMLDivElement>(null)
  const drag = useRef({ y0: 0, t0: 0, dy: 0, on: false })

  // Tragi de mâner în jos: foaia urmărește degetul treptat; la eliberare se închide (tras mult sau fling) sau revine.
  const setPos = (dy: number, animate: boolean) => {
    const el = sheet.current, sc = scrim.current
    if (!el || !sc) return
    el.style.transition = animate ? 'transform 220ms cubic-bezier(.2,0,0,1)' : 'none'
    sc.style.transition = animate ? 'opacity 220ms' : 'none'
    el.style.transform = `translateY(${dy}px)`
    sc.style.opacity = String(Math.max(0, 1 - dy / (el.offsetHeight || 1)))
  }
  const onDown = (e: React.PointerEvent) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    drag.current = { y0: e.clientY, t0: performance.now(), dy: 0, on: true }
  }
  const onMove = (e: React.PointerEvent) => {
    const d = drag.current
    if (!d.on) return
    d.dy = Math.max(0, e.clientY - d.y0)
    setPos(d.dy, false)
  }
  const onUp = () => {
    const d = drag.current
    if (!d.on) return
    d.on = false
    const h = sheet.current?.offsetHeight ?? 600
    const v = d.dy / Math.max(1, performance.now() - d.t0) // px/ms
    if (d.dy > h * 0.3 || (d.dy > 30 && v > 0.6)) { setPos(h, true); setTimeout(onClose, 200) }
    else setPos(0, true)
  }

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
      <div ref={scrim} className="sy-scrim" onClick={onClose} />
      <div ref={sheet} className="sy-sheet">
        <div className="sy-grab" onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp}>
          <div className="sy-handle" />
        </div>
        <div className="sy-sheet-scroll">
          <DishMedia p={p} className="sy-sheet-img" />
          <div className="sy-block-plain">
            <div className="sy-line">
              <h2 id="sy-sheet-title" className="sy-sheet-title">{tr(p, 'name', lang)}</h2>
              <span className="sy-price">{fmtPrice(price, t.currency)}</span>
            </div>
            {portionText(pieces, grams, t.pcs, t[p.unit ?? 'g']) && <span className="sy-meta">{portionText(pieces, grams, t.pcs, t[p.unit ?? 'g'])}</span>}
            {desc && <p className="sy-desc">{desc}</p>}
          </div>
          <DishDetails p={p} />
        </div>
        <div className="sy-sheet-foot"><Button block onClick={onClose}>{t.back}</Button></div>
      </div>
    </div>
  )
}
