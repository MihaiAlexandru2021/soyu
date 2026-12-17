// SOYU UI kit — componente reutilizabile peste ui/ui.css. Import: `import { Button, Field, ... } from '../ui'`.
import { Link } from 'react-router-dom'
import { Children, isValidElement, useEffect, useId, useRef, useState } from 'react'
import type { ButtonHTMLAttributes, CSSProperties, InputHTMLAttributes, ReactElement, ReactNode, TextareaHTMLAttributes } from 'react'

const cx = (...a: (string | false | undefined)[]) => a.filter(Boolean).join(' ')

/* ---- Icon ---- */
const PATHS = {
  back: 'M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z',
  close: 'M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z',
  warning: 'M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z',
  add: 'M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z',
  chevron: 'M7 10l5 5 5-5z',
  more: 'M12 8a2 2 0 1 0 0-4 2 2 0 0 0 0 4zm0 2a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm0 6a2 2 0 1 0 0 4 2 2 0 0 0 0-4z',
  search: 'M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z',
  upload: 'M9 16h6v-6h4l-7-7-7 7h4v6zm-4 2h14v2H5v-2z',
  check: 'M9 16.17 4.83 12l-1.41 1.41L9 19 21 7l-1.41-1.41z',
}
export function Icon({ name, size = 18 }: { name: keyof typeof PATHS; size?: number }) {
  return (
    <svg className="ui-icon" width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d={PATHS[name]} />
    </svg>
  )
}

/* ---- Button (cu `to` devine link) ---- */
type BtnProps = { variant?: 'primary' | 'secondary' | 'ghost' | 'danger'; size?: 'md' | 'sm'; block?: boolean; icon?: boolean }
const btnCls = ({ variant = 'primary', size = 'md', block, icon }: BtnProps, extra?: string) =>
  cx('ui-btn', variant !== 'primary' && `ui-btn--${variant}`, size === 'sm' && 'ui-btn--sm', block && 'ui-btn--block', icon && 'ui-btn--icon', extra)

export function Button({ variant, size, block, icon, className, type = 'button', ...rest }: BtnProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button type={type} className={btnCls({ variant, size, block, icon }, className)} {...rest} />
}
export function LinkButton({ to, variant, size, block, className, children }: BtnProps & { to: string; className?: string; children: ReactNode }) {
  return <Link to={to} className={btnCls({ variant, size, block }, className)}>{children}</Link>
}

