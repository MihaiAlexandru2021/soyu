import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../../lib/supabase'
import type { Product } from '../../lib/types'
import { useA } from '../../lib/admin-i18n'
import { tr, useLang, useT } from '../../lib/i18n'
import { Badge, Button, Checkbox, LinkButton, PageHeader, SearchInput, matchesQuery } from '../../ui'

export default function Products() {
  const [items, setItems] = useState<Product[]>([])
  const a = useA()
  const t = useT()
  const { lang } = useLang()
  const [q, setQ] = useState('')
  const shown = items.filter((p) => matchesQuery(q, p.name_ro, p.name_ru, p.name_en, p.description_ro, p.description_ru, p.description_en))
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
      <PageHeader title={a.navProducts} actions={<LinkButton to="/admin/product/new">{a.add}</LinkButton>} />
      <SearchInput value={q} onChange={setQ} placeholder={a.searchPh} clearLabel={a.clearSearch} />
      <ul className="ui-plist">
        {shown.map((p) => (
          <li key={p.id} className="ui-prow">
            {p.image_url ? <img className="ui-thumb" src={p.image_url} alt="" loading="lazy" /> : <span className="ui-thumb" />}
            <div className="ui-prow-main">
              <span className="ui-prow-name"><Link className="ui-link" to={`/admin/product/${p.id}`}>{tr(p, 'name', lang)}</Link>{p.coming_soon && <> <Badge>{a.soon}</Badge></>}</span>
              <span className="ui-prow-meta">{a.priceWeight(`${p.price} ${t.currency}`, p.total_weight_g ? `${p.total_weight_g} ${p.unit ?? 'g'}` : '')}</span>
            </div>
            <div className="ui-prow-actions">
              <Checkbox checked={p.is_available} onChange={() => toggle(p)} label={<Badge ok={p.is_available}>{a.colAvailable}: {p.is_available ? a.yes : a.no}</Badge>} />
              <Button size="sm" variant="danger" onClick={() => remove(p)}>{a.del}</Button>
            </div>
          </li>
        ))}
        {!shown.length && <li className="ui-muted">{items.length ? a.noResults : a.noProducts}</li>}
      </ul>
    </>
  )
}
