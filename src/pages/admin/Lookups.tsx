import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabase'

function Manager({ table, title }: { table: 'categories' | 'ingredients'; title: string }) {
  const [rows, setRows] = useState<{ id: string; name: string }[]>([])
  const [val, setVal] = useState('')
  const load = () => supabase.from(table).select('id,name').order('name').then(({ data }) => setRows(data ?? []))
  useEffect(() => { load() }, [])
  async function add(e: React.FormEvent) {
    e.preventDefault()
    if (!val.trim()) return
    await supabase.from(table).insert({ name: val.trim() })
    setVal(''); load()
  }
  async function del(id: string) {
    const { error } = await supabase.from(table).delete().eq('id', id)
    if (error) alert('Nu poate fi șters (folosit în produse).')
    load()
  }
  return (
    <section>
      <h2>{title}</h2>
      <form className="row" onSubmit={add}>
        <input value={val} onChange={(e) => setVal(e.target.value)} placeholder="Nume nou" />
        <button>Adaugă</button>
      </form>
      <ul>{rows.map((r) => <li key={r.id}>{r.name} <button onClick={() => del(r.id)}>×</button></li>)}</ul>
    </section>
  )
}

export default function Lookups() {
  return (<><Manager table="categories" title="Categorii" /><Manager table="ingredients" title="Ingrediente" /></>)
}
