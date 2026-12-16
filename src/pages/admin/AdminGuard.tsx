import { useEffect, useState } from 'react'
import { Navigate, Outlet } from 'react-router-dom'
import { supabase } from '../../lib/supabase'
import { Alert, AppHeader, Button } from '../../ui'
import { AdminNav, signOutAdmin } from '../../components/AdminNav'
import LangSelect from '../../components/LangSelect'
import Backdrop from '../../components/Backdrop'
import { useA } from '../../lib/admin-i18n'

// Gardă UI. Securitatea reală este în RLS (is_admin()) — aici doar UX.
type State = { s: 'loading' } | { s: 'out' } | { s: 'in' } | { s: 'denied'; msg: string; kind: 'error' | 'notAdmin' }

export default function AdminGuard() {
  const [state, setState] = useState<State>({ s: 'loading' })
  const a = useA()

  useEffect(() => {
    ;(async () => {
      const { data: sess } = await supabase.auth.getSession()
      const user = sess.session?.user
      if (!user) return setState({ s: 'out' })
      const { data: row, error } = await supabase.from('admins').select('user_id').eq('user_id', user.id).maybeSingle()
      if (error) {
        console.error('[soyu] verificare admin', error)
        return setState({ s: 'denied', msg: error.message, kind: 'error' })
      }
      if (!row) return setState({ s: 'denied', msg: '', kind: 'notAdmin' })
      setState({ s: 'in' })
    })()
  }, [])

  if (state.s === 'loading') return <><Backdrop minimal /><div className="ui-main"><p className="ui-muted">{a.loading}</p></div></>
  if (state.s === 'out') return <Navigate to="/admin/login" replace />
  if (state.s === 'denied')
    return (
      <div className="ui-page">
        <Backdrop minimal />
        <AppHeader title={a.adminTitle} right={<LangSelect />} />
        <main className="ui-main">
          <Alert kind="error">{state.kind === 'error' ? a.adminsError(state.msg) : a.notAdmin}</Alert>
          <div><Button variant="ghost" onClick={signOutAdmin}>{a.signOut}</Button></div>
        </main>
      </div>
    )

  return (
    <div className="ui-page">
      <Backdrop minimal />
      <AppHeader title={a.adminTitle} subtitle={a.adminSub} right={<LangSelect />} />
      <AdminNav />
      <main className="ui-main"><Outlet /></main>
    </div>
  )
}
