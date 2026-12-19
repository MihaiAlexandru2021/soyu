import type { Product } from './types'

// Varianta selectată (sau prima, după nr. de bucăți) + prețul/porția/gramajul rezultate.
// Opțiuni de porție = porția implicită a produsului (bucăți + preț de bază) + variantele.
// Dacă o variantă are același nr. de bucăți ca porția implicită, varianta o înlocuiește.
// Selecția inițială: porția implicită dacă există, altfel cea mai mică variantă.
export function dishView(p: Product, variantId?: string) {
  const variants = p.product_variants ?? []
  const base =
    p.pieces && !variants.some((x) => x.pieces === p.pieces)
      ? [{ id: 'base', pieces: p.pieces, price: p.price, total_weight_g: p.total_weight_g, sort_order: -1 }]
      : []
  const vars = [...base, ...variants].sort((a, b) => a.pieces - b.pieces)
  const v = vars.find((x) => x.id === variantId) ?? vars.find((x) => x.id === 'base') ?? vars[0]
  return {
    vars,
    v,
    price: v?.price ?? p.price,
    pieces: v?.pieces ?? p.pieces,
    grams: v?.total_weight_g ?? p.total_weight_g,
  }
}

export const fmtPrice = (n: number, cur: string) => `${Number.isInteger(n) ? n : n.toFixed(2)} ${cur}`

// Text porție: "8 buc · 200g", doar "200g" / "330ml" (băuturi, deserturi) sau "" dacă nu există nici bucăți, nici gramaj.
export const portionText = (pieces: number | null | undefined, grams: number | null | undefined, pcs: string, unit = 'g') =>
  [pieces ? `${pieces} ${pcs}` : '', grams ? `${grams}${unit}` : ''].filter(Boolean).join(' · ')
