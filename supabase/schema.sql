-- Rulează în Supabase: SQL Editor -> New query -> Run.
-- SECURITATE: citirea e publică (meniul), scrierea doar pentru utilizatorii din tabela `admins`.
-- Nu se stochează date personale ale clienților în această schema.

-- Limbi: ro (obligatoriu, fallback), ru, en
create table categories (
  id uuid primary key default gen_random_uuid(),
  name_ro text not null, name_ru text, name_en text,
  sort_order int not null default 0
);

create table allergens (
  id serial primary key,
  name_ro text not null unique, name_ru text, name_en text
);

create table ingredients (
  id uuid primary key default gen_random_uuid(),
  name_ro text not null unique, name_ru text, name_en text
);

-- Nume unice, indiferent de majuscule/spații (ingredients/allergens au și UNIQUE exact pe name_ro)
create unique index categories_name_ro_uq  on categories  (lower(btrim(name_ro)));
create unique index ingredients_name_ro_uq on ingredients (lower(btrim(name_ro)));
create unique index allergens_name_ro_uq   on allergens   (lower(btrim(name_ro)));

create table products (
  id uuid primary key default gen_random_uuid(),
  category_id uuid references categories(id) on delete set null,
  name_ro text not null, name_ru text, name_en text,
  description_ro text, description_ru text, description_en text,
  price numeric(8,2) not null check (price >= 0),
  total_weight_g int check (total_weight_g > 0),  -- gramaj total porție
  pieces int check (pieces > 0), -- nr. bucăți (opțional: băuturi, deserturi etc. nu au bucăți)
  image_url text,
  is_available boolean not null default true,
  coming_soon boolean not null default false, -- "în curând": placeholder în loc de poză
  unit text not null default 'g' check (unit in ('g','ml')), -- unitatea pentru total_weight_g: grame sau mililitri
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

-- variante de porție (ex: 8 / 16 buc). Dacă un produs nu are rânduri aici, se afișează porția implicită din products.
create table product_variants (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references products(id) on delete cascade,
  pieces int check (pieces > 0), -- opțional: băuturile au variante doar pe volum
  price numeric(8,2) not null check (price >= 0),
  total_weight_g int check (total_weight_g > 0),
  sort_order int not null default 0,
  check (pieces is not null or total_weight_g is not null)
);
create unique index product_variants_uq on product_variants (product_id, coalesce(pieces, 0), coalesce(total_weight_g, 0));

-- gusturi (fără gramaj/preț propriu): ex. Cola, Fanta
create table product_flavors (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references products(id) on delete cascade,
  name_ro text not null, name_ru text, name_en text,
  sort_order int not null default 0
);

-- gramajul fiecărui ingredient dintr-un produs
create table product_ingredients (
  product_id uuid references products(id) on delete cascade,
  ingredient_id uuid references ingredients(id) on delete restrict,
  grams numeric(7,1) check (grams > 0),            -- poate lipsi (cantitate nespecificată sau exprimată în notă)
  qty_note_ro text, qty_note_ru text, qty_note_en text, -- ex: '1 foaie', '3 buc', '50–60 g'
  primary key (product_id, ingredient_id)
);

create table product_allergens (
  product_id uuid references products(id) on delete cascade,
  allergen_id int references allergens(id) on delete restrict,
  primary key (product_id, allergen_id)
);

-- utilizatori admin (se adaugă manual, vezi README)
create table admins (
  user_id uuid primary key references auth.users(id) on delete cascade
);

create or replace function is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from admins where user_id = auth.uid());
$$;

-- RLS
alter table categories enable row level security;
alter table allergens enable row level security;
alter table ingredients enable row level security;
alter table products enable row level security;
alter table product_variants enable row level security;
alter table product_flavors enable row level security;
alter table product_ingredients enable row level security;
alter table product_allergens enable row level security;
alter table admins enable row level security;

do $$
declare t text;
begin
  foreach t in array array['categories','allergens','ingredients','products','product_ingredients','product_allergens','product_variants','product_flavors'] loop
    execute format('create policy "public read" on %I for select using (true)', t);
    execute format('create policy "admin write" on %I for all using (is_admin()) with check (is_admin())', t);
  end loop;
end $$;

create policy "admin sees self" on admins for select using (user_id = auth.uid());

-- Alergeni UE (cei 14 din Reg. 1169/2011)
insert into allergens (name_ro, name_en, name_ru) values
 ('Cereale cu gluten','Cereals containing gluten','Злаки, содержащие глютен'),
 ('Crustacee','Crustaceans','Ракообразные'),
 ('Ouă','Eggs','Яйца'),
 ('Pește','Fish','Рыба'),
 ('Arahide','Peanuts','Арахис'),
 ('Soia','Soy','Соя'),
 ('Lapte','Milk','Молоко'),
 ('Fructe cu coajă','Tree nuts','Орехи'),
 ('Țelină','Celery','Сельдерей'),
 ('Muștar','Mustard','Горчица'),
 ('Susan','Sesame','Кунжут'),
 ('Dioxid de sulf și sulfiți','Sulphur dioxide and sulphites','Диоксид серы и сульфиты'),
 ('Lupin','Lupin','Люпин'),
 ('Moluște','Molluscs','Моллюски');

-- Storage pentru poze
insert into storage.buckets (id, name, public) values ('product-images','product-images', true)
on conflict do nothing;
create policy "public read images" on storage.objects for select using (bucket_id = 'product-images');
create policy "admin write images" on storage.objects for all
  using (bucket_id = 'product-images' and is_admin()) with check (bucket_id = 'product-images' and is_admin());
