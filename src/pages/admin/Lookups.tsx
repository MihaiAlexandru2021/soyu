import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabase'
import TrInputs from '../../components/TrInputs'

type Row = { id: string; name_ro: string; name_en: string | null; name_ru: string | null }

function Manager({ table, title }: { table: 'categories' | 'ingredients'; title: string }) {
  const [rows, setRows] = useState<Row[]>([])
  const [val, setVal] = useState<Record<string, string>>({ ro: '', en: '', ru: '' })
  const [editId, setEditId] = useState<string | null>(null)
  const load = () => supabase.from(table).select('*').order('name_ro').then(({ data }) => setRows((data as Row[]) ?? []))
  useEffect(() => { load() }, [])

  async function save(e: React.FormEvent) {
    e.preventDefault()
    const row = { name_ro: val.ro.trim(), name_en: val.en.trim() || null, name_ru: val.ru.trim() || null }
    if (!row.name_ro) return
    const { error } = editId
      ? await supabase.from(table).update(row).eq('id', editId)
      : await supabase.from(table).insert(row)
    if (error) return alert(error.message)
    setVal({ ro: '', en: '', ru: '' }); setEditId(null); load()
  }
  async function del(id: string) {
    const { error } = await supabase.from(table).delete().eq('id', id)
    if (error) alert('Nu poate fi șters (folosit în produse).')
    load()
  }
  function edit(r: Row) {
    setEditId(r.id)
    setVal({ ro: r.name_ro, en: r.name_en ?? '', ru: r.name_ru ?? '' })
  }

  return (
    <section>
      <h2>{title}</h2>
      <form onSubmit={save}>
        <TrInputs label="Nume" values={val} onChange={(l, v) => setVal({ ...val, [l]: v })} />
        <button>{editId ? 'Salvează' : 'Adaugă'}</button>
        {editId && <button type="button" onClick={() => { setEditId(null); setVal({ ro: '', en: '', ru: '' }) }}>Anulează</button>}
      </form>
      <ul>
        {rows.map((r) => (
          <li key={r.id}>
            {r.name_ro} / {r.name_en ?? '—'} / {r.name_ru ?? '—'}{' '}
            <button onClick={() => edit(r)}>Editează</button> <button onClick={() => del(r.id)}>×</button>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default function Lookups() {
  return (<><Manager table="categories" title="Categorii" /><Manager table="ingredients" title="Ingrediente" /></>)
}
