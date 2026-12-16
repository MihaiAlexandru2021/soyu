import type { Product } from '../lib/types'
import { tr, useLang, useT } from '../lib/i18n'
import { Icon } from '../ui'

// Ingrediente + alergeni: folosit și în bottom sheet (mobil), și în pagina de produs (desktop).
export default function DishDetails({ p }: { p: Product }) {
  const { lang } = useLang()
  const t = useT()
  const ingredients = p.product_ingredients ?? []
  const allergens = p.product_allergens ?? []
  return (
    <>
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
      <section className="sy-block sy-allergen">
        <Icon name="warning" size={16} />
        <span>
          {allergens.length ? `${t.contains}: ${allergens.map((a) => tr(a.allergens, 'name', lang)).join(', ')}` : t.noAllergens}
        </span>
      </section>
    </>
  )
}
