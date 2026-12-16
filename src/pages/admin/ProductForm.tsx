import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { supabase } from '../../lib/supabase'
import TrInputs from '../../components/TrInputs'
import type { Allergen, Category, Ingredient } from '../../lib/types'

type Line = { ingredient_id: string; grams: string; note_ro: string; note_ru: string; note_en: string }
type Variant = { pieces: string; price: string; weight: string }

export default function ProductForm() {
  const { id } = useParams()
  const nav = useNavigate()
  const [cats, setCats] = useState<Category[]>([])
  const [allIngs, setAllIngs] = useState<Ingredient[]>([])
  const [allAllergens, setAllAllergens] = useState<Allergen[]>([])

  const empty = { ro: '', en: '', ru: '' }
  const [name, setName] = useState<Record<string, string>>(empty)
  const [description, setDescription] = useState<Record<string, string>>(empty)
  const [price, setPrice] = useState('')
  const [weight, setWeight] = useState('')
  const [pieces, setPieces] = useState(id ? '' : '8')
  const [categoryId, setCategoryId] = useState('')
  const [imageUrl, setImageUrl] = useState('')
  const [available, setAvailable] = useState(true)
  const [lines, setLines] = useState<Line[]>([])
  const [variants, setVariants] = useState<Variant[]>([])
  const [allergenIds, setAllergenIds] = useState<number[]>([])
  const [err, setErr] = useState('')

  useEffect(() => {
    ;(async () => {
      const [c, i, a] = await Promise.all([
        supabase.from('categories').select('*').order('sort_order'),
        supabase.from('ingredients').select('*').order('name_ro'),
        supabase.from('allergens').select('*').order('id'),
      ])
      setCats((c.data as Category[]) ?? [])
      setAllIngs((i.data as Ingredient[]) ?? [])
      setAllAllergens((a.data as Allergen[]) ?? [])
      if (!id) return
      const { data: p } = await supabase
        .from('products')
        .select('*, product_ingredients(ingredient_id, grams, qty_note_ro, qty_note_ru, qty_note_en), product_allergens(allergen_id), product_variants(pieces, price, total_weight_g, sort_order)')
        .eq('id', id)
        .single()
      if (!p) return
      setName({ ro: p.name_ro ?? '', en: p.name_en ?? '', ru: p.name_ru ?? '' })
      setDescription({ ro: p.description_ro ?? '', en: p.description_en ?? '', ru: p.description_ru ?? '' });
       setPrice(String(p.price))
      setWeight(p.total_weight_g?.toString() ?? ''); setPieces(p.pieces?.toString() ?? '')
      setCategoryId(p.category_id ?? ''); setImageUrl(p.image_url ?? ''); setAvailable(p.is_available)
      setLines(p.product_ingredients.map((x: any) => ({ ingredient_id: x.ingredient_id, grams: x.grams == null ? '' : String(x.grams), note_ro: x.qty_note_ro ?? '', note_ru: x.qty_note_ru ?? '', note_en: x.qty_note_en ?? '' })))
      setVariants(p.product_variants.sort((a: any, b: any) => a.pieces - b.pieces).map((x: any) => ({ pieces: String(x.pieces), price: String(x.price), weight: x.total_weight_g?.toString() ?? '' })))
      setAllergenIds(p.product_allergens.map((x: any) => x.allergen_id))
    })()
  }, [id])

  async function upload(file: File) {
    const path = `${crypto.randomUUID()}-${file.name.replace(/[^\w.-]/g, '_')}`
    const { error } = await supabase.storage.from('product-images').upload(path, file)
    if (error) return setErr(error.message)
    setImageUrl(supabase.storage.from('product-images').getPublicUrl(path).data.publicUrl)
  }

  async function save(e: React.FormEvent) {
    e.preventDefault()
    setErr('')
    const row = {
      name_ro: name.ro, name_en: name.en || null, name_ru: name.ru || null,
      description_ro: description.ro || null, description_en: description.en || null, description_ru: description.ru || null,
      price: Number(price),
      total_weight_g: weight ? Number(weight) : null, pieces: pieces ? Number(pieces) : null,
      category_id: categoryId || null, image_url: imageUrl || null, is_available: available,
    }
    let pid = id
    if (id) {
      const { error } = await supabase.from('products').update(row).eq('id', id)
      if (error) return setErr(error.message)
    } else {
      const { data, error } = await supabase.from('products').insert(row).select('id').single()
      if (error) return setErr(error.message)
      pid = data.id
    }
    // înlocuiește relațiile
    await supabase.from('product_ingredients').delete().eq('product_id', pid!)
    await supabase.from('product_variants').delete().eq('product_id', pid!)
    const vv = variants.filter((x) => Number(x.pieces) > 0 && x.price !== '')
    if (vv.length) {
      const { error } = await supabase.from('product_variants').insert(vv.map((x, i) => ({ product_id: pid, pieces: Number(x.pieces), price: Number(x.price), total_weight_g: x.weight ? Number(x.weight) : null, sort_order: i })))
      if (error) return setErr(error.message)
    }
    await supabase.from('product_allergens').delete().eq('product_id', pid!)
    const valid = lines.filter((l) => l.ingredient_id)
    if (valid.length) {
      const { error } = await supabase.from('product_ingredients')
        .insert(valid.map((l) => ({ product_id: pid, ingredient_id: l.ingredient_id, grams: Number(l.grams) > 0 ? Number(l.grams) : null, qty_note_ro: l.note_ro || null, qty_note_ru: l.note_ru || null, qty_note_en: l.note_en || null })))
      if (error) return setErr(error.message)
    }
    if (allergenIds.length) {
      const { error } = await supabase.from('product_allergens')
        .insert(allergenIds.map((a) => ({ product_id: pid, allergen_id: a })))
      if (error) return setErr(error.message)
    }
    nav('/admin')
  }

  return (
    <form onSubmit={save} className="form">
      <h1>{id ? 'Editează produs' : 'Produs nou'}</h1>
      <TrInputs label="Nume" values={name} onChange={(l, v) => setName({ ...name, [l]: v })} />
      <TrInputs label="Descriere" multiline values={description} onChange={(l, v) => setDescription({ ...description, [l]: v })} />
      <div className="row">
        <input type="number" step="0.01" placeholder="Preț (lei)" value={price} onChange={(e) => setPrice(e.target.value)} required />
        <input type="number" placeholder="Gramaj total (g)" value={weight} onChange={(e) => setWeight(e.target.value)} />
        <input type="number" placeholder="Bucăți (gol = nu se afișează)" value={pieces} onChange={(e) => setPieces(e.target.value)} />
      </div>
      <select value={categoryId} onChange={(e) => setCategoryId(e.target.value)}>
        <option value="">— Categorie —</option>
        {cats.map((c) => <option key={c.id} value={c.id}>{c.name_ro}</option>)}
      </select>
      <label>Poză: <input type="file" accept="image/*" onChange={(e) => e.target.files?.[0] && upload(e.target.files[0])} /></label>
      {imageUrl && <img src={imageUrl} alt="" width={120} />}
      <label><input type="checkbox" checked={available} onChange={(e) => setAvailable(e.target.checked)} /> Disponibil</label>

      <h3>Variante de porție (opțional)</h3>
      <small>Dacă nu adaugi variante, se afișează porția implicită (bucăți + preț de mai sus; implicit 8 buc).</small>
      {variants.map((x, i) => (
        <div className="row" key={i}>
          <input type="number" placeholder="Buc" value={x.pieces} onChange={(e) => setVariants(variants.map((y, j) => j === i ? { ...y, pieces: e.target.value } : y))} />
          <input type="number" step="0.01" placeholder="Preț (lei)" value={x.price} onChange={(e) => setVariants(variants.map((y, j) => j === i ? { ...y, price: e.target.value } : y))} />
          <input type="number" placeholder="Gramaj (g)" value={x.weight} onChange={(e) => setVariants(variants.map((y, j) => j === i ? { ...y, weight: e.target.value } : y))} />
          <button type="button" onClick={() => setVariants(variants.filter((_, j) => j !== i))}>×</button>
        </div>
      ))}
      <button type="button" onClick={() => setVariants([...variants, { pieces: '', price: '', weight: '' }])}>+ Variantă</button>

      <h3>Ingrediente (gramaj / cantitate)</h3>
      {lines.map((l, i) => (
        <div className="row" key={i}>
          <select value={l.ingredient_id} onChange={(e) => setLines(lines.map((x, j) => j === i ? { ...x, ingredient_id: e.target.value } : x))}>
            <option value="">— ingredient —</option>
            {allIngs.map((g) => <option key={g.id} value={g.id}>{g.name_ro}</option>)}
          </select>
          <input type="number" step="0.1" placeholder="g" value={l.grams} onChange={(e) => setLines(lines.map((x, j) => j === i ? { ...x, grams: e.target.value } : x))} />
          <button type="button" onClick={() => setLines(lines.filter((_, j) => j !== i))}>×</button>
          {(['ro', 'ru', 'en'] as const).map((lg) => (
            <input key={lg} placeholder={`Notă cantitate ${lg.toUpperCase()} (ex: 3 buc)`} value={l[`note_${lg}`]} style={{ width: '32%' }}
              onChange={(e) => setLines(lines.map((x, j) => j === i ? { ...x, [`note_${lg}`]: e.target.value } : x))} />
          ))}
        </div>
      ))}
      <small>Gramajul poate rămâne gol dacă cantitatea e într-o notă (ex: „1 foaie", „50–60 g") sau nu e specificată.</small>
      <button type="button" onClick={() => setLines([...lines, { ingredient_id: '', grams: '', note_ro: '', note_ru: '', note_en: '' }])}>+ Ingredient</button>

      <h3>Alergeni</h3>
      <div className="checks">
        {allAllergens.map((a) => (
          <label key={a.id}>
            <input type="checkbox" checked={allergenIds.includes(a.id)}
              onChange={(e) => setAllergenIds(e.target.checked ? [...allergenIds, a.id] : allergenIds.filter((x) => x !== a.id))} />
            {a.name_ro}
          </label>
        ))}
      </div>
      {err && <p className="err">{err}</p>}
      <button>Salvează</button>
    </form>
  )
}
