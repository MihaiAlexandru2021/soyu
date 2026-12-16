-- Nume unice (fără diferență de majuscule/spații) pentru categorii, ingrediente și alergeni.
-- Rulează o singură dată în Supabase SQL Editor.
--
-- PAS 1 (doar citește): dacă are rânduri, ai dubluri. Rezolvă-le din admin (redenumește sau șterge) ÎNAINTE de pasul 2.
--   select 'categories' t, lower(btrim(name_ro)) n, count(*) from categories group by 2 having count(*) > 1
--   union all select 'ingredients', lower(btrim(name_ro)), count(*) from ingredients group by 2 having count(*) > 1
--   union all select 'allergens', lower(btrim(name_ro)), count(*) from allergens group by 2 having count(*) > 1;
--
-- PAS 2:
create unique index if not exists categories_name_ro_uq  on categories  (lower(btrim(name_ro)));
create unique index if not exists ingredients_name_ro_uq on ingredients (lower(btrim(name_ro)));
create unique index if not exists allergens_name_ro_uq   on allergens   (lower(btrim(name_ro)));
