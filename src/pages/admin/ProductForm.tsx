import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { supabase } from '../../lib/supabase'
import TrInputs from '../../components/TrInputs'
import { useA } from '../../lib/admin-i18n'
import { tr, useLang } from '../../lib/i18n'
import { Alert, Button, Checkbox, Field, FileInput, Input, PageHeader, Select } from '../../ui'
import type { Allergen, Category, Ingredient } from '../../lib/types'

type Line = { ingredient_id: string; grams: string; note_ro: string; note_ru: string; note_en: string }
type Variant = { pieces: string; price: string; weight: string }
type Flavor = { ro: string; ru: string; en: string }

export default function ProductForm() {
  const { id } = useParams()
  const nav = useNavigate()
  const a = useA()
  const { lang } = useLang()
  const [nameBad, setNameBad] = useState(false)
  const [cats, setCats] = useState<Category[]>([])
  const [allIngs, setAllIngs] = useState<Ingredient[]>([])
  const [allAllergens, setAllAllergens] = useState<Allergen[]>([])

  const empty = { ro: '', en: '', ru: '' }
  const [name, setName] = useState<Record<string, string>>(empty)
  const [description, setDescription] = useState<Record<string, string>>(empty)
  const [price, setPrice] = useState('')
  const [weight, setWeight] = useState('')
  const [unit, setUnit] = useState<'g' | 'ml'>('g')
  const [pieces, setPieces] = useState('')
  const [categoryId, setCategoryId] = useState('')
  const [imageUrl, setImageUrl] = useState('')
  const [available, setAvailable] = useState(true)
  const [soon, setSoon] = useState(false)
  const [lines, setLines] = useState<Line[]>([])
  const [variants, setVariants] = useState<Variant[]>([])
  const [flavors, setFlavors] = useState<Flavor[]>([])
  const [allergenIds, setAllergenIds] = useState<number[]>([])
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)
  const [fileName, setFileName] = useState('')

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
      const { data: p, error: loadErr } = await supabase
        .from('products')
        .select('*, product_ingredients(ingredient_id, grams, qty_note_ro, qty_note_ru, qty_note_en), product_allergens(allergen_id), product_variants(pieces, price, total_weight_g, sort_order)')
        .eq('id', id)
        .single()
      if (!p) { if (loadErr) setErr(loadErr.message); return }
      // gusturile separat: dacă tabelul lipsește (migrarea 006 nerulată), restul formularului se populează oricum
      const fl = await supabase.from('product_flavors').select('name_ro, name_ru, name_en, sort_order').eq('product_id', id)
      setName({ ro: p.name_ro ?? '', en: p.name_en ?? '', ru: p.name_ru ?? '' })
      setDescription({ ro: p.description_ro ?? '', en: p.description_en ?? '', ru: p.description_ru ?? '' });
       setPrice(String(p.price))
      setWeight(p.total_weight_g?.toString() ?? ''); setUnit(p.unit === 'ml' ? 'ml' : 'g'); setPieces(p.pieces?.toString() ?? '')
      setCategoryId(p.category_id ?? ''); setImageUrl(p.image_url ?? ''); setAvailable(p.is_available); setSoon(!!p.coming_soon)
      setLines(p.product_ingredients.map((x: any) => ({ ingredient_id: x.ingredient_id, grams: x.grams == null ? '' : String(x.grams), note_ro: x.qty_note_ro ?? '', note_ru: x.qty_note_ru ?? '', note_en: x.qty_note_en ?? '' })))
      setVariants(p.product_variants.sort((a: any, b: any) => (a.pieces ?? 0) - (b.pieces ?? 0) || (a.total_weight_g ?? 0) - (b.total_weight_g ?? 0)).map((x: any) => ({ pieces: x.pieces == null ? '' : String(x.pieces), price: String(x.price), weight: x.total_weight_g?.toString() ?? '' })))
      setFlavors(((fl.data as any[]) ?? []).sort((a: any, b: any) => a.sort_order - b.sort_order).map((x: any) => ({ ro: x.name_ro ?? '', ru: x.name_ru ?? '', en: x.name_en ?? '' })))
      setAllergenIds(p.product_allergens.map((x: any) => x.allergen_id))
    })()
  }, [id])

  async function upload(file: File) {
    setErr(''); setBusy(true); setFileName(file.name)
    const path = `${crypto.randomUUID()}-${file.name.replace(/[^\w.-]/g, '_')}`
    const { error } = await supabase.storage.from('product-images').upload(path, file)
    setBusy(false)
    if (error) return setErr(error.message)
    setImageUrl(supabase.storage.from('product-images').getPublicUrl(path).data.publicUrl)
  }

  // Coloană lipsă (migrare nerulată) => mesaj clar în loc de eroarea brută PostgREST.
  const dbErr = (m: string) => { const c = /coming_soon/.exec(m); return c ? a.needMigration('coming_soon') : m }

  async function save(e: React.FormEvent) {
    e.preventDefault()
    setErr('')
    if (!name.ro.trim()) { setNameBad(false); setTimeout(() => setNameBad(true)); return setErr(a.nameRequired) }
    setNameBad(false)
    const row = {
      name_ro: name.ro, name_en: name.en || null, name_ru: name.ru || null,
      description_ro: description.ro || null, description_en: description.en || null, description_ru: description.ru || null,
      price: Number(price),
      total_weight_g: weight ? Number(weight) : null, unit, pieces: pieces ? Number(pieces) : null,
      category_id: categoryId || null, image_url: imageUrl || null, is_available: available, coming_soon: soon,
    }
    let pid = id
    if (id) {
      const { error } = await supabase.from('products').update(row).eq('id', id)
      if (error) return setErr(dbErr(error.message))
    } else {
      const { data, error } = await supabase.from('products').insert(row).select('id').single()
      if (error) return setErr(dbErr(error.message))
      pid = data.id
    }
    // înlocuiește relațiile
    await supabase.from('product_ingredients').delete().eq('product_id', pid!)
    await supabase.from('product_variants').delete().eq('product_id', pid!)
    const vv = variants.filter((x) => (Number(x.pieces) > 0 || Number(x.weight) > 0) && x.price !== '')
    if (vv.length) {
      const { error } = await supabase.from('product_variants').insert(vv.map((x, i) => ({ product_id: pid, pieces: Number(x.pieces) > 0 ? Number(x.pieces) : null, price: Number(x.price), total_weight_g: x.weight ? Number(x.weight) : null, sort_order: i })))
      if (error) return setErr(error.message)
    }
    await supabase.from('product_flavors').delete().eq('product_id', pid!)
    const ff = flavors.filter((x) => x.ro.trim())
    if (ff.length) {
      const { error } = await supabase.from('product_flavors').insert(ff.map((x, i) => ({ product_id: pid, name_ro: x.ro.trim(), name_ru: x.ru.trim() || null, name_en: x.en.trim() || null, sort_order: i })))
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

  const setVar = (i: number, k: keyof Variant, v: string) => setVariants(variants.map((y, j) => (j === i ? { ...y, [k]: v } : y)))
  const setLine = (i: number, k: keyof Line, v: string) => setLines(lines.map((x, j) => (j === i ? { ...x, [k]: v } : x)))

  return (
    <form onSubmit={save} className="ui-form ui-stack">
      <PageHeader title={id ? a.editProduct : a.newProduct} />
      <TrInputs label={a.name} invalid={nameBad} values={name} onChange={(l, v) => setName({ ...name, [l]: v })} />
      <TrInputs label={a.description} multiline values={description} onChange={(l, v) => setDescription({ ...description, [l]: v })} />
      <div className="ui-row">
        <Field label={a.priceLei} className="ui-grow"><Input type="number" step="0.01" value={price} onChange={(e) => setPrice(e.target.value)} required /></Field>
        <Field label={a.totalWeight} className="ui-grow"><Input type="number" value={weight} onChange={(e) => setWeight(e.target.value)} /></Field>
        <Field label={a.unitLabel}>
          <Select value={unit} onChange={(e) => setUnit(e.target.value as 'g' | 'ml')}>
            <option value="g">g</option>
            <option value="ml">ml</option>
          </Select>
        </Field>
        <Field label={a.piecesDefault} className="ui-grow"><Input type="number" value={pieces} onChange={(e) => setPieces(e.target.value)} /></Field>
      </div>
      <Field label={a.category}>
        <Select value={categoryId} onChange={(e) => setCategoryId(e.target.value)}>
          <option value="">{a.categoryPh}</option>
          {cats.map((c) => <option key={c.id} value={c.id}>{tr(c, 'name', lang)}</option>)}
        </Select>
      </Field>
      <Field label={a.photo}>
        <FileInput label={a.choosePhoto} empty={a.noPhoto} accept="image/*" name={busy ? a.uploading : fileName} busy={busy} onFile={upload} />
      </Field>
      {imageUrl && (
        <div className="ui-preview">
          <img className="ui-thumb" src={imageUrl} alt="" />
          <Button size="sm" variant="ghost" icon aria-label={a.removePhoto} title={a.removePhoto} onClick={() => { setImageUrl(''); setFileName('') }}>×</Button>
        </div>
      )}
      <Checkbox checked={available} onChange={(e) => setAvailable(e.target.checked)} label={a.availableCb} />
      <Checkbox checked={soon} onChange={(e) => setSoon(e.target.checked)} label={a.comingSoonCb} />

      <h3 className="ui-section-title">{a.variantsTitle}</h3>
      <p className="ui-hint">{a.variantsHint}</p>
      {variants.map((x, i) => (
        <div className="ui-line" key={i}>
          <Input className="ui-grow" type="number" placeholder={a.pcsShort} value={x.pieces} onChange={(e) => setVar(i, 'pieces', e.target.value)} />
          <Input className="ui-grow" type="number" step="0.01" placeholder={a.priceLei} value={x.price} onChange={(e) => setVar(i, 'price', e.target.value)} />
          <Input className="ui-grow" type="number" placeholder={a.weightG} value={x.weight} onChange={(e) => setVar(i, 'weight', e.target.value)} />
          <Button size="sm" variant="danger" aria-label={a.delVariant} onClick={() => setVariants(variants.filter((_, j) => j !== i))}>×</Button>
        </div>
      ))}
      <div><Button variant="secondary" size="sm" onClick={() => setVariants([...variants, { pieces: '', price: '', weight: '' }])}>{a.variant}</Button></div>

      <h3 className="ui-section-title">{a.flavorsTitle}</h3>
      <p className="ui-hint">{a.flavorsHint}</p>
      {flavors.map((f, i) => (
        <div className="ui-line" key={i}>
          <div className="ui-grow">
            <TrInputs compact label={a.flavorName} values={f} onChange={(lg, v) => setFlavors(flavors.map((y, j) => (j === i ? { ...y, [lg]: v } : y)))} />
          </div>
          <Button size="sm" variant="danger" aria-label={a.delFlavor} onClick={() => setFlavors(flavors.filter((_, j) => j !== i))}>×</Button>
        </div>
      ))}
      <div><Button variant="secondary" size="sm" onClick={() => setFlavors([...flavors, { ro: '', ru: '', en: '' }])}>{a.addFlavor}</Button></div>

      <h3 className="ui-section-title">{a.ingredientsTitle}</h3>
      {lines.map((l, i) => (
        <div className="ui-line" key={i}>
          <Select className="ui-grow" value={l.ingredient_id} onChange={(e) => setLine(i, 'ingredient_id', e.target.value)}>
            <option value="">{a.ingredientPh}</option>
            {[...allIngs].sort((x, y) => tr(x, 'name', lang).localeCompare(tr(y, 'name', lang), lang)).map((g) => <option key={g.id} value={g.id}>{tr(g, 'name', lang)}</option>)}
          </Select>
          <Input className="ui-g" type="number" step="0.1" placeholder="g" value={l.grams} onChange={(e) => setLine(i, 'grams', e.target.value)} />
          <Button size="sm" variant="danger" aria-label={a.delIngredient} onClick={() => setLines(lines.filter((_, j) => j !== i))}>×</Button>
          <TrInputs compact label={a.qtyNoteLabel} placeholder={a.qtyNotePh}
            values={{ ro: l.note_ro, ru: l.note_ru, en: l.note_en }} onChange={(lg, v) => setLine(i, `note_${lg}` as keyof Line, v)} />
        </div>
      ))}
      <p className="ui-hint">{a.qtyHint}</p>
      <div><Button variant="secondary" size="sm" onClick={() => setLines([...lines, { ingredient_id: '', grams: '', note_ro: '', note_ru: '', note_en: '' }])}>{a.ingredient}</Button></div>

      <h3 className="ui-section-title">{a.allergens}</h3>
      {!allAllergens.length && <p className="ui-hint">{a.allergenNone}</p>}
      <div className="ui-checks">
        {allAllergens.map((a) => (
          <Checkbox key={a.id} label={tr(a, 'name', lang)} checked={allergenIds.includes(a.id)}
            onChange={(e) => setAllergenIds(e.target.checked ? [...allergenIds, a.id] : allergenIds.filter((x) => x !== a.id))} />
        ))}
      </div>
      {err && <Alert kind="error">{err}</Alert>}
      <div className="ui-row ui-formbar">
        <Button type="submit" disabled={busy}>{a.save}</Button>
        <Button variant="ghost" onClick={() => nav('/admin')}>{a.cancel}</Button>
      </div>
    </form>
  )
}
