import type { Product } from '../lib/types'
import { tr, useLang, useT } from '../lib/i18n'
import { Icon } from '../ui'

// Ingrediente + alergeni: folosit și în bottom sheet (mobil), și în pagina de produs (desktop).
export default function DishDetails({ p }: { p: Product }) {
  const { lang } = useLang()
  const t = useT()
  const ingredients = p.product_ingredients ?? []
  const allergens = p.product_allergens ?? []
  const flavors = [...(p.product_flavors ?? [])].sort((a, b) => a.sort_order - b.sort_order)
  return (
    <>
      {!!flavors.length && (
        <section className="sy-block">
          <span className="ui-label">{t.flavors}</span>
          <div className="ui-tags">
            {flavors.map((f) => <span key={f.id} className="ui-tag">{tr(f, 'name', lang)}</span>)}
          </div>
        </section>
      )}
      {!!ingredients.length && (
        <section className="sy-block">
          <span className="ui-label">{t.ingredients}</span>
          <div className="ui-tags">
            {ingredients.map((pi, i) => {
              const qty = [pi.grams ? `${pi.grams} g` : '', tr(pi, 'qty_note', lang)].filter(Boolean).join(' · ')
              return <span key={i} className="ui-tag">{tr(pi.ingredients, 'name', lang)}{qty && <span className="ui-muted"> · {qty}</span>}</span>
            })}
          </div>
        </section>
      )}
      {/* Alergenii vin din baza de date (product_allergens -> allergens), tradusi dupa limba selectata */}
      <section className="sy-block">
        <span className="ui-label sy-allergen-label"><Icon name="warning" size={14} />{t.allergens}</span>
        {allergens.length ? (
          <div className="ui-tags">
            {[...allergens].sort((x, y) => x.allergens.id - y.allergens.id).map((x) => (
              <span key={x.allergens.id} className="ui-tag ui-tag--allergen">{tr(x.allergens, 'name', lang)}</span>
            ))}
          </div>
        ) : <span className="ui-muted">{t.noAllergens}</span>}
      </section>
    </>
  )
}
