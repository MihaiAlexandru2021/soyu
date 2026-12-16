import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../../lib/supabase'
import { Alert, AppHeader, Button, Card, Field, Input } from '../../ui'
import LangSelect from '../../components/LangSelect'
import Backdrop from '../../components/Backdrop'
import { useA } from '../../lib/admin-i18n'

export default function Login() {
  const nav = useNavigate()
  const a = useA()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [err, setErr] = useState('')

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) { console.error('[soyu] login', error); setErr(error.message) }
    else nav('/admin')
  }

  return (
    <div className="ui-page">
      <Backdrop minimal />
      <AppHeader title={a.adminTitle} subtitle={a.loginSub} right={<LangSelect />} />
      <main className="ui-main">
        <Card className="ui-narrow">
          <form className="ui-stack" onSubmit={submit}>
            <Field label={a.email}><Input type="email" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} required /></Field>
            <Field label={a.password}><Input type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} required /></Field>
            {err && <Alert kind="error">{err}</Alert>}
            <Button type="submit" block>{a.signIn}</Button>
          </form>
        </Card>
      </main>
    </div>
  )
}
