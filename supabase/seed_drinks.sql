-- ============================================================================
-- SOYU — băuturi (din factura furnizorului). Rulează în Supabase SQL Editor.
-- CERINȚE: schema.sql la zi + migrările 005_unit.sql și 006_drinks_variants_flavors.sql (unitatea ml, variante pe volum, gusturi).
-- Se poate rula de mai multe ori (id-uri fixe + ON CONFLICT DO NOTHING): nu dublează date.
--
-- IMPORTANT: prețurile NU sunt în factură (sunt prețuri de achiziție și, în poză, ascunse). Toate produsele
-- se inserează cu preț 0 și is_available = false, deci NU apar în meniu până nu completezi prețul în admin
-- și bifezi „Disponibil”. Imaginile lipsesc (se adaugă din admin).
-- Volumul se stochează în ml (products.unit = 'ml', total_weight_g = volumul în ml).
-- ============================================================================

-- Categorii (la sfârșitul listei; ordinea se poate schimba apoi din admin)
insert into categories (id, name_ro, name_ru, name_en, sort_order)
select v.id, v.ro, v.ru, v.en, (select coalesce(max(sort_order), 0) from categories) + v.n
from (values
  ('2a43d6f5-468c-5ca9-8fc1-684aa508ffd6'::uuid, 'Sucuri și nectaruri', 'Соки и нектары', 'Juices and nectars', 1),
  ('91ded008-28fd-5700-87b9-7a9319ec50de'::uuid, 'Apă minerală', 'Минеральная вода', 'Mineral water', 2),
  ('7f1c521b-a0c8-5013-abca-dfe67d81510c'::uuid, 'Vinuri', 'Вина', 'Wines', 3),
  ('e0d02d2f-afc0-5473-99e8-385a96871454'::uuid, 'Spumante', 'Игристые вина', 'Sparkling wines', 4),
  ('3650e88a-ba09-57b1-830b-ca663ceedc92'::uuid, 'Divin', 'Дивин', 'Divin (Moldovan brandy)', 5)
) as v(id, ro, ru, en, n)
on conflict do nothing;

-- Produse: preț 0 + indisponibil, până completezi prețurile
insert into products (id, category_id, name_ro, name_ru, name_en, description_ro, description_ru, description_en, price, total_weight_g, pieces, is_available, unit, sort_order)
select v.id, (select c.id from categories c where lower(btrim(c.name_ro)) = lower(v.cat) limit 1),
       v.ro, v.ru, v.en, v.dro, v.dru, v.den, 0, v.ml, null, false, 'ml',
       (select coalesce(max(sort_order), 0) from products) + v.n
