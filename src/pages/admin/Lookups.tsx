import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabase'
import TrInputs from '../../components/TrInputs'
import BottomSheet from '../../components/BottomSheet'
import { Alert, Button, PageHeader, SearchInput, matchesQuery } from '../../ui'
import { useA } from '../../lib/admin-i18n'
import { tr, useLang } from '../../lib/i18n'

type Row = { id: string | number; name_ro: string; name_en: string | null; name_ru: string | null; sort_order?: number }

function Manager({ table, kind }: { table: 'categories' | 'ingredients' | 'allergens'; kind: 'categories' | 'ingredients' | 'allergens' }) {
  const a = useA()
  const { lang } = useLang()
  const [err, setErr] = useState('')
  const [formOpen, setFormOpen] = useState(false) // formularul apare la „Adaugă” (ca la Produs nou) sau la „Editează”
  const [q, setQ] = useState('')
  const [rows, setRows] = useState<Row[]>([])
  const [val, setVal] = useState<Record<string, string>>({ ro: '', en: '', ru: '' })
  const [editId, setEditId] = useState<string | number | null>(null)
  const load = () => (table === 'categories' ? supabase.from(table).select('*').order('sort_order').order('name_ro') : supabase.from(table).select('*').order('name_ro')).then(({ data }) => setRows((data as Row[]) ?? []))
  useEffect(() => { load() }, [])

  const closeForm = () => { setVal({ ro: '', en: '', ru: '' }); setEditId(null); setErr(''); setFormOpen(false) }
  const openNew = () => { setVal({ ro: '', en: '', ru: '' }); setEditId(null); setFormOpen(true) }

  async function save(e: React.FormEvent) {
    e.preventDefault()
    const row = { name_ro: val.ro.trim(), name_en: val.en.trim() || null, name_ru: val.ru.trim() || null }
    setErr('')
    if (!row.name_ro) return setErr(a.nameRequired)
    const norm = (x: string) => x.trim().toLowerCase()
    if (rows.some((r) => r.id !== editId && norm(r.name_ro) === norm(row.name_ro))) return setErr(a.duplicate) // nume unic, fără diferență de majuscule
    const { error } = editId !== null
      ? await supabase.from(table).update(row).eq('id', editId)
      : await supabase.from(table).insert((table === 'categories' ? { ...row, sort_order: Math.max(0, ...rows.map((r) => r.sort_order ?? 0)) + 1 } : row) as any) // categoria nouă: la sfârșit
    if (error) return setErr(error.code === '23505' ? a.duplicate : error.message)
    closeForm(); load()
  }
  async function del(id: string | number) {
    if (editId !== null) return // în timpul editării ștergerea e blocată
    const { error } = await supabase.from(table).delete().eq('id', id)
    if (error) alert(a.inUse)
    load()
  }
  // Ordinea categoriilor în meniu: renumerotează 1..n după mutare.
  async function move(i: number, dir: -1 | 1) {
    const next = [...rows]; const j = i + dir
    if (j < 0 || j >= next.length) return
    ;[next[i], next[j]] = [next[j], next[i]]
    setRows(next.map((r, k) => ({ ...r, sort_order: k + 1 })))
    const changed = next.map((r, k) => ({ r, k: k + 1 })).filter(({ r, k }) => r.sort_order !== k)
    const res = await Promise.all(changed.map(({ r, k }) => supabase.from(table).update({ sort_order: k }).eq('id', r.id)))
    if (res.some((x) => x.error)) alert(res.find((x) => x.error)!.error!.message)
    load()
  }
  function edit(r: Row) {
    setEditId(r.id); setFormOpen(true)
    setVal({ ro: r.name_ro, en: r.name_en ?? '', ru: r.name_ru ?? '' })
  }

  return (
    <section className="ui-stack" key={table}>
      <PageHeader title={a[kind]} actions={<Button onClick={openNew}>{a.add}</Button>} />
      {formOpen && (
        <BottomSheet title={editId !== null ? a.edit : a.add} onClose={closeForm}
          footer={<div className="ui-row ui-sheet-actions"><Button type="submit" form={`${table}-form`}>{a.save}</Button><Button variant="ghost" onClick={closeForm}>{a.cancel}</Button></div>}>
          <form id={`${table}-form`} className="ui-stack" onSubmit={save} noValidate>
            <TrInputs expanded label={a.name} values={val} onChange={(l, v) => setVal({ ...val, [l]: v })} />
            {err && <Alert kind="error">{err}</Alert>}
          </form>
        </BottomSheet>
      )}
      <SearchInput value={q} onChange={setQ} placeholder={a.searchPh} clearLabel={a.clearSearch} />
      <ul className="ui-list">
        {rows.map((r, idx) => ({ r, idx })).filter(({ r }) => matchesQuery(q, r.name_ro, r.name_ru, r.name_en)).map(({ r, idx }) => (
          <li key={r.id}>
            <span><span>{tr(r, 'name', lang)}</span><span className="ui-muted ui-hint ui-langlines">
                <span>RO: {r.name_ro}</span><span>RU: {r.name_ru ?? '—'}</span><span>EN: {r.name_en ?? '—'}</span>
              </span></span>
            <span className="ui-row">
              {table === 'categories' && !q && (
                <>
                  <Button size="sm" variant="ghost" disabled={idx === 0} aria-label={a.moveUp} title={a.moveUp} onClick={() => move(idx, -1)}>↑</Button>
                  <Button size="sm" variant="ghost" disabled={idx === rows.length - 1} aria-label={a.moveDown} title={a.moveDown} onClick={() => move(idx, 1)}>↓</Button>
                </>
              )}
              <Button size="sm" variant="ghost" onClick={() => edit(r)}>{a.edit}</Button>
              <Button size="sm" variant="danger" disabled={editId !== null} title={editId !== null ? a.finishEditing : undefined} onClick={() => del(r.id)} aria-label={a.del}>×</Button>
            </span>
          </li>
        ))}
        {!rows.some((r) => matchesQuery(q, r.name_ro, r.name_ru, r.name_en)) && <li className="ui-muted">{rows.length ? a.noResults : a.listEmpty}</li>}
      </ul>
    </section>
  )
}

export const Categories = () => <Manager table="categories" kind="categories" />
export const Ingredients = () => <Manager table="ingredients" kind="ingredients" />
export const Allergens = () => <Manager table="allergens" kind="allergens" />
