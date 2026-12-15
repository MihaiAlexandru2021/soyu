import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import type { Category, Product } from '../lib/types'
import { tr, useLang, useT } from '../lib/i18n'
import LangSwitch from '../components/LangSwitch'

export default function Menu() {
  const [cats, setCats] = useState<Category[]>([])
  const [products, setProducts] = useState<Product[]>([])
  const [open, setOpen] = useState<string | null>(null)
  const [err, setErr] = useState('')
  const { lang } = useLang()
  const t = useT()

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

  if (err) return <p className="err">{t.error}</p>

  return (
    <main className="container">
      <LangSwitch />
      <h1>Soyu Sushi</h1>
      {cats.map((cat) => {
        const items = products.filter((p) => p.category_id === cat.id)
        if (!items.length) return null
        return (
          <section key={cat.id}>
            <h2>{tr(cat, 'name', lang)}</h2>
            <div className="grid">
              {items.map((p) => (
                <article key={p.id} className="card" onClick={() => setOpen(open === p.id ? null : p.id)}>
                  {p.image_url && <img src={p.image_url} alt={tr(p, 'name', lang)} loading="lazy" />}
                  <div className="row">
                    <h3>{tr(p, 'name', lang)}</h3>
                    <strong>{p.price.toFixed(2)} lei</strong>
                  </div>
                  <small>
                    {p.pieces ? `${p.pieces} ${t.pcs}` : ''} {p.total_weight_g ? `· ${p.total_weight_g} g` : ''}
                  </small>
                  {tr(p, 'description', lang) && <p>{tr(p, 'description', lang)}</p>}
                  {open === p.id && (
                    <div className="details">
                      {!!p.product_ingredients?.length && (
                        <>
                          <h4>{t.ingredients}</h4>
                          <ul>
                            {p.product_ingredients.map((pi, i) => (
                              <li key={i}>{tr(pi.ingredients, 'name', lang)} — {pi.grams} g</li>
                            ))}
                          </ul>
                        </>
                      )}
                      {!!p.product_allergens?.length && (
                        <p className="allergens">
                          <b>{t.allergens}:</b> {p.product_allergens.map((a) => tr(a.allergens, 'name', lang)).join(', ')}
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
