import { useState } from 'react'
import { DishMedia } from '../components/DishMedia'
import { useNavigate } from 'react-router-dom'
import { envOk } from '../lib/supabase'
import type { Product } from '../lib/types'
import { tr, useLang, useT } from '../lib/i18n'
import { chipLabel, dishView, fmtPrice, portionText } from '../lib/dish'
import { useMenuData } from '../hooks/useMenuData'
import { useMediaQuery } from '../hooks/useMediaQuery'
import Hero, { MenuFooter } from '../components/MenuHeader'
import Backdrop from '../components/Backdrop'
import DishSheet from '../components/DishSheet'
import { AdminBarIfFromAdmin } from '../components/AdminNav'
import { LoadErrorPage } from '../components/ErrorPage'
import { Skeleton } from '../ui'

export default function Menu() {
  const { data, err } = useMenuData()
  const [sel, setSel] = useState<Record<string, string>>({}) // product id -> variant id
  const [openId, setOpenId] = useState<string | null>(null)
  const { lang } = useLang()
  const t = useT()
  const nav = useNavigate()
  const wide = useMediaQuery('(min-width: 1024px)') // desktop: pagină de produs; mobil: bottom sheet

  if (!envOk) return <LoadErrorPage detail="Lipsește configurarea Supabase: completează SOYU_PUBLIC_SUPABASE_URL și SOYU_PUBLIC_SUPABASE_ANON în .env și repornește `npm run dev`." />
  if (err) return <LoadErrorPage detail={err} />

  const shown = data ? data.cats.filter((c) => data.products.some((p) => p.category_id === c.id)) : []
  const opened = data?.products.find((p) => p.id === openId)
  const open = (p: Product) => (wide ? nav(`/product/${p.id}`) : setOpenId(p.id))

  return (
    <div className="sy">
      <Backdrop />
      <div className="sy-wrap">
        <AdminBarIfFromAdmin />
        <Hero />
        {!data ? <MenuSkeleton label={t.loading} /> : (
          <>
            {shown.length > 1 && (
              <nav className="catnav" aria-label={t.categories}>
                {shown.map((c) => <a key={c.id} href={`#cat-${c.id}`}>{tr(c, 'name', lang)}</a>)}
              </nav>
            )}
            {!shown.length && <p className="ui-muted">{t.empty}</p>}
            {shown.map((cat) => (
              <section key={cat.id} id={`cat-${cat.id}`}>
                <h2 className="sy-cat">{tr(cat, 'name', lang)}</h2>
                <div className="sy-grid">
                  {data.products.filter((p) => p.category_id === cat.id).map((p) => {
                    const { vars, v, price, pieces, grams } = dishView(p, sel[p.id])
                    const desc = tr(p, 'description', lang)
                    const portion = portionText(pieces, grams, t, p.unit)
                    return (
                      <article
                        key={p.id}
                        className="sy-card"
                        role="button"
                        tabIndex={0}
                        onClick={() => open(p)}
                        onKeyDown={(e) => {
                          if (e.target === e.currentTarget && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); open(p) }
                        }}
                      >
                        <DishMedia p={p} className="sy-card-img" />
                        <div className="sy-line">
                          <h3>{tr(p, 'name', lang)}</h3>
                          <span className="sy-price">{fmtPrice(price, t.currency)}</span>
                        </div>
                        {portion && <span className="sy-meta">{portion}</span>}
                        {vars.length > 1 && (
                          <div className="ui-chips" onClick={(e) => e.stopPropagation()} onKeyDown={(e) => e.stopPropagation()}>
                            {vars.map((x) => (
                              <button key={x.id} className="ui-chip" aria-pressed={x.id === v.id} onClick={() => setSel({ ...sel, [p.id]: x.id })}>
                                {chipLabel(x, t, p.unit)}
                              </button>
                            ))}
                          </div>
                        )}
                        {desc && <p className="sy-desc">{desc}</p>}
                      </article>
                    )
                  })}
                </div>
              </section>
            ))}
          </>
        )}
        <MenuFooter />
      </div>
      {opened && <DishSheet p={opened} variantId={sel[opened.id]} onClose={() => setOpenId(null)} />}
    </div>
  )
}

function MenuSkeleton({ label }: { label: string }) {
  return (
    <div aria-busy="true" aria-label={label}>
      <div className="catnav" aria-hidden="true"><Skeleton w={64} h={14} /><Skeleton w={96} h={14} /><Skeleton w={72} h={14} /></div>
      <div className="sy-grid" style={{ marginTop: 40 }}>
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="sy-card" style={{ cursor: 'default' }}>
            <Skeleton h={170} r={10} />
            <div className="sy-line"><Skeleton w="55%" h={20} /><Skeleton w={52} h={16} /></div>
            <Skeleton w={80} h={12} />
            <Skeleton w="90%" h={14} />
          </div>
        ))}
      </div>
    </div>
  )
}
