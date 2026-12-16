import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../../lib/supabase'
import type { Product } from '../../lib/types'
import { useA } from '../../lib/admin-i18n'
import { useT } from '../../lib/i18n'
import { Badge, Button, Checkbox, DataTable, LinkButton, PageHeader } from '../../ui'

export default function Products() {
  const [items, setItems] = useState<Product[]>([])
  const a = useA()
  const t = useT()
  const load = () => supabase.from('products').select('*').order('sort_order').then(({ data }) => setItems((data as Product[]) ?? []))
  useEffect(() => { load() }, [])

  async function toggle(p: Product) {
    await supabase.from('products').update({ is_available: !p.is_available }).eq('id', p.id)
    load()
  }
  async function remove(p: Product) {
    if (!confirm(a.confirmDelete(p.name_ro))) return
    await supabase.from('products').delete().eq('id', p.id)
    load()
  }

  return (
    <>
      <PageHeader title={a.navProducts} actions={<LinkButton to="/admin/product/new">{a.newProduct}</LinkButton>} />
      <DataTable head={['', a.colName, a.colPrice, a.colWeight, a.colAvailable, '']}>
        {items.map((p) => (
          <tr key={p.id}>
            <td>{p.image_url ? <img className="ui-thumb" src={p.image_url} alt="" loading="lazy" /> : <span className="ui-thumb" />}</td>
            <td><Link className="ui-link" to={`/admin/product/${p.id}`}>{p.name_ro}</Link>{p.coming_soon && <> <Badge>{a.soon}</Badge></>}</td>
            <td className="ui-num">{p.price} {t.currency}</td>
            <td className="ui-num">{p.total_weight_g ? `${p.total_weight_g} g` : '-'}</td>
            <td>
              <Checkbox checked={p.is_available} onChange={() => toggle(p)} label={<Badge ok={p.is_available}>{p.is_available ? a.yes : a.no}</Badge>} />
            </td>
            <td className="ui-actions"><Button size="sm" variant="danger" onClick={() => remove(p)}>{a.del}</Button></td>
          </tr>
        ))}
        {!items.length && <tr><td colSpan={6} className="ui-muted">{a.noProducts}</td></tr>}
      </DataTable>
    </>
  )
}
