-- Rulează în Supabase SQL Editor (doar citește). Arată ce lipsește din baza ta de date.
select
  (select count(*) from information_schema.columns where table_schema='public' and table_name='categories' and column_name='name_ru')        as are_limba_ru,       -- trebuie 1
  (select count(*) from information_schema.tables  where table_schema='public' and table_name='product_variants')                            as are_product_variants, -- trebuie 1
  (select count(*) from information_schema.columns where table_schema='public' and table_name='product_ingredients' and column_name='qty_note_ro') as are_note_cantitate, -- trebuie 1
  (select is_nullable from information_schema.columns where table_schema='public' and table_name='products' and column_name='pieces')       as pieces_nullable,    -- trebuie YES
  (select is_nullable from information_schema.columns where table_schema='public' and table_name='product_ingredients' and column_name='grams') as grams_nullable,   -- trebuie YES
  (select count(*) from public.products)    as nr_produse,      -- 19 după seed
  (select count(*) from public.categories)  as nr_categorii;    -- 5 după seed
