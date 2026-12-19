type T = { name_ro: string; name_en: string | null; name_ru: string | null }
export type Category = T & { id: string; sort_order: number }
export type Allergen = T & { id: number }
export type Ingredient = T & { id: string }
export type Product = T & {
  id: string
  category_id: string | null
  description_ro: string | null
  description_en: string | null
  description_ru: string | null
  price: number
  total_weight_g: number | null
  pieces: number | null
  image_url: string | null
  is_available: boolean
  coming_soon: boolean
  unit: 'g' | 'ml' // unitatea pentru total_weight_g (și variante): grame sau mililitri
  sort_order: number
  product_variants?: { id: string; pieces: number | null; price: number; total_weight_g: number | null; sort_order: number }[]
  product_ingredients?: { grams: number | null; qty_note_ro: string | null; qty_note_ru: string | null; qty_note_en: string | null; ingredients: T }[]
  product_flavors?: (T & { id: string; sort_order: number })[]
  product_allergens?: { allergens: T & { id: number } }[]
}
