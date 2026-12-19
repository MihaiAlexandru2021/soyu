import type { Product } from './types'

// Varianta selectată (sau prima, după nr. de bucăți) + prețul/porția/gramajul rezultate.
// Opțiuni de porție = porția implicită a produsului (bucăți + preț de bază) + variantele.
// Dacă o variantă are același nr. de bucăți ca porția implicită, varianta o înlocuiește.
// Selecția inițială: porția implicită dacă există, altfel cea mai mică variantă.
export function dishView(p: Product, variantId?: string) {
  const variants = p.product_variants ?? []
  // O variantă înlocuiește porția implicită dacă are aceeași mărime (aceleași bucăți, sau — fără bucăți — același volum/gramaj).
  const same = (x: { pieces: number | null; total_weight_g: number | null }) => (p.pieces ? x.pieces === p.pieces : !x.pieces && x.total_weight_g === p.total_weight_g)
  const base =
    (p.pieces || p.total_weight_g) && !variants.some(same)
      ? [{ id: 'base', pieces: p.pieces, price: p.price, total_weight_g: p.total_weight_g, sort_order: -1 }]
      : []
  const vars = [...base, ...variants].sort((a, b) => (a.pieces ?? 0) - (b.pieces ?? 0) || (a.total_weight_g ?? 0) - (b.total_weight_g ?? 0))
  const v = vars.find((x) => x.id === variantId) ?? vars.find((x) => x.id === 'base') ?? vars[0]
  return {
    vars,
    v,
    price: v?.price ?? p.price,
    pieces: v ? v.pieces : p.pieces,
    grams: v?.total_weight_g ?? p.total_weight_g,
  }
}

export const fmtPrice = (n: number, cur: string) => `${Number.isInteger(n) ? n : n.toFixed(2)} ${cur}`

type Labels = { pcs: string; g: string; ml: string; l: string }

// Cantitate cu unitate: 330 ml, 1 L (1000 ml și peste, rotunjit la 2 zecimale), 200 g.
export const fmtAmount = (n: number, unit: 'g' | 'ml' | undefined, t: Labels) =>
  unit === 'ml' && n >= 1000 ? `${+(n / 1000).toFixed(2)} ${t.l}` : `${n}${unit === 'ml' ? ' ' + t.ml : t.g}`

// Text porție: "8 buc · 200g", doar "330 ml" / "200g" (băuturi, deserturi) sau "" dacă nu există nici bucăți, nici gramaj/volum.
export const portionText = (pieces: number | null | undefined, grams: number | null | undefined, t: Labels, unit?: 'g' | 'ml') =>
  [pieces ? `${pieces} ${t.pcs}` : '', grams ? fmtAmount(grams, unit, t) : ''].filter(Boolean).join(' · ')

// Eticheta unui buton de porție: "8 buc" sau, fără bucăți, "330 ml" / "1 L".
export const chipLabel = (x: { pieces: number | null; total_weight_g: number | null }, t: Labels, unit?: 'g' | 'ml') =>
  x.pieces ? `${x.pieces} ${t.pcs}` : x.total_weight_g ? fmtAmount(x.total_weight_g, unit, t) : ''
