import { useEffect, useState } from 'react'
import { Link, Navigate, Outlet } from 'react-router-dom'
import { supabase } from '../../lib/supabase'

// Gardă UI. Securitatea reală este în RLS (is_admin()) — aici doar UX.
type State = { s: 'loading' } | { s: 'out' } | { s: 'in' } | { s: 'denied'; msg: string }

export default function AdminGuard() {
  const [state, setState] = useState<State>({ s: 'loading' })

  useEffect(() => {
    ;(async () => {
      const { data: sess } = await supabase.auth.getSession()
      const user = sess.session?.user
      if (!user) return setState({ s: 'out' })
      const { data: row, error } = await supabase.from('admins').select('user_id').eq('user_id', user.id).maybeSingle()
      if (error) {
        console.error('[soyu] verificare admin', error)
        return setState({ s: 'denied', msg: `Eroare la citirea tabelei admins: ${error.message}. Ai rulat schema.sql?` })
      }
      if (!row) return setState({ s: 'denied', msg: 'Ești autentificat, dar contul nu este în tabela admins. Rulează în Supabase comanda INSERT INTO admins din README.' })
      setState({ s: 'in' })
    })()
  }, [])

  if (state.s === 'loading') return <p className="container">Se încarcă…</p>
  if (state.s === 'out') return <Navigate to="/admin/login" replace />
  if (state.s === 'denied')
    return (
      <div className="container">
        <p className="err">{state.msg}</p>
        <button onClick={() => supabase.auth.signOut().then(() => location.assign('/admin/login'))}>Ieșire</button>
      </div>
    )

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
