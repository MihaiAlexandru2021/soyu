export type Category = { id: string; name: string; sort_order: number }
export type Allergen = { id: number; name: string }
export type Ingredient = { id: string; name: string }
export type Product = {
  id: string
  category_id: string | null
  name: string
  description: string | null
  price: number
  total_weight_g: number | null
  pieces: number | null
  image_url: string | null
  is_available: boolean
  sort_order: number
  product_ingredients?: { grams: number; ingredients: { name: string } }[]
  product_allergens?: { allergens: { id: number; name: string } }[]
}
