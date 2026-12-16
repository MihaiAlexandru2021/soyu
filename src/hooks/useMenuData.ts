import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import type { Category, Product } from '../lib/types'

type MenuData = { cats: Category[]; products: Product[] }

// Cache la nivel de modul: Menu și pagina de produs împart aceeași încărcare.
let cache: Promise<MenuData> | null = null

function load(): Promise<MenuData> {
  if (!cache) {
    cache = (async () => {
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
        throw new Error((c.error || p.error)!.message)
      }
      return { cats: c.data as Category[], products: p.data as unknown as Product[] }
    })()
    cache.catch(() => { cache = null }) // permite reîncercare după eroare
  }
  return cache
}

export function useMenuData() {
  const [data, setData] = useState<MenuData | null>(null)
  const [err, setErr] = useState('')
  useEffect(() => {
    let live = true
    load().then((d) => live && setData(d), (e) => live && setErr(e.message))
    return () => { live = false }
  }, [])
  return { data, err }
}