from (values
  ('572b7432-8915-5979-8f79-5889c39c65b9'::uuid, 'Sucuri și nectaruri', 'Tymbark Mix', 'Tymbark Mix', 'Tymbark Mix', null, null, null, 250::int, 1),
  ('fd273b67-1352-5bdb-b247-39435d0f8874'::uuid, 'Sucuri și nectaruri', 'Tymbark', 'Tymbark', 'Tymbark', null, null, null, 250::int, 2),
  ('888f9236-c744-5fa4-a6a9-c0bbe8785735'::uuid, 'Sucuri și nectaruri', 'Tymbark nectar', 'Tymbark нектар', 'Tymbark nectar', null, null, null, 1000::int, 3),
  ('f945a023-b20b-5957-b2c0-256d50cca76c'::uuid, 'Sucuri și nectaruri', 'Tymbark Fructele lumii', 'Tymbark Фрукты мира', 'Tymbark Fruits of the World', null, null, null, 1000::int, 4),
  ('b15a21b4-b2fa-5895-91d1-cdac3a8189be'::uuid, 'Sucuri și nectaruri', 'TEDI', 'TEDI', 'TEDI', null, null, null, 200::int, 5),
  ('7fc7d196-5ac5-5fec-826c-cf086db3d48d'::uuid, 'Apă minerală', 'Bucovina apă minerală naturală plată', 'Bucovina природная минеральная вода негазированная', 'Bucovina natural still mineral water', null, null, null, 330::int, 6),
  ('dc649668-a47a-5cb0-a881-0ca33a38cb05'::uuid, 'Apă minerală', 'Bucovina apă minerală naturală carbogazoasă', 'Bucovina природная минеральная вода газированная', 'Bucovina natural sparkling mineral water', null, null, null, 330::int, 7),
  ('6ff13282-e252-50fe-97c0-dbe01b58a24a'::uuid, 'Vinuri', 'Ampre vin roșu sec', 'Ampre красное сухое вино', 'Ampre dry red wine', 'Din Rară Neagră, Merlot și Saperavi.', 'Из Рара Нягрэ, Мерло и Саперави.', 'From Rară Neagră, Merlot and Saperavi.', 750::int, 8),
  ('b41db602-4b01-5d59-969a-727aef64a7be'::uuid, 'Vinuri', 'Ampre vin alb sec', 'Ampre белое сухое вино', 'Ampre dry white wine', 'Din Viorica, Riesling și Chardonnay.', 'Из Виорики, Рислинга и Шардоне.', 'From Viorica, Riesling and Chardonnay.', 750::int, 9),
  ('9c92a0b6-4b4b-5e66-b379-4070394189eb'::uuid, 'Vinuri', 'Ampre vin roze sec', 'Ampre розовое сухое вино', 'Ampre dry rosé wine', 'Din Fetească Neagră, Merlot și Pinot Noir.', 'Из Фетяски Нягрэ, Мерло и Пино Нуар.', 'From Fetească Neagră, Merlot and Pinot Noir.', 750::int, 10),
  ('1326c674-bc57-598d-9c6b-6c05c96fd15a'::uuid, 'Vinuri', 'Aparte vin roșu sec Ancellotta', 'Aparte красное сухое вино Анчеллотта', 'Aparte dry red wine Ancellotta', 'Soi Ancellotta.', 'Сорт Анчеллотта.', 'Ancellotta variety.', 750::int, 11),
  ('72df12f4-8c67-5d39-9321-51da7dcbfa4c'::uuid, 'Vinuri', 'Aparte vin alb sec Chardonnay', 'Aparte белое сухое вино Шардоне', 'Aparte dry white wine Chardonnay', 'DOP Dealul Cravet (denumire de origine protejată).', 'DOP Dealul Cravet (защищённое наименование места происхождения).', 'PDO Dealul Cravet (protected designation of origin).', 750::int, 12),
  ('82e44b4d-b363-5f19-983b-3b8a3f55d092'::uuid, 'Vinuri', 'Aparte vin alb sec Sauvignon Blanc', 'Aparte белое сухое вино Совиньон Блан', 'Aparte dry white wine Sauvignon Blanc', 'DOP Dealul Cravet (denumire de origine protejată).', 'DOP Dealul Cravet (защищённое наименование места происхождения).', 'PDO Dealul Cravet (protected designation of origin).', 750::int, 13),
  ('a9644c48-cabd-5085-9b1c-7f8eb6b3f5cf'::uuid, 'Spumante', 'Mionetto MO Prosecco extra sec', 'Mionetto MO Просекко экстра драй', 'Mionetto MO Prosecco extra dry', 'Prosecco spumant alb extra sec.', 'Игристое белое вино Просекко, экстра драй.', 'Sparkling white Prosecco, extra dry.', 750::int, 14),
  ('7d75b979-ee7e-503e-b946-2d3c0c7aebd2'::uuid, 'Spumante', 'Mionetto Prosecco brut Treviso DOC', 'Mionetto Просекко брют Тревизо DOC', 'Mionetto Prosecco brut Treviso DOC', 'Prosecco spumant alb brut, DOC Treviso.', 'Игристое белое вино Просекко, брют, DOC Тревизо.', 'Sparkling white Prosecco, brut, Treviso DOC.', null::int, 15),
  ('444eba4d-2876-5b39-9d11-1b0a3e63f04e'::uuid, 'Spumante', 'Rădăcini Blanc de Blancs', 'Rădăcini Блан де Блан', 'Rădăcini Blanc de Blancs', 'Vin spumant alb brut.', 'Игристое белое вино, брют.', 'Sparkling white wine, brut.', 750::int, 16),
  ('9fb6c803-51c4-5f77-8b59-fd054ab73d74'::uuid, 'Spumante', 'Rădăcini Blanc de Noir', 'Rădăcini Блан де Нуар', 'Rădăcini Blanc de Noir', 'Vin spumant alb brut.', 'Игристое белое вино, брют.', 'Sparkling white wine, brut.', 750::int, 17),
  ('026ecfd4-c0eb-5d22-af76-e028254f28b0'::uuid, 'Spumante', 'Rădăcini Fetească Albă', 'Rădăcini Фетяска Албэ', 'Rădăcini Fetească Albă', 'Vin spumant alb brut.', 'Игристое белое вино, брют.', 'Sparkling white wine, brut.', 750::int, 18),
  ('5c7866cc-2f19-5de5-ac51-c19de1b60828'::uuid, 'Spumante', 'Rădăcini Viorica', 'Rădăcini Виорика', 'Rădăcini Viorica', 'Vin spumant alb brut.', 'Игристое белое вино, брют.', 'Sparkling white wine, brut.', 750::int, 19),
  ('c235c8c5-d2b4-5d1f-829b-ef2019a88a0d'::uuid, 'Spumante', 'Rădăcini Vero di Moscato', 'Rădăcini Веро ди Москато', 'Rădăcini Vero di Moscato', 'Vin spumant alb dulce, aromat.', 'Игристое белое вино, сладкое, ароматное.', 'Sparkling white wine, sweet, aromatic.', 750::int, 20),
  ('a3ccdbb3-1f22-5134-bb9b-2e01b8b5be3f'::uuid, 'Spumante', 'Rădăcini Vero di Moscato Rosé', 'Rădăcini Веро ди Москато Розе', 'Rădăcini Vero di Moscato Rosé', 'Vin spumant roze dulce, aromat.', 'Игристое розовое вино, сладкое, ароматное.', 'Sparkling rosé wine, sweet, aromatic.', 750::int, 21),
  ('1cfb9cad-9a03-51eb-9c70-599c1b8697ea'::uuid, 'Divin', 'Legenda Moldovei Divin 5 ani', 'Legenda Moldovei Дивин 5 лет', 'Legenda Moldovei Divin 5 years', null, null, null, 500::int, 22),
  ('9b07fd1e-4153-5b5a-8d41-b3796d139e7e'::uuid, 'Divin', 'Legenda Moldovei Divin 7 ani', 'Legenda Moldovei Дивин 7 лет', 'Legenda Moldovei Divin 7 years', null, null, null, 500::int, 23)
) as v(id, cat, ro, ru, en, dro, dru, den, ml, n)
on conflict do nothing;

