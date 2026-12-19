-- SOYU — băuturi din factură. Rulează în Supabase SQL Editor (după migrările 005 și 006). Se poate rula de mai multe ori.
-- Volumul e în ml (unit = 'ml'). Prețurile nu sunt în factură: preț 0 și is_available = false, adică NU apar în meniu
-- până completezi prețul în admin și bifezi „Disponibil”.

-- 1) Categorii (la sfârșitul listei)
insert into categories (name_ro, name_ru, name_en, sort_order)
select v.ro, v.ru, v.en, (select coalesce(max(sort_order), 0) from categories) + v.n
from (values
  ('Sucuri și nectaruri', 'Соки и нектары', 'Juices and nectars', 1),
  ('Apă minerală', 'Минеральная вода', 'Mineral water', 2),
  ('Vinuri', 'Вина', 'Wines', 3),
  ('Spumante', 'Игристые вина', 'Sparkling wines', 4),
  ('Divin', 'Дивин', 'Divin (Moldovan brandy)', 5)
) as v(ro, ru, en, n)
on conflict do nothing;

-- 2) Produse (volumul implicit în ml; apa are și variante mai jos)
insert into products (category_id, name_ro, name_ru, name_en, description_ro, description_ru, description_en, price, total_weight_g, unit, is_available, sort_order)
select (select c.id from categories c where lower(btrim(c.name_ro)) = lower(v.cat)),
       v.ro, v.ru, v.en, v.dro, v.dru, v.den, 0, v.ml, 'ml', false,
       (select coalesce(max(sort_order), 0) from products) + v.n
