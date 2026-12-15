import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import type { Category, Product } from '../lib/types'

export default function Menu() {
  const [cats, setCats] = useState<Category[]>([])
  const [products, setProducts] = useState<Product[]>([])
  const [open, setOpen] = useState<string | null>(null)
  const [err, setErr] = useState('')

  useEffect(() => {
    ;(async () => {
      const [c, p] = await Promise.all([
        supabase.from('categories').select('*').order('sort_order'),
        supabase
          .from('products')
          .select('*, product_ingredients(grams, ingredients(name)), product_allergens(allergens(id, name))')
          .eq('is_available', true)
          .order('sort_order'),
      ])
      if (c.error || p.error) return setErr((c.error || p.error)!.message)
      setCats(c.data as Category[])
      setProducts(p.data as unknown as Product[])
    })()
  }, [])

  if (err) return <p className="err">Nu am putut încărca meniul.</p>

  return (
    <main className="container">
      <h1>Soyu Sushi</h1>
      {cats.map((cat) => {
        const items = products.filter((p) => p.category_id === cat.id)
        if (!items.length) return null
        return (
          <section key={cat.id}>
            <h2>{cat.name}</h2>
            <div className="grid">
              {items.map((p) => (
                <article key={p.id} className="card" onClick={() => setOpen(open === p.id ? null : p.id)}>
                  {p.image_url && <img src={p.image_url} alt={p.name} loading="lazy" />}
                  <div className="row">
                    <h3>{p.name}</h3>
                    <strong>{p.price.toFixed(2)} lei</strong>
                  </div>
                  <small>
                    {p.pieces ? `${p.pieces} buc` : ''} {p.total_weight_g ? `· ${p.total_weight_g} g` : ''}
                  </small>
                  {p.description && <p>{p.description}</p>}
                  {open === p.id && (
                    <div className="details">
                      {!!p.product_ingredients?.length && (
                        <>
                          <h4>Ingrediente</h4>
                          <ul>
                            {p.product_ingredients.map((pi, i) => (
                              <li key={i}>{pi.ingredients.name} — {pi.grams} g</li>
                            ))}
                          </ul>
                        </>
                      )}
                      {!!p.product_allergens?.length && (
                        <p className="allergens">
                          <b>Alergeni:</b> {p.product_allergens.map((a) => a.allergens.name).join(', ')}
                        </p>
                      )}
                    </div>
                  )}
                </article>
              ))}
            </div>
          </section>
        )
      })}
    </main>
  )
}
