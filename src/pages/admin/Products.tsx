import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../../lib/supabase'
import type { Product } from '../../lib/types'
import { useA } from '../../lib/admin-i18n'
import { tr, useLang, useT } from '../../lib/i18n'
import { Badge, Button, Checkbox, LinkButton, PageHeader } from '../../ui'

export default function Products() {
  const [items, setItems] = useState<Product[]>([])
  const a = useA()
  const t = useT()
  const { lang } = useLang()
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
      <ul className="ui-plist">
        {items.map((p) => (
          <li key={p.id} className="ui-prow">
            {p.image_url ? <img className="ui-thumb" src={p.image_url} alt="" loading="lazy" /> : <span className="ui-thumb" />}
            <div className="ui-prow-main">
              <span className="ui-prow-name"><Link className="ui-link" to={`/admin/product/${p.id}`}>{tr(p, 'name', lang)}</Link>{p.coming_soon && <> <Badge>{a.soon}</Badge></>}</span>
              <span className="ui-prow-meta">{a.priceWeight(`${p.price} ${t.currency}`, p.total_weight_g ? `${p.total_weight_g} g` : '')}</span>
            </div>
            <div className="ui-prow-actions">
              <Checkbox checked={p.is_available} onChange={() => toggle(p)} label={<Badge ok={p.is_available}>{a.colAvailable}: {p.is_available ? a.yes : a.no}</Badge>} />
              <Button size="sm" variant="danger" onClick={() => remove(p)}>{a.del}</Button>
            </div>
          </li>
        ))}
        {!items.length && <li className="ui-muted">{a.noProducts}</li>}
      </ul>
    </>
  )
}