/* ---- Formulare ---- */
export function Field({ label, hint, children, className }: { label?: string; hint?: string; children: ReactNode; className?: string }) {
  return (
    <label className={cx('ui-field', className)}>
      {label && <span className="ui-label">{label}</span>}
      {children}
      {hint && <span className="ui-hint">{hint}</span>}
    </label>
  )
}
export const Input = ({ className, ...p }: InputHTMLAttributes<HTMLInputElement>) => <input className={cx('ui-input', className)} {...p} />
/* Select personalizat (listbox stilizat). API compatibil cu <select>: children = <option value>, onChange(e) cu e.target.value. */
type SelectProps = {
  value?: string
  onChange?: (e: { target: { value: string } }) => void
  children: ReactNode
  className?: string
  style?: CSSProperties
  disabled?: boolean
  'aria-label'?: string
}
export function Select({ value = '', onChange, children, className, style, disabled, ...aria }: SelectProps) {
  const opts = Children.toArray(children).filter(isValidElement).map((el) => {
    const o = el as ReactElement<{ value?: string; children?: ReactNode }>
    const label = Children.toArray(o.props.children).join('')
    return { value: o.props.value !== undefined ? String(o.props.value) : label, label }
  })
  const [open, setOpen] = useState(false)
  const [hi, setHi] = useState(0)
  const root = useRef<HTMLDivElement>(null)
  const listId = useId()
  const sel = opts.findIndex((o) => o.value === value)
  const cur = opts[sel]

  useEffect(() => {
    if (!open) return
    const off = (e: MouseEvent) => { if (!root.current?.contains(e.target as Node)) setOpen(false) }
    document.addEventListener('mousedown', off)
    return () => document.removeEventListener('mousedown', off)
  }, [open])
  useEffect(() => { // ține opțiunea evidențiată în câmpul vizual al listei
    if (open) root.current?.querySelector('[data-hi="true"]')?.scrollIntoView({ block: 'nearest' })
  }, [open, hi])

  const choose = (i: number) => { onChange?.({ target: { value: opts[i].value } }); setOpen(false) }
  const openList = () => { setHi(Math.max(sel, 0)); setOpen(true) }
  function onKey(e: React.KeyboardEvent) {
    if (disabled) return
    if (!open) {
      if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) { e.preventDefault(); openList() }
      return
    }
    if (e.key === 'ArrowDown') { e.preventDefault(); setHi((h) => Math.min(h + 1, opts.length - 1)) }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setHi((h) => Math.max(h - 1, 0)) }
    else if (e.key === 'Home') { e.preventDefault(); setHi(0) }
    else if (e.key === 'End') { e.preventDefault(); setHi(opts.length - 1) }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choose(hi) }
    else if (e.key === 'Escape') { e.preventDefault(); setOpen(false) }
    else if (e.key === 'Tab') setOpen(false)
  }

  return (
    <div ref={root} className={cx('ui-select', className)} style={style}>
      <button type="button" className="ui-select-btn" disabled={disabled} role="combobox" aria-haspopup="listbox"
        aria-expanded={open} aria-controls={listId} onClick={() => (open ? setOpen(false) : openList())} onKeyDown={onKey} {...aria}>
        <span className={cx('ui-select-val', (!cur || cur.value === '') && 'ui-select-ph')}>{cur?.label ?? ''}</span>
        <Icon name="chevron" size={20} />
      </button>
      {open && (
        <ul id={listId} role="listbox" className="ui-select-list">
          {opts.map((o, i) => (
            <li key={o.value + i} role="option" aria-selected={i === sel} data-hi={i === hi}
              className={cx('ui-select-opt', o.value === '' && 'ui-select-ph')}
              onMouseEnter={() => setHi(i)} onMouseDown={(e) => e.preventDefault()}
              onClick={(e) => { e.preventDefault(); choose(i) }}> {/* preventDefault: un <label> părinte (Field) altfel ar re-clica butonul și ar redeschide lista */}
              <span>{o.label}</span>{i === sel && <Icon name="check" size={16} />}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
export const Textarea = ({ className, ...p }: TextareaHTMLAttributes<HTMLTextAreaElement>) => <textarea className={cx('ui-textarea', className)} {...p} />
export function Checkbox({ label, ...p }: { label: ReactNode } & InputHTMLAttributes<HTMLInputElement>) {
  return <label className="ui-check"><input type="checkbox" {...p} />{label}</label>
}
// Alegere fișier în temă: input-ul nativ rămâne în DOM (accesibil, focusabil) dar ascuns; se vede un buton + numele fișierului.
export function FileInput({ label, empty, accept, onFile, name, busy }: { label: string; empty: string; accept?: string; onFile: (f: File) => void; name?: string; busy?: boolean }) {
  return (
    <label className="ui-file">
      <input type="file" accept={accept} disabled={busy} onChange={(e) => { const f = e.target.files?.[0]; if (f) onFile(f); e.target.value = '' }} />
      <span className="ui-btn ui-btn--secondary ui-btn--sm"><Icon name="upload" size={16} />{label}</span>
      <span className="ui-file-name ui-muted">{name || empty}</span>
    </label>
  )
}
// Căutare: câmp cu iconiță + buton de ștergere. Valoarea o ține părintele (filtrare pe client).
export function SearchInput({ value, onChange, placeholder, clearLabel }: { value: string; onChange: (v: string) => void; placeholder: string; clearLabel: string }) {
  return (
    <div className="ui-search" role="search">
      <Icon name="search" size={20} />
      <input className="ui-input" type="search" inputMode="search" enterKeyHint="search" autoComplete="off" value={value} placeholder={placeholder} aria-label={placeholder} onChange={(e) => onChange(e.target.value)} />
      {value && <button type="button" className="ui-search-x" aria-label={clearLabel} onClick={() => onChange('')}><Icon name="close" size={18} /></button>}
    </div>
  )
}
// Potrivire fără diacritice și fără diferență de majuscule (ex. „peste” găsește „Pește”, „сёмга” = „семга”), pe oricâte câmpuri.
const norm = (x: unknown) => String(x ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ё/gi, 'е').toLowerCase()
export const matchesQuery = (q: string, ...fields: unknown[]) => { const n = norm(q).trim(); return !n || fields.some((f) => norm(f).includes(n)) }

export function Group({ legend, children }: { legend: string; children: ReactNode }) {
  return <fieldset className="ui-group"><legend>{legend}</legend>{children}</fieldset>
}

/* ---- Containere / feedback ---- */
export const Card = ({ className, interactive, ...p }: { interactive?: boolean } & React.HTMLAttributes<HTMLDivElement>) =>
  <div className={cx('ui-card', interactive && 'ui-card--interactive', className)} {...p} />

export function Alert({ kind, children }: { kind?: 'error' | 'warn'; children: ReactNode }) {
  return (
    <div className={cx('ui-alert', kind && `ui-alert--${kind}`)} role={kind === 'error' ? 'alert' : undefined}>
      {kind && <Icon name="warning" size={16} />}<div>{children}</div>
    </div>
  )
}
export const Badge = ({ ok, children }: { ok?: boolean; children: ReactNode }) => <span className={cx('ui-badge', ok && 'ui-badge--ok')}>{children}</span>

export function PageHeader({ title, actions }: { title: string; actions?: ReactNode }) {
  return <div className="ui-pagehead"><h2>{title}</h2>{actions && <div className="ui-row">{actions}</div>}</div>
}

/* ---- Tabel: <DataTable head={['Nume', ...]}>…<tr>…</tr></DataTable> ---- */
export function DataTable({ head, children }: { head: ReactNode[]; children: ReactNode }) {
  return (
    <div className="ui-table-wrap">
      <table className="ui-table">
        <thead><tr>{head.map((h, i) => <th key={i}>{h}</th>)}</tr></thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  )
}

/* ---- Antet aplicație (meniu public + admin) ---- */
export function AppHeader({ title, subtitle, right }: { title: string; subtitle?: string; right?: ReactNode }) {
  return (
    <header className="ui-header">
      <div className="ui-brand">
        <img src="/brand/logo-menu.png" alt="SOYU Sushi Bar" />
        <div><h1>{title}</h1>{subtitle && <p>{subtitle}</p>}</div>
      </div>
      {right}
    </header>
  )
}

/* ---- Skeleton: <Skeleton w={120} h={16} /> — dimensiuni în px sau CSS (ex. '60%'). */
export function Skeleton({ w = '100%', h = 16, r, className, style }: { w?: number | string; h?: number | string; r?: number | string; className?: string; style?: CSSProperties }) {
  return <span className={cx('ui-skel', className)} aria-hidden="true" style={{ width: w, height: h, borderRadius: r, ...style }} />
}
