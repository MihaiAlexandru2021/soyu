-- Băuturi: variante pe volum (330 ml / 500 ml / 1 L), gusturi (fără gramaj) și ordinea categoriilor. Rulează o singură dată.

-- 1) o variantă poate fi definită doar prin volum/gramaj (fără bucăți)
alter table product_variants alter column pieces drop not null;
alter table product_variants drop constraint if exists product_variants_product_id_pieces_key;
alter table product_variants drop constraint if exists product_variants_has_size;
alter table product_variants add constraint product_variants_has_size check (pieces is not null or total_weight_g is not null);
drop index if exists product_variants_uq;
create unique index product_variants_uq on product_variants (product_id, coalesce(pieces, 0), coalesce(total_weight_g, 0));

-- 2) gusturi (variante fără gramaj și fără preț propriu), ex: Cola, Fanta, Sprite
create table if not exists product_flavors (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references products(id) on delete cascade,
  name_ro text not null, name_ru text, name_en text,
  sort_order int not null default 0
);
alter table product_flavors enable row level security;
drop policy if exists "public read" on product_flavors;
drop policy if exists "admin write" on product_flavors;
create policy "public read" on product_flavors for select using (true);
create policy "admin write" on product_flavors for all using (is_admin()) with check (is_admin());

-- 3) ordinea categoriilor: "de autor" printre primele, apoi restul mâncării (în ordinea existentă), băuturile la sfârșit.
--    Se renumerotează 1..n; poate fi rulat de mai multe ori. Ordinea se poate schimba apoi din admin cu ↑ ↓.
with ranked as (
  select id, row_number() over (
    order by case
      when lower(name_ro) like '%autor%' or lower(coalesce(name_en, '')) like '%signature%' then 0
      when lower(name_ro) similar to '%(băutur|bautur|suc|drink)%' or lower(coalesce(name_en, '')) similar to '%(drink|beverage|juice)%' or lower(coalesce(name_ru, '')) like '%напит%' then 2
      else 1 end,
    sort_order, name_ro) as rn
  from categories
)
update categories c set sort_order = r.rn from ranked r where r.id = c.id;
