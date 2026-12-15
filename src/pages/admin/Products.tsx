import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../../lib/supabase'
import type { Product } from '../../lib/types'

export default function Products() {
  const [items, setItems] = useState<Product[]>([])
  const load = () => supabase.from('products').select('*').order('sort_order').then(({ data }) => setItems((data as Product[]) ?? []))
  useEffect(() => { load() }, [])

  async function toggle(p: Product) {
    await supabase.from('products').update({ is_available: !p.is_available }).eq('id', p.id)
    load()
  }
  async function remove(p: Product) {
    if (!confirm(`Ștergi "${p.name_ro}"?`)) return
    await supabase.from('products').delete().eq('id', p.id)
    load()
  }

  return (
    <>
      <div className="row"><h1>Produse</h1><Link to="/admin/product/new">+ Produs nou</Link></div>
      <table>
        <thead><tr><th>Nume</th><th>Preț</th><th>Gramaj</th><th>Disponibil</th><th></th></tr></thead>
        <tbody>
          {items.map((p) => (
            <tr key={p.id}>
              <td><Link to={`/admin/product/${p.id}`}>{p.name_ro}</Link></td>
              <td>{p.price} lei</td>
              <td>{p.total_weight_g ?? '-'} g</td>
              <td><input type="checkbox" checked={p.is_available} onChange={() => toggle(p)} /></td>
              <td><button onClick={() => remove(p)}>Șterge</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  )
}
