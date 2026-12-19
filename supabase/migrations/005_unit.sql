-- Unitatea de măsură a porției: 'g' (implicit) sau 'ml' (sucuri, băuturi). Coloanele total_weight_g rămân și stochează
-- valoarea în unitatea aleasă (grame sau mililitri). Rulează o singură dată.
alter table products add column if not exists unit text not null default 'g';
alter table products drop constraint if exists products_unit_check;
alter table products add constraint products_unit_check check (unit in ('g', 'ml'));