from (values
  ('Sucuri și nectaruri', 'Tymbark Mix', 'Tymbark Mix', 'Tymbark Mix', null, null, null, 250::int, 1),
  ('Sucuri și nectaruri', 'Tymbark', 'Tymbark', 'Tymbark', null, null, null, 250::int, 2),
  ('Sucuri și nectaruri', 'Tymbark nectar', 'Tymbark нектар', 'Tymbark nectar', null, null, null, 1000::int, 3),
  ('Sucuri și nectaruri', 'Tymbark Fructele lumii', 'Tymbark Фрукты мира', 'Tymbark Fruits of the World', null, null, null, 1000::int, 4),
  ('Sucuri și nectaruri', 'TEDI', 'TEDI', 'TEDI', null, null, null, 200::int, 5),
  ('Apă minerală', 'Bucovina apă minerală naturală plată', 'Bucovina природная минеральная вода негазированная', 'Bucovina natural still mineral water', null, null, null, 330::int, 6),
  ('Apă minerală', 'Bucovina apă minerală naturală carbogazoasă', 'Bucovina природная минеральная вода газированная', 'Bucovina natural sparkling mineral water', null, null, null, 330::int, 7),
  ('Vinuri', 'Ampre vin roșu sec', 'Ampre красное сухое вино', 'Ampre dry red wine', 'Din Rară Neagră, Merlot și Saperavi.', 'Из Рара Нягрэ, Мерло и Саперави.', 'From Rară Neagră, Merlot and Saperavi.', 750::int, 8),
  ('Vinuri', 'Ampre vin alb sec', 'Ampre белое сухое вино', 'Ampre dry white wine', 'Din Viorica, Riesling și Chardonnay.', 'Из Виорики, Рислинга и Шардоне.', 'From Viorica, Riesling and Chardonnay.', 750::int, 9),
  ('Vinuri', 'Ampre vin roze sec', 'Ampre розовое сухое вино', 'Ampre dry rosé wine', 'Din Fetească Neagră, Merlot și Pinot Noir.', 'Из Фетяски Нягрэ, Мерло и Пино Нуар.', 'From Fetească Neagră, Merlot and Pinot Noir.', 750::int, 10),
  ('Vinuri', 'Aparte vin roșu sec Ancellotta', 'Aparte красное сухое вино Анчеллотта', 'Aparte dry red wine Ancellotta', 'Soi Ancellotta.', 'Сорт Анчеллотта.', 'Ancellotta variety.', 750::int, 11),
  ('Vinuri', 'Aparte vin alb sec Chardonnay', 'Aparte белое сухое вино Шардоне', 'Aparte dry white wine Chardonnay', 'DOP Dealul Cravet (denumire de origine protejată).', 'DOP Dealul Cravet (защищённое наименование места происхождения).', 'PDO Dealul Cravet (protected designation of origin).', 750::int, 12),
  ('Vinuri', 'Aparte vin alb sec Sauvignon Blanc', 'Aparte белое сухое вино Совиньон Блан', 'Aparte dry white wine Sauvignon Blanc', 'DOP Dealul Cravet (denumire de origine protejată).', 'DOP Dealul Cravet (защищённое наименование места происхождения).', 'PDO Dealul Cravet (protected designation of origin).', 750::int, 13),
  ('Spumante', 'Mionetto MO Prosecco extra sec', 'Mionetto MO Просекко экстра драй', 'Mionetto MO Prosecco extra dry', 'Prosecco spumant alb extra sec.', 'Игристое белое вино Просекко, экстра драй.', 'Sparkling white Prosecco, extra dry.', 750::int, 14),
  ('Spumante', 'Mionetto Prosecco brut Treviso DOC', 'Mionetto Просекко брют Тревизо DOC', 'Mionetto Prosecco brut Treviso DOC', 'Prosecco spumant alb brut, DOC Treviso.', 'Игристое белое вино Просекко, брют, DOC Тревизо.', 'Sparkling white Prosecco, brut, Treviso DOC.', null::int, 15),
  ('Spumante', 'Rădăcini Blanc de Blancs', 'Rădăcini Блан де Блан', 'Rădăcini Blanc de Blancs', 'Vin spumant alb brut.', 'Игристое белое вино, брют.', 'Sparkling white wine, brut.', 750::int, 16),
  ('Spumante', 'Rădăcini Blanc de Noir', 'Rădăcini Блан де Нуар', 'Rădăcini Blanc de Noir', 'Vin spumant alb brut.', 'Игристое белое вино, брют.', 'Sparkling white wine, brut.', 750::int, 17),
  ('Spumante', 'Rădăcini Fetească Albă', 'Rădăcini Фетяска Албэ', 'Rădăcini Fetească Albă', 'Vin spumant alb brut.', 'Игристое белое вино, брют.', 'Sparkling white wine, brut.', 750::int, 18),
  ('Spumante', 'Rădăcini Viorica', 'Rădăcini Виорика', 'Rădăcini Viorica', 'Vin spumant alb brut.', 'Игристое белое вино, брют.', 'Sparkling white wine, brut.', 750::int, 19),
  ('Spumante', 'Rădăcini Vero di Moscato', 'Rădăcini Веро ди Москато', 'Rădăcini Vero di Moscato', 'Vin spumant alb dulce, aromat.', 'Игристое белое вино, сладкое, ароматное.', 'Sparkling white wine, sweet, aromatic.', 750::int, 20),
  ('Spumante', 'Rădăcini Vero di Moscato Rosé', 'Rădăcini Веро ди Москато Розе', 'Rădăcini Vero di Moscato Rosé', 'Vin spumant roze dulce, aromat.', 'Игристое розовое вино, сладкое, ароматное.', 'Sparkling rosé wine, sweet, aromatic.', 750::int, 21),
  ('Divin', 'Legenda Moldovei Divin 5 ani', 'Legenda Moldovei Дивин 5 лет', 'Legenda Moldovei Divin 5 years', null, null, null, 500::int, 22),
  ('Divin', 'Legenda Moldovei Divin 7 ani', 'Legenda Moldovei Дивин 7 лет', 'Legenda Moldovei Divin 7 years', null, null, null, 500::int, 23)
) as v(cat, ro, ru, en, dro, dru, den, ml, n)
where not exists (select 1 from products x where lower(btrim(x.name_ro)) = lower(v.ro));

