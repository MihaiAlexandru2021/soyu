import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import type { Category, Product } from '../lib/types'
import { tr, useLang, useT } from '../lib/i18n'
import { envOk } from '../lib/supabase'
import LangSwitch from '../components/LangSwitch'
import Backdrop from '../components/Backdrop'

export default function Menu() {
  const [cats, setCats] = useState<Category[]>([])
  const [products, setProducts] = useState<Product[]>([])
  const [open, setOpen] = useState<string | null>(null)
  const [sel, setSel] = useState<Record<string, string>>({}) // product id -> variant id
  const [err, setErr] = useState('')
  const { lang } = useLang()
  const t = useT()

  useEffect(() => {
    ;(async () => {
      const [c, p] = await Promise.all([
        supabase.from('categories').select('*').order('sort_order'),
        supabase
          .from('products')
          .select('*, product_variants(*), product_ingredients(grams, qty_note_ro, qty_note_ru, qty_note_en, ingredients(*)), product_allergens(allergens(*))')
          .eq('is_available', true)
          .order('sort_order'),
      ])
      if (c.error || p.error) {
        console.error('[soyu] Eroare la încărcarea meniului', c.error, p.error)
        return setErr((c.error || p.error)!.message)
      }
      setCats(c.data as Category[])
      setProducts(p.data as unknown as Product[])
    })()
  }, [])

  if (!envOk) return <p className="err container">Lipsește configurarea Supabase: completează VITE_SUPABASE_URL și VITE_SUPABASE_ANON_KEY în .env și repornește `npm run dev`.</p>
  if (err) return <div className="container"><p className="err">{t.error}</p><pre className="err">{err}</pre></div>

  const shown = cats.filter((c) => products.some((p) => p.category_id === c.id))

  return (
    <>
    <Backdrop />
    <main className="container menu">
      <header className="hero">
        <LangSwitch />
        <h1 className="wordmark">SOYU</h1>
        <div className="wm-sub"><span />RESTAURANT<span /></div>
        <p className="script">{t.welcome}</p>
      </header>
      {shown.length > 1 && (
        <nav className="catnav" aria-label={t.menu}>
          {shown.map((c) => <a key={c.id} href={`#cat-${c.id}`}>{tr(c, 'name', lang)}</a>)}
        </nav>
      )}
      {cats.map((cat) => {
        const items = products.filter((p) => p.category_id === cat.id)
        if (!items.length) return null
        return (
          <section key={cat.id} id={`cat-${cat.id}`}>
            <h2>{tr(cat, 'name', lang)}</h2>
            <div className="grid">
              {items.map((p) => {
                const vars = [...(p.product_variants ?? [])].sort((a, b) => a.pieces - b.pieces)
                const v = vars.find((x) => x.id === sel[p.id]) ?? vars[0]
                const price = v?.price ?? p.price
                const pieces = v?.pieces ?? p.pieces
                const grams = v?.total_weight_g ?? p.total_weight_g
                return (
                <article key={p.id} className="card" onClick={() => setOpen(open === p.id ? null : p.id)}>
                  {p.image_url && <img src={p.image_url} alt={tr(p, 'name', lang)} loading="lazy" />}
                  <div className="row">
                    <h3>{tr(p, 'name', lang)}</h3>
                    <strong>{price.toFixed(2)} lei</strong>
                  </div>
                  <small>
                    {[pieces ? `${pieces} ${t.pcs}` : '', grams ? `${grams} g` : ''].filter(Boolean).join(' · ')}
                  </small>
                  {vars.length > 1 && (
                    <div className="chips" onClick={(e) => e.stopPropagation()}>
                      {vars.map((x) => (
                        <button key={x.id} className={x.id === v.id ? 'chip on' : 'chip'} onClick={() => setSel({ ...sel, [p.id]: x.id })}>
                          {x.pieces} {t.pcs}
                        </button>
                      ))}
                    </div>
                  )}
                  {tr(p, 'description', lang) && <p>{tr(p, 'description', lang)}</p>}
                  {open === p.id && (
                    <div className="details">
                      {!!p.product_ingredients?.length && (
                        <>
                          <h4>{t.ingredients}</h4>
                          <ul>
                            {p.product_ingredients.map((pi, i) => (
                              <li key={i}>{[tr(pi.ingredients, 'name', lang), [pi.grams ? `${pi.grams} g` : '', tr(pi, 'qty_note', lang)].filter(Boolean).join(' · ')].filter(Boolean).join(' — ')}</li>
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
                )})}
            </div>
          </section>
        )
      })}
    </main>
    </>
  )
}
