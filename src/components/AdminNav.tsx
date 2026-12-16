import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { useA } from '../lib/admin-i18n'

// Bara de navigare admin. Apare în admin și în meniul public DOAR dacă ai venit din admin
// (flag în sessionStorage, per tab) și ai sesiune Supabase activă. Doar UX — securitatea rămâne în RLS.
const FLAG = 'soyu_from_admin'

export function signOutAdmin() {
  sessionStorage.removeItem(FLAG)
  return supabase.auth.signOut().then(() => location.assign('/admin/login'))
}

export function AdminNav() {
  const { pathname } = useLocation()
  const a = useA()
  const cur = pathname.startsWith('/admin/lookups') ? 'lookups' : pathname.startsWith('/admin') ? 'products' : 'menu'
  const tab = (k: string) => ({ className: 'ui-tab', 'aria-selected': cur === k, 'aria-current': cur === k ? ('page' as const) : undefined })
  return (
    <div className="ui-tabs-bar ui-adminbar">
      <nav className="ui-tabs" aria-label={a.navLabel}>
        <Link to="/admin" {...tab('products')}>{a.navProducts}</Link>
        <Link to="/admin/lookups" {...tab('lookups')}>{a.navLookups}</Link>
        <Link to="/" onClick={() => sessionStorage.setItem(FLAG, '1')} {...tab('menu')}>{a.navMenu}</Link>
        <button type="button" className="ui-tab ui-push" onClick={signOutAdmin}>{a.signOut}</button>
      </nav>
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
