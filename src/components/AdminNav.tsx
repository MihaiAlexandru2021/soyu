import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { useA } from '../lib/admin-i18n'
import { Icon } from '../ui'

// Bara de navigare admin. Apare în admin și în meniul public DOAR dacă ai venit din admin
// (flag în sessionStorage, per tab) și ai sesiune Supabase activă. Doar UX — securitatea rămâne în RLS.
const FLAG = 'soyu_from_admin'

export function signOutAdmin() {
  sessionStorage.removeItem(FLAG)
  return supabase.auth.signOut().then(() => location.assign('/admin/login'))
}

const SECTIONS = [
  { k: 'products', to: '/admin', label: 'navProducts' },
  { k: 'categories', to: '/admin/categories', label: 'navCategories' },
  { k: 'ingredients', to: '/admin/ingredients', label: 'navIngredients' },
  { k: 'allergens', to: '/admin/allergens', label: 'navAllergens' },
] as const

export function AdminNav() {
  const { pathname } = useLocation()
  const a = useA()
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const cur = SECTIONS.find((x) => x.k !== 'products' && pathname.startsWith(x.to))?.k ?? (pathname.startsWith('/admin') ? 'products' : 'menu')
  const tab = (k: string) => ({ className: 'ui-tab', 'aria-selected': cur === k, 'aria-current': cur === k ? ('page' as const) : undefined })
  const curLabel = cur === 'menu' ? a.navMenu : a[SECTIONS.find((x) => x.k === cur)!.label]
  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    if (!open) return
    const off = (e: Event) => { if (!root.current?.contains(e.target as Node)) setOpen(false) }
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('pointerdown', off); document.addEventListener('keydown', esc)
    return () => { document.removeEventListener('pointerdown', off); document.removeEventListener('keydown', esc) }
  }, [open])
  const goMenu = () => sessionStorage.setItem(FLAG, '1')
  return (
    <div className="ui-tabs-bar ui-adminbar">
      {/* desktop / tabletă: file */}
      <nav className="ui-tabs" aria-label={a.navLabel}>
        {SECTIONS.map((x) => <Link key={x.k} to={x.to} {...tab(x.k)}>{a[x.label]}</Link>)}
        <Link to="/" onClick={goMenu} className="ui-tab ui-push" aria-selected={cur === 'menu'}>{a.navMenu}</Link>
        <button type="button" className="ui-tab" onClick={signOutAdmin}>{a.signOut}</button>
      </nav>
      {/* mobil: un singur buton care deschide lista, ca nimic să nu depășească ecranul */}
      <div className="ui-adminnav-m" ref={root}>
        <button type="button" className="ui-adminnav-m-btn" aria-expanded={open} aria-haspopup="true" aria-label={a.navLabel} onClick={() => setOpen(!open)}>
          <span>{a.navLabel} · {curLabel}</span><Icon name="chevron" size={22} />
        </button>
        {open && (
          <div className="ui-adminnav-panel" role="menu">
            {SECTIONS.map((x) => <Link key={x.k} to={x.to} role="menuitem" aria-current={cur === x.k ? 'page' : undefined}>{a[x.label]}</Link>)}
            <hr />
            <Link to="/" role="menuitem" onClick={goMenu}>{a.navMenu}</Link>
            <button type="button" role="menuitem" onClick={signOutAdmin}>{a.signOut}</button>
          </div>
        )}
      </div>
    </div>
  )
}

// Pagini publice: bara se vede doar dacă userul vine din admin.
export function AdminBarIfFromAdmin() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    if (!sessionStorage.getItem(FLAG)) return
    supabase.auth.getSession().then(({ data }) => setShow(!!data.session))
  }, [])
  return show ? <AdminNav /> : null
}
