import { useEffect, useRef } from 'react'
import type { ReactNode } from 'react'

// Bottom sheet generic (aceeași mecanică și aceleași clase ca DishSheet): mâner tras în jos / scrim / Escape închid.
// Înălțimea se adaptează conținutului (max 90% din ecran).
export default function BottomSheet({ title, onClose, children, footer }: { title: string; onClose: () => void; children: ReactNode; footer?: ReactNode }) {
  const sheet = useRef<HTMLDivElement>(null)
  const scrim = useRef<HTMLDivElement>(null)
  const drag = useRef({ y0: 0, t0: 0, dy: 0, on: false })
  const setPos = (dy: number, animate: boolean) => {
    const el = sheet.current, sc = scrim.current
    if (!el || !sc) return
    el.style.transition = animate ? 'transform 220ms cubic-bezier(.2,0,0,1)' : 'none'
    sc.style.transition = animate ? 'opacity 220ms' : 'none'
    el.style.transform = `translateY(${dy}px)`
    sc.style.opacity = String(Math.max(0, 1 - dy / (el.offsetHeight || 1)))
  }
  const onDown = (e: React.PointerEvent) => { e.currentTarget.setPointerCapture(e.pointerId); drag.current = { y0: e.clientY, t0: performance.now(), dy: 0, on: true } }
  const onMove = (e: React.PointerEvent) => { const d = drag.current; if (!d.on) return; d.dy = Math.max(0, e.clientY - d.y0); setPos(d.dy, false) }
  const onUp = () => {
    const d = drag.current
    if (!d.on) return
    d.on = false
    const h = sheet.current?.offsetHeight ?? 400
    const v = d.dy / Math.max(1, performance.now() - d.t0)
    if (d.dy > h * 0.3 || (d.dy > 30 && v > 0.6)) { setPos(h, true); setTimeout(onClose, 200) } else setPos(0, true)
  }
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = prev }
  }, [onClose])
  return (
    <div className="sy-sheet-root" role="dialog" aria-modal="true" aria-label={title}>
      <div ref={scrim} className="sy-scrim" onClick={onClose} />
      <div ref={sheet} className="sy-sheet sy-sheet--auto">
        <div className="sy-grab" onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp}><div className="sy-handle" /></div>
        <div className="sy-sheet-scroll">
          <h2 className="sy-sheet-title">{title}</h2>
          {children}
        </div>
        {footer && <div className="sy-sheet-foot">{footer}</div>}
      </div>
    </div>
  )
}