-- Gusturi (fără preț/gramaj propriu)
insert into product_flavors (id, product_id, name_ro, name_ru, name_en, sort_order) values
  ('2a2e0551-8323-53d4-bd55-9abcdb94a88e'::uuid, '572b7432-8915-5979-8f79-5889c39c65b9'::uuid, 'Cactus-Lime-Măr', 'Кактус-лайм-яблоко', 'Cactus-Lime-Apple', 1),
  ('87b56f3f-93eb-5b82-97f7-58aaa69c0d00'::uuid, '572b7432-8915-5979-8f79-5889c39c65b9'::uuid, 'Măr-Zmeură-Mentă', 'Яблоко-малина-мята', 'Apple-Raspberry-Mint', 2),
  ('8f6ec148-5c7e-5c9d-bc6c-272bcb8896a0'::uuid, '572b7432-8915-5979-8f79-5889c39c65b9'::uuid, 'Măr-Vișine', 'Яблоко-вишня', 'Apple-Cherry', 3),
  ('7ed9ca2a-2f55-5ae6-b097-ffd062f85cbe'::uuid, '572b7432-8915-5979-8f79-5889c39c65b9'::uuid, 'Măr-Mure-Aloe', 'Яблоко-ежевика-алоэ', 'Apple-Blackberry-Aloe', 4),
  ('2009db9f-586a-5351-bcc9-2fafe5250050'::uuid, '572b7432-8915-5979-8f79-5889c39c65b9'::uuid, 'Afine-Mentă', 'Черника-мята', 'Blueberry-Mint', 5),
  ('fa97bd88-7236-5344-87ea-55050c46b2e7'::uuid, '572b7432-8915-5979-8f79-5889c39c65b9'::uuid, 'Mango-Mentă', 'Манго-мята', 'Mango-Mint', 6),
  ('22c84e55-7604-5d6e-ab72-af26b323096d'::uuid, 'fd273b67-1352-5bdb-b247-39435d0f8874'::uuid, 'Măr verde', 'Зелёное яблоко', 'Green apple', 1),
  ('c5a66fdc-5696-51d3-9d5b-ebd12a2fd4c7'::uuid, 'fd273b67-1352-5bdb-b247-39435d0f8874'::uuid, 'Piersici', 'Персик', 'Peach', 2),
  ('36e9f715-fb3a-58b4-b5f9-d156d93081ad'::uuid, 'fd273b67-1352-5bdb-b247-39435d0f8874'::uuid, 'Portocale', 'Апельсин', 'Orange', 3),
  ('6274e213-6228-5c5e-bfdb-482ed8896068'::uuid, 'fd273b67-1352-5bdb-b247-39435d0f8874'::uuid, 'Vișine-Măr', 'Вишня-яблоко', 'Cherry-Apple', 4),
  ('4a409690-d4a0-55a7-aa56-f76fd8c8d325'::uuid, '888f9236-c744-5fa4-a6a9-c0bbe8785735'::uuid, 'Piersici', 'Персик', 'Peach', 1),
  ('a3436efc-58d3-5973-b29f-0b229c56d21f'::uuid, '888f9236-c744-5fa4-a6a9-c0bbe8785735'::uuid, 'Măr', 'Яблоко', 'Apple', 2),
  ('1e6bb2af-5445-5523-a9f2-89284d01cd39'::uuid, '888f9236-c744-5fa4-a6a9-c0bbe8785735'::uuid, 'Măr verde', 'Зелёное яблоко', 'Green apple', 3),
  ('d2770866-3277-5f53-ad93-79e9944935ed'::uuid, '888f9236-c744-5fa4-a6a9-c0bbe8785735'::uuid, 'Ananas', 'Ананас', 'Pineapple', 4),
  ('d2370480-c618-53d5-8933-8b30f2e0fba8'::uuid, '888f9236-c744-5fa4-a6a9-c0bbe8785735'::uuid, 'Tomate', 'Томат', 'Tomato', 5),
  ('512bec4c-3542-5db5-be2c-a365bb86593d'::uuid, 'f945a023-b20b-5957-b2c0-256d50cca76c'::uuid, 'Cactus', 'Кактус', 'Cactus', 1),
  ('b9c775ea-1fc5-5ca4-8b43-ce17f9b7519f'::uuid, 'f945a023-b20b-5957-b2c0-256d50cca76c'::uuid, 'Merișoare', 'Клюква', 'Cranberry', 2),
  ('0c3de434-1380-5fa9-bff7-6958f70e2ec0'::uuid, 'f945a023-b20b-5957-b2c0-256d50cca76c'::uuid, 'Mango', 'Манго', 'Mango', 3),
  ('1163b951-1a2b-5ddd-88e2-1ed2eb06dbd2'::uuid, 'b15a21b4-b2fa-5895-91d1-cdac3a8189be'::uuid, 'Piersici-Morcov-Măr', 'Персик-морковь-яблоко', 'Peach-Carrot-Apple', 1),
  ('819ec932-e375-5c66-b159-b6f79066eac4'::uuid, 'b15a21b4-b2fa-5895-91d1-cdac3a8189be'::uuid, 'Zmeură-Morcov-Măr', 'Малина-морковь-яблоко', 'Raspberry-Carrot-Apple', 2),
  ('8c16273a-2944-563d-a9c0-a1e95703b917'::uuid, 'b15a21b4-b2fa-5895-91d1-cdac3a8189be'::uuid, 'Multivitamine', 'Мультивитамин', 'Multivitamin', 3)
on conflict do nothing;

-- Variante de volum (apă: 330 / 500 ml), preț 0 până îl completezi
insert into product_variants (product_id, price, total_weight_g, sort_order) values
  ('7fc7d196-5ac5-5fec-826c-cf086db3d48d'::uuid, 0, 330, 1),
  ('7fc7d196-5ac5-5fec-826c-cf086db3d48d'::uuid, 0, 500, 2),
  ('dc649668-a47a-5cb0-a881-0ca33a38cb05'::uuid, 0, 330, 1),
  ('dc649668-a47a-5cb0-a881-0ca33a38cb05'::uuid, 0, 500, 2)
on conflict do nothing;

-- Exemplu de completare a prețurilor (decomentează și adaptează), apoi fă produsul disponibil:
-- update products set price = 12, is_available = true where name_ro = 'Tymbark Mix';
-- update product_variants set price = 10 where product_id = (select id from products where name_ro = 'Bucovina apă minerală naturală plată') and total_weight_g = 330;
