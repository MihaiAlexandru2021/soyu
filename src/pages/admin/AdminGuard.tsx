import { useEffect, useState } from 'react'
import { Link, Navigate, Outlet } from 'react-router-dom'
import { supabase } from '../../lib/supabase'

// Gardă UI. Securitatea reală este în RLS (is_admin()) — aici doar UX.
export default function AdminGuard() {
  const [state, setState] = useState<'loading' | 'in' | 'out'>('loading')

  useEffect(() => {
    ;(async () => {
      const { data } = await supabase.auth.getUser()
      if (!data.user) return setState('out')
      const { data: row } = await supabase.from('admins').select('user_id').eq('user_id', data.user.id).maybeSingle()
      setState(row ? 'in' : 'out')
    })()
  }, [])

  if (state === 'loading') return <p className="container">Se încarcă…</p>
  if (state === 'out') return <Navigate to="/admin/login" replace />

  return (
    <div className="container">
      <nav className="row">
        <Link to="/admin">Produse</Link>
        <Link to="/admin/lookups">Categorii / Ingrediente</Link>
        <Link to="/">Vezi meniul</Link>
        <button onClick={() => supabase.auth.signOut().then(() => location.assign('/admin/login'))}>Ieșire</button>
      </nav>
      <Outlet />
    </div>
  )
}
