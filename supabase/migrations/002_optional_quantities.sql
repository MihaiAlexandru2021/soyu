-- Migrare pentru cine a rulat deja schema.sql inițială. Rulează o singură dată în SQL Editor.
-- 1) bucățile devin opționale (ex: WOK nu are "bucăți"); NULL = nu se afișează
alter table products alter column pieces drop not null;
alter table products alter column pieces drop default; -- fără 8 implicit: băuturile/deserturile nu au bucăți

-- 2) gramajul unui ingredient poate lipsi; cantitatea se poate exprima printr-o notă pe limbă
--    (ex: "1 foaie", "3 buc", "50–60 g"). Un ingredient fără gramaj și fără notă = cantitate nespecificată.
alter table product_ingredients alter column grams drop not null;
alter table product_ingredients
  add column if not exists qty_note_ro text,
  add column if not exists qty_note_ru text,
  add column if not exists qty_note_en text;
