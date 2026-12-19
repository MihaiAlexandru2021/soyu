import { useState } from 'react'
import { DishMedia } from '../components/DishMedia'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { envOk } from '../lib/supabase'
import { tr, useLang, useT } from '../lib/i18n'
import { dishView, fmtPrice, portionText } from '../lib/dish'
import { useMenuData } from '../hooks/useMenuData'
import Hero, { MenuFooter } from '../components/MenuHeader'
import Backdrop from '../components/Backdrop'
import { AdminBarIfFromAdmin } from '../components/AdminNav'
import DishDetails from '../components/DishDetails'
import { LoadErrorPage } from '../components/ErrorPage'
import { Icon, LinkButton } from '../ui'

export default function ProductDetail() {
  const { id } = useParams()
  const { data, err } = useMenuData()
  const [sel, setSel] = useState<string>()
  const { lang } = useLang()
  const t = useT()
  const nav = useNavigate()

  if (!envOk) return <LoadErrorPage detail="Lipsește configurarea Supabase: completează SOYU_PUBLIC_SUPABASE_URL și SOYU_PUBLIC_SUPABASE_ANON în .env și repornește `npm run dev`." />
  if (err) return <LoadErrorPage detail={err} />

  const p = data?.products.find((x) => x.id === id)
  const cat = data?.cats.find((c) => c.id === p?.category_id)
  const similar = p ? data!.products.filter((x) => x.id !== p.id && x.category_id === p.category_id).slice(0, 3) : []
  const { vars, v, price, pieces, grams } = p ? dishView(p, sel) : ({} as ReturnType<typeof dishView>)

  return (
    <div className="sy">
      <Backdrop />
      <div className="sy-wrap">
        <AdminBarIfFromAdmin />
        <Hero compact />
        <nav className="sy-crumbs" aria-label={t.back}>
          <Link to="/" className="sy-back"><Icon name="back" size={20} /><span>{t.back}</span></Link>
          {cat && <span className="ui-label">{tr(cat, 'name', lang)}</span>}
        </nav>

        <main className="sy-main">
          {!data ? <p className="ui-muted">{t.loading}</p> : !p ? <p className="ui-muted">{t.notFound}</p> : (
            <>
              <article className="sy-detail">
                <DishMedia p={p} className="sy-hero" />
                <div className="sy-detail-col">
                  <div className="sy-block-plain">
                    <div className="sy-line">
                      <h2 className="sy-detail-title">{tr(p, 'name', lang)}</h2>
                      <span className="sy-price sy-price-lg">{fmtPrice(price, t.currency)}</span>
                    </div>
                    <span className="sy-meta">{[portionText(pieces, grams, t.pcs, t[p.unit ?? 'g']), cat ? tr(cat, 'name', lang) : ''].filter(Boolean).join(' · ')}</span>
                    {vars.length > 1 && (
                      <div className="ui-chips">
                        {vars.map((x) => (
                          <button key={x.id} className="ui-chip" aria-pressed={x.id === v.id} onClick={() => setSel(x.id)}>{x.pieces} {t.pcs}</button>
                        ))}
                      </div>
                    )}
                    {tr(p, 'description', lang) && <p className="sy-desc sy-desc-lg">{tr(p, 'description', lang)}</p>}
                  </div>
                  <DishDetails p={p} />
                  <div><LinkButton to="/">{t.back}</LinkButton></div>
                </div>
              </article>

              {!!similar.length && (
                <section className="sy-similar" aria-labelledby="sy-sim">
                  <div className="sy-line">
                    <h3 id="sy-sim">{t.similar}</h3>
                    <Link to="/" className="ui-link">{t.viewAll}</Link>
                  </div>
                  <div className="sy-sim-grid">
                    {similar.map((s) => {
                      const d = dishView(s)
                      return (
                        <a key={s.id} className="sy-sim-card" href={`/product/${s.id}`} onClick={(e) => { e.preventDefault(); setSel(undefined); nav(`/product/${s.id}`); window.scrollTo(0, 0) }}>
                          <DishMedia p={s} className="sy-sim-img" />
                          <div className="sy-sim-body">
                            <div className="sy-line"><h4>{tr(s, 'name', lang)}</h4><span className="sy-price">{fmtPrice(d.price, t.currency)}</span></div>
                            {portionText(d.pieces, d.grams, t.pcs, t[s.unit ?? 'g']) && <span className="sy-meta">{portionText(d.pieces, d.grams, t.pcs, t[s.unit ?? 'g'])}</span>}
                          </div>
                        </a>
                      )
                    })}
                  </div>
                </section>
              )}
            </>
          )}
        </main>
        <MenuFooter />
      </div>
    </div>
  )
}