-- 3) Gusturi (fără preț/gramaj propriu)
insert into product_flavors (product_id, name_ro, name_ru, name_en, sort_order)
select p.id, v.ro, v.ru, v.en, v.n
from (values
  ('Tymbark Mix', 'Cactus-Lime-Măr', 'Кактус-лайм-яблоко', 'Cactus-Lime-Apple', 1),
  ('Tymbark Mix', 'Măr-Zmeură-Mentă', 'Яблоко-малина-мята', 'Apple-Raspberry-Mint', 2),
  ('Tymbark Mix', 'Măr-Vișine', 'Яблоко-вишня', 'Apple-Cherry', 3),
  ('Tymbark Mix', 'Măr-Mure-Aloe', 'Яблоко-ежевика-алоэ', 'Apple-Blackberry-Aloe', 4),
  ('Tymbark Mix', 'Afine-Mentă', 'Черника-мята', 'Blueberry-Mint', 5),
  ('Tymbark Mix', 'Mango-Mentă', 'Манго-мята', 'Mango-Mint', 6),
  ('Tymbark', 'Măr verde', 'Зелёное яблоко', 'Green apple', 1),
  ('Tymbark', 'Piersici', 'Персик', 'Peach', 2),
  ('Tymbark', 'Portocale', 'Апельсин', 'Orange', 3),
  ('Tymbark', 'Vișine-Măr', 'Вишня-яблоко', 'Cherry-Apple', 4),
  ('Tymbark nectar', 'Piersici', 'Персик', 'Peach', 1),
  ('Tymbark nectar', 'Măr', 'Яблоко', 'Apple', 2),
  ('Tymbark nectar', 'Măr verde', 'Зелёное яблоко', 'Green apple', 3),
  ('Tymbark nectar', 'Ananas', 'Ананас', 'Pineapple', 4),
  ('Tymbark nectar', 'Tomate', 'Томат', 'Tomato', 5),
  ('Tymbark Fructele lumii', 'Cactus', 'Кактус', 'Cactus', 1),
  ('Tymbark Fructele lumii', 'Merișoare', 'Клюква', 'Cranberry', 2),
  ('Tymbark Fructele lumii', 'Mango', 'Манго', 'Mango', 3),
  ('TEDI', 'Piersici-Morcov-Măr', 'Персик-морковь-яблоко', 'Peach-Carrot-Apple', 1),
  ('TEDI', 'Zmeură-Morcov-Măr', 'Малина-морковь-яблоко', 'Raspberry-Carrot-Apple', 2),
  ('TEDI', 'Multivitamine', 'Мультивитамин', 'Multivitamin', 3)
) as v(prod, ro, ru, en, n)
join products p on lower(btrim(p.name_ro)) = lower(v.prod)
where not exists (select 1 from product_flavors x where x.product_id = p.id and lower(btrim(x.name_ro)) = lower(v.ro));

-- 4) Variante de volum (apă: 330 / 500 ml)
insert into product_variants (product_id, price, total_weight_g, sort_order)
select p.id, 0, v.ml, v.n
from (values
  ('Bucovina apă minerală naturală plată', 330, 1),
  ('Bucovina apă minerală naturală plată', 500, 2),
  ('Bucovina apă minerală naturală carbogazoasă', 330, 1),
  ('Bucovina apă minerală naturală carbogazoasă', 500, 2)
) as v(prod, ml, n)
join products p on lower(btrim(p.name_ro)) = lower(v.prod)
on conflict do nothing;

-- Exemplu de completare a prețurilor:
-- update products set price = 12, is_available = true where name_ro = 'Tymbark Mix';
-- update product_variants set price = 10 where total_weight_g = 330 and product_id = (select id from products where name_ro = 'Bucovina apă minerală naturală plată');
