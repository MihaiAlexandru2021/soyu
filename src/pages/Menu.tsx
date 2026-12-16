import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { envOk } from '../lib/supabase'
import type { Product } from '../lib/types'
import { tr, useLang, useT } from '../lib/i18n'
import { dishView, fmtPrice, portionText } from '../lib/dish'
import { useMenuData } from '../hooks/useMenuData'
import { useMediaQuery } from '../hooks/useMediaQuery'
import MenuHeader, { MenuFooter } from '../components/MenuHeader'
import DishSheet from '../components/DishSheet'
import { Alert, Skeleton } from '../ui'
import { AdminBarIfFromAdmin } from '../components/AdminNav'

export default function Menu() {
  const { data, err } = useMenuData()
  const [cat, setCat] = useState<string>('all')
  const [sel, setSel] = useState<Record<string, string>>({}) // product id -> variant id
  const [openId, setOpenId] = useState<string | null>(null)
  const { lang } = useLang()
  const t = useT()
  const nav = useNavigate()
  const wide = useMediaQuery('(min-width: 1024px)') // desktop: pagină de produs; mobil: bottom sheet

  if (!envOk) return <div className="ui-main"><Alert kind="error">Lipsește configurarea Supabase: completează VITE_SUPABASE_URL și VITE_SUPABASE_ANON_KEY în .env și repornește `npm run dev`.</Alert></div>
  if (err) return <div className="ui-main"><Alert kind="error">{t.error}: {err}</Alert></div>

  const cats = data?.cats.filter((c) => data.products.some((p) => p.category_id === c.id)) ?? []
  const items = data ? data.products.filter((p) => cat === 'all' || p.category_id === cat) : []
  const opened = data?.products.find((p) => p.id === openId)

  const open = (p: Product) => (wide ? nav(`/product/${p.id}`) : setOpenId(p.id))

  return (
    <div className="sy">
      <div className="ui-page">
        <MenuHeader />
        <AdminBarIfFromAdmin />
        <div className="ui-tabs-bar">
          <div role="tablist" aria-label={t.categories} className="ui-tabs">
            {!data ? (
              <span className="ui-tab" style={{ display: 'flex', gap: 16 }} aria-hidden="true">
                <Skeleton w={48} h={16} /><Skeleton w={96} h={16} /><Skeleton w={72} h={16} />
              </span>
            ) : (
              <button role="tab" aria-selected={cat === 'all'} className="ui-tab" onClick={() => setCat('all')}>{t.all}</button>
            )}
            {cats.map((c) => (
              <button key={c.id} role="tab" aria-selected={cat === c.id} className="ui-tab" onClick={() => setCat(c.id)}>
                {tr(c, 'name', lang)}
              </button>
            ))}
          </div>
        </div>

        <main className="ui-main">
          {!data ? <MenuSkeleton label={t.loading} /> : !items.length ? <p className="ui-muted">{t.empty}</p> : (
            <section className="sy-grid">
              {items.map((p) => {
                const { vars, v, price, pieces, grams } = dishView(p, sel[p.id])
                const desc = tr(p, 'description', lang)
                return (
                  <article
                    key={p.id}
                    className="ui-card ui-card--interactive sy-card"
                    role="button"
                    tabIndex={0}
                    onClick={() => open(p)}
                    onKeyDown={(e) => {
                      if (e.target === e.currentTarget && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); open(p) }
                    }}
                  >
                    {p.image_url && <img src={p.image_url} alt={tr(p, 'name', lang)} loading="lazy" />}
                    <div className="sy-card-body">
                      <div className="sy-line">
                        <h2>{tr(p, 'name', lang)}</h2>
                        <span className="sy-price">{fmtPrice(price, t.currency)}</span>
                      </div>
                      {desc && <p className="sy-desc">{desc}</p>}
                      {portionText(pieces, grams, t.pcs) && <span className="sy-meta">{portionText(pieces, grams, t.pcs)}</span>}
                      {vars.length > 1 && (
                        <div className="ui-chips" onClick={(e) => e.stopPropagation()} onKeyDown={(e) => e.stopPropagation()}>
                          {vars.map((x) => (
                            <button key={x.id} className="ui-chip" aria-pressed={x.id === v.id} onClick={() => setSel({ ...sel, [p.id]: x.id })}>
                              {x.pieces} {t.pcs}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </article>
                )
              })}
            </section>
          )}
        </main>
        <MenuFooter />
      </div>
      {opened && <DishSheet p={opened} variantId={sel[opened.id]} onClose={() => setOpenId(null)} />}
    </div>
  )
}

function MenuSkeleton({ label }: { label: string }) {
  return (
    <section className="sy-grid" aria-busy="true" aria-label={label}>
      {Array.from({ length: 6 }, (_, i) => (
        <div key={i} className="ui-card sy-card">
          <Skeleton w={128} h={128} r={24} style={{ flex: 'none' }} />
          <div className="sy-card-body" style={{ gap: 10 }}>
            <div className="sy-line"><Skeleton w="55%" h={18} /><Skeleton w={52} h={16} /></div>
            <Skeleton w="95%" h={12} />
            <Skeleton w="70%" h={12} />
            <Skeleton w={64} h={12} />
          </div>
        </div>
      ))}
    </section>
  )
}
