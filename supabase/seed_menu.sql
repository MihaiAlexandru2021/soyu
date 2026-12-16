-- SOYU: date inițiale meniu, din documentul „Технологические карты меню” (19 fișe).
-- Necesită: schema.sql + migrations/002_optional_quantities.sql. Fără poze (image_url rămâne NULL).
-- Rulează o singură dată în Supabase SQL Editor. Reexecutarea e sigură (ON CONFLICT DO NOTHING).
-- Traducerile RO/EN au fost făcute din textul rus; recitește-le înainte de lansare.

begin;

-- Categorii (unice după name_ro; dacă există deja una cu același nume, rămâne cea existentă)
insert into categories (id, name_ro, name_ru, name_en, sort_order) values
  ('ebb4a3c4-30b0-574c-9af8-e97adc8821dd', 'Maki', 'Маки', 'Maki', 1),
  ('79e673e9-7778-5d9f-bd87-3c01aabc8084', 'Rulouri', 'Роллы', 'Rolls', 2),
  ('55f0d052-9dc8-55a0-bb1e-23b0b9f5bc03', 'Rulouri calde', 'Горячие роллы', 'Hot rolls', 3),
  ('a2d63695-50ab-5791-87d6-15d01e115dc9', 'Rulouri de autor SOYU', 'Авторские роллы SOYU', 'SOYU signature rolls', 4),
  ('edaaa4fc-710d-5ef0-a3b0-36e017918c24', 'WOK / Tăiței', 'WOK / лапша', 'WOK / Noodles', 5)
on conflict do nothing;

-- Ingrediente (unice după name_ro). Dacă un ingredient există deja în baza ta (alt id), rămâne cel existent:
-- legăturile din product_ingredients de mai jos caută ingredientul după nume, nu după id.
insert into ingredients (id, name_ro, name_ru, name_en) values
  ('ff62a075-ea91-5bea-a1e0-93d0baf44dc2', 'Orez (fiert, condimentat)', 'Рис (готовый, заправленный)', 'Rice (cooked, seasoned)'),
  ('4931d9a8-66f9-5c85-9e3c-697a9d62b8c1', 'Nori', 'Нори', 'Nori'),
  ('11961baf-3af3-5e47-a025-ab06e1adb1b0', 'Avocado', 'Авокадо', 'Avocado'),
  ('4b7665bc-1872-5b32-a874-22fbc176daa0', 'Creveți fierți', 'Креветки отварные', 'Boiled shrimp'),
  ('1cf9b57e-7be0-53f4-829a-1415d356c5f2', 'Creveți', 'Креветки', 'Shrimp'),
  ('29449e15-5543-5743-a097-696ef4e40abb', 'Creveți tempura', 'Креветки темпура', 'Tempura shrimp'),
  ('b6b16b94-d4ca-5a56-819d-8e7330ae61a4', 'Sos de stridii', 'Устричный соус', 'Oyster sauce'),
  ('59e69b6a-91d7-5498-ab0e-cd35cb548b6b', 'Somon', 'Лосось', 'Salmon'),
  ('6901f3df-dad7-56dd-b160-0406b012f7ec', 'Somon pârjolit', 'Опалённый лосось', 'Torched salmon'),
  ('68a877a5-342c-5a42-9042-1b6fd56ce97b', 'Brânză cremă', 'Сливочный сыр', 'Cream cheese'),
  ('7838da55-a463-5928-b7f4-5620bcd325ef', 'Castravete', 'Огурец', 'Cucumber'),
  ('2a484c4d-452e-5e81-9acb-87b5ccbb576c', 'Maioneză', 'Майонез', 'Mayonnaise'),
  ('ddd2a017-a439-5cbe-9dcc-19c85a79e99c', 'Migdale (pentru presărat)', 'Миндаль (посыпка)', 'Almonds (topping)'),
  ('2a0e25f2-18f6-5bd0-bef1-dcdd4f84ea3e', 'Sos spicy', 'Спайс-соус', 'Spicy sauce'),
  ('c139aa37-9add-5069-a0aa-cc33686ab545', 'Tobiko', 'Тобико', 'Tobiko'),
  ('df6ced58-6578-5b1f-81fe-ebfdd4cf6d1a', 'Susan', 'Кунжут', 'Sesame seeds'),
  ('54a46ff9-bcd1-5e14-b245-f6de05f9eaba', 'Ulei de susan', 'Кунжутное масло', 'Sesame oil'),
  ('1007eb9d-929e-5c3a-a2ca-80358f7a1ad3', 'Mix pentru tempura', 'Темпура-смесь', 'Tempura batter mix'),
  ('e0be3e02-c37b-5ca5-8a60-f818529b4b94', 'Pesmet', 'Панировочные сухари', 'Breadcrumbs'),
  ('91b2cd29-2734-5159-8ca2-a2190adbbda9', 'Tăiței udon', 'Лапша удон', 'Udon noodles'),
  ('ab7eab2b-53cb-5d78-b7e4-febe75c67b01', 'Tăiței soba', 'Лапша соба', 'Soba noodles'),
  ('9ee94c6a-3ed1-50f7-b4e3-88873a7dd967', 'Pui', 'Курица', 'Chicken'),
  ('f903b732-baee-5b95-a696-2f5543c15b6d', 'Ardei', 'Перец', 'Pepper'),
  ('9c375407-b056-5be2-83a0-e6271813aeeb', 'Morcov', 'Морковь', 'Carrot'),
  ('e3fdf695-660b-5ccc-99d9-10f5cafcdcf8', 'Varză chinezească', 'Пекинская капуста', 'Chinese cabbage'),
  ('1c48ca7b-43b6-5246-a8e3-ae90505a0a65', 'Sos la alegere', 'Соус на выбор', 'Sauce of your choice'),
  ('22abe261-defc-5d9d-880a-4b7ab931cfc2', 'Anghilă', 'Угорь', 'Eel'),
  ('3b7a2f5c-9ac3-56bd-a2b2-fa75930f7f73', 'Sos unagi', 'Соус унаги', 'Unagi sauce')
on conflict do nothing;

-- Produse
insert into products (id, category_id, name_ro, name_ru, name_en, description_ro, description_ru, description_en, price, total_weight_g, pieces, is_available, sort_order) values
  ('0c06ab6c-7163-534d-845f-65eb15bb60ce', (select id from categories where lower(btrim(name_ro)) = lower('Maki')), 'Maki avocado', 'Маки авокадо', 'Avocado maki', 'Maki cu avocado.', 'Маки с авокадо.', 'Maki with avocado.', 55, 140, 8, true, 1),
  ('5f893cb5-eab1-52b3-9715-b152c6e7138a', (select id from categories where lower(btrim(name_ro)) = lower('Maki')), 'Maki creveți', 'Маки креветка', 'Shrimp maki', 'Maki cu creveți fierți și sos de stridii.', 'Маки с отварными креветками и устричным соусом.', 'Maki with boiled shrimp and oyster sauce.', 75, 150, 8, true, 2),
  ('f6d4620d-0498-5830-bfc8-07f37dd32370', (select id from categories where lower(btrim(name_ro)) = lower('Maki')), 'Maki somon', 'Маки сёмга', 'Salmon maki', 'Maki cu somon.', 'Маки с сёмгой.', 'Maki with salmon.', 75, 158, 8, true, 3),
  ('5913dd20-c2cd-53d3-b44a-48f7e9da34f7', (select id from categories where lower(btrim(name_ro)) = lower('Rulouri')), 'Philadelphia Classic', 'Филадельфия классик', 'Philadelphia Classic', 'Rulou cu somon, brânză cremă și castravete.', 'Ролл с сёмгой, сливочным сыром и огурцом.', 'Roll with salmon, cream cheese and cucumber.', 130, 320, 8, true, 4),
  ('6fdb04d4-e339-5c1a-a57f-ac503400e016', (select id from categories where lower(btrim(name_ro)) = lower('Rulouri')), 'Philadelphia cu creveți', 'Филадельфия с креветками', 'Philadelphia with shrimp', 'Rulou cu creveți, brânză cremă și castravete, decorat cu somon, maioneză și migdale.', 'Ролл с креветками, сливочным сыром и огурцом, украшен сёмгой, майонезом и миндальной посыпкой.', 'Roll with shrimp, cream cheese and cucumber, topped with salmon, mayonnaise and almonds.', 165, 365, 8, true, 5),
  ('a9f6b02f-4570-54b9-a606-3f117a2cbed3', (select id from categories where lower(btrim(name_ro)) = lower('Rulouri')), 'Philadelphia cu avocado', 'Филадельфия с авокадо', 'Philadelphia with avocado', 'Rulou cu avocado și brânză cremă, decorat cu somon.', 'Ролл с авокадо и сливочным сыром, украшен сёмгой.', 'Roll with avocado and cream cheese, topped with salmon.', 140, 320, 8, true, 6),
  ('01d2b3e1-c9fd-5cc4-a8aa-548746278e22', (select id from categories where lower(btrim(name_ro)) = lower('Rulouri')), 'California Tempura', 'Калифорния темпура', 'California Tempura', 'Rulou cu creveți tempura, sos spicy și tobiko.', 'Ролл с креветками темпура, спайс-соусом и тобико.', 'Roll with tempura shrimp, spicy sauce and tobiko.', 135, 210, 8, true, 7),
  ('0dd88121-bb3b-5e01-b519-c8f44e455e16', (select id from categories where lower(btrim(name_ro)) = lower('Rulouri')), 'Alaska cu somon', 'Аляска с лососем', 'Alaska with salmon', 'Rulou cu somon, brânză cremă și castravete, presărat cu susan.', 'Ролл с сёмгой, сливочным сыром и огурцом, украшен кунжутом.', 'Roll with salmon, cream cheese and cucumber, sprinkled with sesame.', 110, 300, 8, true, 8),
  ('216adfdc-32cb-50a1-a2de-ca705a777e46', (select id from categories where lower(btrim(name_ro)) = lower('Rulouri')), 'Alaska cu creveți', 'Аляска с креветками', 'Alaska with shrimp', 'Rulou cu creveți, brânză cremă și castravete, presărat cu susan.', 'Ролл с креветками, сливочным сыром и огурцом, украшен кунжутом.', 'Roll with shrimp, cream cheese and cucumber, sprinkled with sesame.', 115, 280, 8, true, 9),
  ('f7c80208-96f2-5a52-a28e-400317bda5db', (select id from categories where lower(btrim(name_ro)) = lower('Rulouri')), 'California cu creveți', 'Калифорния с креветками', 'California with shrimp', 'Rulou cu creveți, brânză cremă și castravete, decorat cu tobiko.', 'Ролл с креветками, сливочным сыром и огурцом, украшен тобико.', 'Roll with shrimp, cream cheese and cucumber, topped with tobiko.', 140, 305, 8, true, 10),
  ('ffb44936-865d-55cb-8002-31128fc7dee5', (select id from categories where lower(btrim(name_ro)) = lower('Rulouri')), 'California cu somon', 'Калифорния с лососем', 'California with salmon', 'Rulou cu somon, brânză cremă și castravete, decorat cu tobiko.', 'Ролл с сёмгой, сливочным сыром и огурцом, украшен тобико.', 'Roll with salmon, cream cheese and cucumber, topped with tobiko.', 140, 320, 8, true, 11),
  ('c37cbee4-c261-5d77-afc8-6d5e9facafe8', (select id from categories where lower(btrim(name_ro)) = lower('Rulouri calde')), 'Tempura cu somon', 'Темпура с лососем', 'Tempura with salmon', 'Rulou fierbinte cu somon și brânză cremă, în crustă de tempura și pesmet.', 'Горячий ролл с лососем и сливочным сыром в темпуре и панировочных сухарях.', 'Hot roll with salmon and cream cheese, coated in tempura batter and breadcrumbs.', 125, 325, 8, true, 12),
  ('75c9f8a8-5477-52d1-a71d-bb47617e8e10', (select id from categories where lower(btrim(name_ro)) = lower('Rulouri calde')), 'Tempura cu creveți', 'Темпура с креветками', 'Tempura with shrimp', 'Rulou fierbinte cu creveți și brânză cremă, în crustă de tempura și pesmet.', 'Горячий ролл с креветками и сливочным сыром в темпуре и панировочных сухарях.', 'Hot roll with shrimp and cream cheese, coated in tempura batter and breadcrumbs.', 135, 300, 8, true, 13),
  ('21473fe7-b3f9-599c-8a0e-ae83cd8a6ba1', (select id from categories where lower(btrim(name_ro)) = lower('WOK / Tăiței')), 'Udon cu pui', 'Удон с курицей', 'Chicken udon', 'Tăiței udon cu pui și legume (ardei, morcov, varză chinezească), cu sos la alegere.', 'Лапша удон с курицей и овощами (перец, морковь, пекинская капуста), с соусом на выбор.', 'Udon noodles with chicken and vegetables (pepper, carrot, Chinese cabbage), with a sauce of your choice.', 85, 470, null, true, 14),
  ('6c4ff071-39b4-503d-8a5a-b1b3371da5d9', (select id from categories where lower(btrim(name_ro)) = lower('WOK / Tăiței')), 'Soba cu pui', 'Соба с курицей', 'Chicken soba', 'Tăiței soba cu pui și legume (ardei, morcov, varză chinezească), cu sos la alegere.', 'Лапша соба с курицей и овощами (перец, морковь, пекинская капуста), с соусом на выбор.', 'Soba noodles with chicken and vegetables (pepper, carrot, Chinese cabbage), with a sauce of your choice.', 85, 470, null, true, 15),
  ('e059befc-8917-5f5a-a22d-c2f8926e4065', (select id from categories where lower(btrim(name_ro)) = lower('Rulouri')), 'Philadelphia cu anghilă', 'Филадельфия с угрём', 'Philadelphia with eel', 'Rulou cu somon, brânză cremă, castravete și anghilă, cu sos unagi.', 'Ролл с сёмгой, сливочным сыром, огурцом и угрём, с соусом унаги.', 'Roll with salmon, cream cheese, cucumber and eel, with unagi sauce.', 165, 350, 8, true, 16),
  ('1b52c69a-e0d4-5a70-af0f-019cc44661b4', (select id from categories where lower(btrim(name_ro)) = lower('Rulouri')), 'Canada', 'Канада', 'Canada', 'Rulou cu somon, brânză cremă, anghilă și castravete, cu sos unagi și susan.', 'Ролл с сёмгой, сливочным сыром, угрём и огурцом, с соусом унаги и кунжутом.', 'Roll with salmon, cream cheese, eel and cucumber, with unagi sauce and sesame.', 170, 360, 8, true, 17),
  ('0a347d7a-533a-59af-b38b-7223c0c9a936', (select id from categories where lower(btrim(name_ro)) = lower('Rulouri')), 'Dragonul de Aur', 'Золотой дракон', 'Golden Dragon', 'Rulou cu castravete, brânză cremă și creveți tempura, acoperit cu somon pârjolit.', 'Ролл с огурцом, сливочным сыром и креветками темпура, украшен опалённым лососем.', 'Roll with cucumber, cream cheese and tempura shrimp, topped with torched salmon.', 160, 360, 8, true, 18),
  ('b1e9bfb7-55a3-51f4-8ef7-da0f6e4ea32e', (select id from categories where lower(btrim(name_ro)) = lower('Rulouri de autor SOYU')), 'IMPERIAL', 'IMPERIAL', 'IMPERIAL', 'Rulou de autor cu somon, brânză cremă și tobiko, într-o foaie întreagă de nori, cu ulei de susan.', 'Авторский ролл с сёмгой, сливочным сыром и тобико в целом листе нори, с кунжутным маслом.', 'Signature roll with salmon, cream cheese and tobiko in a whole nori sheet, with sesame oil.', 190, 285, 8, true, 19)
on conflict (id) do nothing;

-- Ingrediente per produs (gramaj și/sau notă de cantitate; fără ambele = cantitate nespecificată în fișă)
insert into product_ingredients (product_id, ingredient_id, grams, qty_note_ro, qty_note_ru, qty_note_en) values
  ('0c06ab6c-7163-534d-845f-65eb15bb60ce', (select id from ingredients where lower(btrim(name_ro)) = lower('Orez (fiert, condimentat)')), 100, null, null, null),  -- 01 Maki avocado: Orez (fiert, condimentat)
  ('0c06ab6c-7163-534d-845f-65eb15bb60ce', (select id from ingredients where lower(btrim(name_ro)) = lower('Nori')), null, '1 foaie', '1 лист', '1 sheet'),  -- 01 Maki avocado: Nori
  ('0c06ab6c-7163-534d-845f-65eb15bb60ce', (select id from ingredients where lower(btrim(name_ro)) = lower('Avocado')), 40, null, null, null),  -- 01 Maki avocado: Avocado
  ('5f893cb5-eab1-52b3-9715-b152c6e7138a', (select id from ingredients where lower(btrim(name_ro)) = lower('Orez (fiert, condimentat)')), 100, null, null, null),  -- 02 Maki creveți: Orez (fiert, condimentat)
  ('5f893cb5-eab1-52b3-9715-b152c6e7138a', (select id from ingredients where lower(btrim(name_ro)) = lower('Nori')), null, '1 foaie', '1 лист', '1 sheet'),  -- 02 Maki creveți: Nori
  ('5f893cb5-eab1-52b3-9715-b152c6e7138a', (select id from ingredients where lower(btrim(name_ro)) = lower('Creveți fierți')), null, '3 buc', '3 шт.', '3 pcs'),  -- 02 Maki creveți: Creveți fierți
  ('5f893cb5-eab1-52b3-9715-b152c6e7138a', (select id from ingredients where lower(btrim(name_ro)) = lower('Sos de stridii')), 4, null, null, null),  -- 02 Maki creveți: Sos de stridii
  ('f6d4620d-0498-5830-bfc8-07f37dd32370', (select id from ingredients where lower(btrim(name_ro)) = lower('Orez (fiert, condimentat)')), 100, null, null, null),  -- 03 Maki somon: Orez (fiert, condimentat)
  ('f6d4620d-0498-5830-bfc8-07f37dd32370', (select id from ingredients where lower(btrim(name_ro)) = lower('Nori')), null, '1 foaie', '1 лист', '1 sheet'),  -- 03 Maki somon: Nori
  ('f6d4620d-0498-5830-bfc8-07f37dd32370', (select id from ingredients where lower(btrim(name_ro)) = lower('Somon')), null, '50–60 g', '50–60 г', '50–60 g'),  -- 03 Maki somon: Somon
  ('5913dd20-c2cd-53d3-b44a-48f7e9da34f7', (select id from ingredients where lower(btrim(name_ro)) = lower('Orez (fiert, condimentat)')), 140, null, null, null),  -- 04 Philadelphia Classic: Orez (fiert, condimentat)
  ('5913dd20-c2cd-53d3-b44a-48f7e9da34f7', (select id from ingredients where lower(btrim(name_ro)) = lower('Castravete')), 40, null, null, null),  -- 04 Philadelphia Classic: Castravete
  ('5913dd20-c2cd-53d3-b44a-48f7e9da34f7', (select id from ingredients where lower(btrim(name_ro)) = lower('Brânză cremă')), 60, null, null, null),  -- 04 Philadelphia Classic: Brânză cremă
  ('5913dd20-c2cd-53d3-b44a-48f7e9da34f7', (select id from ingredients where lower(btrim(name_ro)) = lower('Somon')), 80, null, null, null),  -- 04 Philadelphia Classic: Somon
  ('5913dd20-c2cd-53d3-b44a-48f7e9da34f7', (select id from ingredients where lower(btrim(name_ro)) = lower('Nori')), null, '1 foaie', '1 лист', '1 sheet'),  -- 04 Philadelphia Classic: Nori
  ('6fdb04d4-e339-5c1a-a57f-ac503400e016', (select id from ingredients where lower(btrim(name_ro)) = lower('Orez (fiert, condimentat)')), 140, null, null, null),  -- 05 Philadelphia cu creveți: Orez (fiert, condimentat)
  ('6fdb04d4-e339-5c1a-a57f-ac503400e016', (select id from ingredients where lower(btrim(name_ro)) = lower('Nori')), null, '1 foaie', '1 лист', '1 sheet'),  -- 05 Philadelphia cu creveți: Nori
  ('6fdb04d4-e339-5c1a-a57f-ac503400e016', (select id from ingredients where lower(btrim(name_ro)) = lower('Creveți')), null, '3 buc', '3 шт.', '3 pcs'),  -- 05 Philadelphia cu creveți: Creveți
  ('6fdb04d4-e339-5c1a-a57f-ac503400e016', (select id from ingredients where lower(btrim(name_ro)) = lower('Brânză cremă')), 60, null, null, null),  -- 05 Philadelphia cu creveți: Brânză cremă
  ('6fdb04d4-e339-5c1a-a57f-ac503400e016', (select id from ingredients where lower(btrim(name_ro)) = lower('Castravete')), 40, null, null, null),  -- 05 Philadelphia cu creveți: Castravete
  ('6fdb04d4-e339-5c1a-a57f-ac503400e016', (select id from ingredients where lower(btrim(name_ro)) = lower('Somon')), 80, null, null, null),  -- 05 Philadelphia cu creveți: Somon
  ('6fdb04d4-e339-5c1a-a57f-ac503400e016', (select id from ingredients where lower(btrim(name_ro)) = lower('Maioneză')), null, '8 puncte', '8 точек', '8 dots'),  -- 05 Philadelphia cu creveți: Maioneză
  ('6fdb04d4-e339-5c1a-a57f-ac503400e016', (select id from ingredients where lower(btrim(name_ro)) = lower('Migdale (pentru presărat)')), null, null, null, null),  -- 05 Philadelphia cu creveți: Migdale (pentru presărat)
  ('a9f6b02f-4570-54b9-a606-3f117a2cbed3', (select id from ingredients where lower(btrim(name_ro)) = lower('Orez (fiert, condimentat)')), 140, null, null, null),  -- 06 Philadelphia cu avocado: Orez (fiert, condimentat)
  ('a9f6b02f-4570-54b9-a606-3f117a2cbed3', (select id from ingredients where lower(btrim(name_ro)) = lower('Nori')), null, '1 foaie', '1 лист', '1 sheet'),  -- 06 Philadelphia cu avocado: Nori
  ('a9f6b02f-4570-54b9-a606-3f117a2cbed3', (select id from ingredients where lower(btrim(name_ro)) = lower('Avocado')), 40, null, null, null),  -- 06 Philadelphia cu avocado: Avocado
  ('a9f6b02f-4570-54b9-a606-3f117a2cbed3', (select id from ingredients where lower(btrim(name_ro)) = lower('Brânză cremă')), 60, null, null, null),  -- 06 Philadelphia cu avocado: Brânză cremă
  ('a9f6b02f-4570-54b9-a606-3f117a2cbed3', (select id from ingredients where lower(btrim(name_ro)) = lower('Somon')), 80, null, null, null),  -- 06 Philadelphia cu avocado: Somon
  ('01d2b3e1-c9fd-5cc4-a8aa-548746278e22', (select id from ingredients where lower(btrim(name_ro)) = lower('Orez (fiert, condimentat)')), 140, null, null, null),  -- 07 California Tempura: Orez (fiert, condimentat)
  ('01d2b3e1-c9fd-5cc4-a8aa-548746278e22', (select id from ingredients where lower(btrim(name_ro)) = lower('Nori')), null, '1 foaie', '1 лист', '1 sheet'),  -- 07 California Tempura: Nori
  ('01d2b3e1-c9fd-5cc4-a8aa-548746278e22', (select id from ingredients where lower(btrim(name_ro)) = lower('Creveți tempura')), null, '3 buc', '3 шт.', '3 pcs'),  -- 07 California Tempura: Creveți tempura
  ('01d2b3e1-c9fd-5cc4-a8aa-548746278e22', (select id from ingredients where lower(btrim(name_ro)) = lower('Sos spicy')), null, null, null, null),  -- 07 California Tempura: Sos spicy
  ('01d2b3e1-c9fd-5cc4-a8aa-548746278e22', (select id from ingredients where lower(btrim(name_ro)) = lower('Tobiko')), 30, null, null, null),  -- 07 California Tempura: Tobiko
  ('0dd88121-bb3b-5e01-b519-c8f44e455e16', (select id from ingredients where lower(btrim(name_ro)) = lower('Orez (fiert, condimentat)')), 140, null, null, null),  -- 08 Alaska cu somon: Orez (fiert, condimentat)
  ('0dd88121-bb3b-5e01-b519-c8f44e455e16', (select id from ingredients where lower(btrim(name_ro)) = lower('Brânză cremă')), 60, null, null, null),  -- 08 Alaska cu somon: Brânză cremă
  ('0dd88121-bb3b-5e01-b519-c8f44e455e16', (select id from ingredients where lower(btrim(name_ro)) = lower('Castravete')), 40, null, null, null),  -- 08 Alaska cu somon: Castravete
  ('0dd88121-bb3b-5e01-b519-c8f44e455e16', (select id from ingredients where lower(btrim(name_ro)) = lower('Somon')), 50, null, null, null),  -- 08 Alaska cu somon: Somon
  ('0dd88121-bb3b-5e01-b519-c8f44e455e16', (select id from ingredients where lower(btrim(name_ro)) = lower('Susan')), null, null, null, null),  -- 08 Alaska cu somon: Susan
  ('0dd88121-bb3b-5e01-b519-c8f44e455e16', (select id from ingredients where lower(btrim(name_ro)) = lower('Nori')), null, '1 foaie', '1 лист', '1 sheet'),  -- 08 Alaska cu somon: Nori
  ('216adfdc-32cb-50a1-a2de-ca705a777e46', (select id from ingredients where lower(btrim(name_ro)) = lower('Orez (fiert, condimentat)')), 140, null, null, null),  -- 09 Alaska cu creveți: Orez (fiert, condimentat)
  ('216adfdc-32cb-50a1-a2de-ca705a777e46', (select id from ingredients where lower(btrim(name_ro)) = lower('Brânză cremă')), 60, null, null, null),  -- 09 Alaska cu creveți: Brânză cremă
  ('216adfdc-32cb-50a1-a2de-ca705a777e46', (select id from ingredients where lower(btrim(name_ro)) = lower('Castravete')), 40, null, null, null),  -- 09 Alaska cu creveți: Castravete
  ('216adfdc-32cb-50a1-a2de-ca705a777e46', (select id from ingredients where lower(btrim(name_ro)) = lower('Creveți')), null, '3 buc', '3 шт.', '3 pcs'),  -- 09 Alaska cu creveți: Creveți
  ('216adfdc-32cb-50a1-a2de-ca705a777e46', (select id from ingredients where lower(btrim(name_ro)) = lower('Nori')), null, '1 foaie', '1 лист', '1 sheet'),  -- 09 Alaska cu creveți: Nori
  ('216adfdc-32cb-50a1-a2de-ca705a777e46', (select id from ingredients where lower(btrim(name_ro)) = lower('Susan')), 10, null, null, null),  -- 09 Alaska cu creveți: Susan
  ('f7c80208-96f2-5a52-a28e-400317bda5db', (select id from ingredients where lower(btrim(name_ro)) = lower('Orez (fiert, condimentat)')), 140, null, null, null),  -- 10 California cu creveți: Orez (fiert, condimentat)
  ('f7c80208-96f2-5a52-a28e-400317bda5db', (select id from ingredients where lower(btrim(name_ro)) = lower('Nori')), null, '1 foaie', '1 лист', '1 sheet'),  -- 10 California cu creveți: Nori
  ('f7c80208-96f2-5a52-a28e-400317bda5db', (select id from ingredients where lower(btrim(name_ro)) = lower('Brânză cremă')), 60, null, null, null),  -- 10 California cu creveți: Brânză cremă
  ('f7c80208-96f2-5a52-a28e-400317bda5db', (select id from ingredients where lower(btrim(name_ro)) = lower('Castravete')), 40, null, null, null),  -- 10 California cu creveți: Castravete
  ('f7c80208-96f2-5a52-a28e-400317bda5db', (select id from ingredients where lower(btrim(name_ro)) = lower('Creveți')), null, '3 buc', '3 шт.', '3 pcs'),  -- 10 California cu creveți: Creveți
  ('f7c80208-96f2-5a52-a28e-400317bda5db', (select id from ingredients where lower(btrim(name_ro)) = lower('Tobiko')), 30, null, null, null),  -- 10 California cu creveți: Tobiko
  ('ffb44936-865d-55cb-8002-31128fc7dee5', (select id from ingredients where lower(btrim(name_ro)) = lower('Orez (fiert, condimentat)')), 140, null, null, null),  -- 11 California cu somon: Orez (fiert, condimentat)
  ('ffb44936-865d-55cb-8002-31128fc7dee5', (select id from ingredients where lower(btrim(name_ro)) = lower('Nori')), null, '1 foaie', '1 лист', '1 sheet'),  -- 11 California cu somon: Nori
  ('ffb44936-865d-55cb-8002-31128fc7dee5', (select id from ingredients where lower(btrim(name_ro)) = lower('Brânză cremă')), 60, null, null, null),  -- 11 California cu somon: Brânză cremă
  ('ffb44936-865d-55cb-8002-31128fc7dee5', (select id from ingredients where lower(btrim(name_ro)) = lower('Castravete')), 40, null, null, null),  -- 11 California cu somon: Castravete
  ('ffb44936-865d-55cb-8002-31128fc7dee5', (select id from ingredients where lower(btrim(name_ro)) = lower('Somon')), null, '50–55 g', '50–55 г', '50–55 g'),  -- 11 California cu somon: Somon
  ('ffb44936-865d-55cb-8002-31128fc7dee5', (select id from ingredients where lower(btrim(name_ro)) = lower('Tobiko')), 30, null, null, null),  -- 11 California cu somon: Tobiko
  ('c37cbee4-c261-5d77-afc8-6d5e9facafe8', (select id from ingredients where lower(btrim(name_ro)) = lower('Orez (fiert, condimentat)')), 140, null, null, null),  -- 12 Tempura cu somon: Orez (fiert, condimentat)
  ('c37cbee4-c261-5d77-afc8-6d5e9facafe8', (select id from ingredients where lower(btrim(name_ro)) = lower('Nori')), null, '1 foaie', '1 лист', '1 sheet'),  -- 12 Tempura cu somon: Nori
  ('c37cbee4-c261-5d77-afc8-6d5e9facafe8', (select id from ingredients where lower(btrim(name_ro)) = lower('Brânză cremă')), 60, null, null, null),  -- 12 Tempura cu somon: Brânză cremă
  ('c37cbee4-c261-5d77-afc8-6d5e9facafe8', (select id from ingredients where lower(btrim(name_ro)) = lower('Somon')), 50, null, null, null),  -- 12 Tempura cu somon: Somon
  ('c37cbee4-c261-5d77-afc8-6d5e9facafe8', (select id from ingredients where lower(btrim(name_ro)) = lower('Mix pentru tempura')), 50, null, null, null),  -- 12 Tempura cu somon: Mix pentru tempura
  ('c37cbee4-c261-5d77-afc8-6d5e9facafe8', (select id from ingredients where lower(btrim(name_ro)) = lower('Pesmet')), 25, null, null, null),  -- 12 Tempura cu somon: Pesmet
  ('75c9f8a8-5477-52d1-a71d-bb47617e8e10', (select id from ingredients where lower(btrim(name_ro)) = lower('Orez (fiert, condimentat)')), 140, null, null, null),  -- 13 Tempura cu creveți: Orez (fiert, condimentat)
  ('75c9f8a8-5477-52d1-a71d-bb47617e8e10', (select id from ingredients where lower(btrim(name_ro)) = lower('Nori')), null, '1 foaie', '1 лист', '1 sheet'),  -- 13 Tempura cu creveți: Nori
  ('75c9f8a8-5477-52d1-a71d-bb47617e8e10', (select id from ingredients where lower(btrim(name_ro)) = lower('Brânză cremă')), 60, null, null, null),  -- 13 Tempura cu creveți: Brânză cremă
  ('75c9f8a8-5477-52d1-a71d-bb47617e8e10', (select id from ingredients where lower(btrim(name_ro)) = lower('Creveți')), null, '3 buc', '3 шт.', '3 pcs'),  -- 13 Tempura cu creveți: Creveți
  ('75c9f8a8-5477-52d1-a71d-bb47617e8e10', (select id from ingredients where lower(btrim(name_ro)) = lower('Mix pentru tempura')), 50, null, null, null),  -- 13 Tempura cu creveți: Mix pentru tempura
  ('75c9f8a8-5477-52d1-a71d-bb47617e8e10', (select id from ingredients where lower(btrim(name_ro)) = lower('Pesmet')), 25, null, null, null),  -- 13 Tempura cu creveți: Pesmet
  ('21473fe7-b3f9-599c-8a0e-ae83cd8a6ba1', (select id from ingredients where lower(btrim(name_ro)) = lower('Tăiței udon')), 200, null, null, null),  -- 14 Udon cu pui: Tăiței udon
  ('21473fe7-b3f9-599c-8a0e-ae83cd8a6ba1', (select id from ingredients where lower(btrim(name_ro)) = lower('Pui')), 100, null, null, null),  -- 14 Udon cu pui: Pui
  ('21473fe7-b3f9-599c-8a0e-ae83cd8a6ba1', (select id from ingredients where lower(btrim(name_ro)) = lower('Ardei')), 30, null, null, null),  -- 14 Udon cu pui: Ardei
  ('21473fe7-b3f9-599c-8a0e-ae83cd8a6ba1', (select id from ingredients where lower(btrim(name_ro)) = lower('Morcov')), 30, null, null, null),  -- 14 Udon cu pui: Morcov
  ('21473fe7-b3f9-599c-8a0e-ae83cd8a6ba1', (select id from ingredients where lower(btrim(name_ro)) = lower('Varză chinezească')), 50, null, null, null),  -- 14 Udon cu pui: Varză chinezească
  ('21473fe7-b3f9-599c-8a0e-ae83cd8a6ba1', (select id from ingredients where lower(btrim(name_ro)) = lower('Sos la alegere')), 60, null, null, null),  -- 14 Udon cu pui: Sos la alegere
  ('6c4ff071-39b4-503d-8a5a-b1b3371da5d9', (select id from ingredients where lower(btrim(name_ro)) = lower('Tăiței soba')), 200, null, null, null),  -- 15 Soba cu pui: Tăiței soba
  ('6c4ff071-39b4-503d-8a5a-b1b3371da5d9', (select id from ingredients where lower(btrim(name_ro)) = lower('Pui')), 100, null, null, null),  -- 15 Soba cu pui: Pui
  ('6c4ff071-39b4-503d-8a5a-b1b3371da5d9', (select id from ingredients where lower(btrim(name_ro)) = lower('Ardei')), 30, null, null, null),  -- 15 Soba cu pui: Ardei
  ('6c4ff071-39b4-503d-8a5a-b1b3371da5d9', (select id from ingredients where lower(btrim(name_ro)) = lower('Morcov')), 30, null, null, null),  -- 15 Soba cu pui: Morcov
  ('6c4ff071-39b4-503d-8a5a-b1b3371da5d9', (select id from ingredients where lower(btrim(name_ro)) = lower('Varză chinezească')), 50, null, null, null),  -- 15 Soba cu pui: Varză chinezească
  ('6c4ff071-39b4-503d-8a5a-b1b3371da5d9', (select id from ingredients where lower(btrim(name_ro)) = lower('Sos la alegere')), 60, null, null, null),  -- 15 Soba cu pui: Sos la alegere
  ('e059befc-8917-5f5a-a22d-c2f8926e4065', (select id from ingredients where lower(btrim(name_ro)) = lower('Orez (fiert, condimentat)')), 140, null, null, null),  -- 16 Philadelphia cu anghilă: Orez (fiert, condimentat)
  ('e059befc-8917-5f5a-a22d-c2f8926e4065', (select id from ingredients where lower(btrim(name_ro)) = lower('Somon')), 80, null, null, null),  -- 16 Philadelphia cu anghilă: Somon
  ('e059befc-8917-5f5a-a22d-c2f8926e4065', (select id from ingredients where lower(btrim(name_ro)) = lower('Brânză cremă')), 60, null, null, null),  -- 16 Philadelphia cu anghilă: Brânză cremă
  ('e059befc-8917-5f5a-a22d-c2f8926e4065', (select id from ingredients where lower(btrim(name_ro)) = lower('Castravete')), 40, null, null, null),  -- 16 Philadelphia cu anghilă: Castravete
  ('e059befc-8917-5f5a-a22d-c2f8926e4065', (select id from ingredients where lower(btrim(name_ro)) = lower('Anghilă')), 30, null, null, null),  -- 16 Philadelphia cu anghilă: Anghilă
  ('e059befc-8917-5f5a-a22d-c2f8926e4065', (select id from ingredients where lower(btrim(name_ro)) = lower('Sos unagi')), null, null, null, null),  -- 16 Philadelphia cu anghilă: Sos unagi
  ('1b52c69a-e0d4-5a70-af0f-019cc44661b4', (select id from ingredients where lower(btrim(name_ro)) = lower('Orez (fiert, condimentat)')), 140, null, null, null),  -- 17 Canada: Orez (fiert, condimentat)
  ('1b52c69a-e0d4-5a70-af0f-019cc44661b4', (select id from ingredients where lower(btrim(name_ro)) = lower('Somon')), 60, null, null, null),  -- 17 Canada: Somon
  ('1b52c69a-e0d4-5a70-af0f-019cc44661b4', (select id from ingredients where lower(btrim(name_ro)) = lower('Brânză cremă')), 60, null, null, null),  -- 17 Canada: Brânză cremă
  ('1b52c69a-e0d4-5a70-af0f-019cc44661b4', (select id from ingredients where lower(btrim(name_ro)) = lower('Anghilă')), 50, null, null, null),  -- 17 Canada: Anghilă
  ('1b52c69a-e0d4-5a70-af0f-019cc44661b4', (select id from ingredients where lower(btrim(name_ro)) = lower('Castravete')), 40, null, null, null),  -- 17 Canada: Castravete
  ('1b52c69a-e0d4-5a70-af0f-019cc44661b4', (select id from ingredients where lower(btrim(name_ro)) = lower('Sos unagi')), 10, null, null, null),  -- 17 Canada: Sos unagi
  ('1b52c69a-e0d4-5a70-af0f-019cc44661b4', (select id from ingredients where lower(btrim(name_ro)) = lower('Susan')), null, null, null, null),  -- 17 Canada: Susan
  ('0a347d7a-533a-59af-b38b-7223c0c9a936', (select id from ingredients where lower(btrim(name_ro)) = lower('Orez (fiert, condimentat)')), 140, null, null, null),  -- 18 Dragonul de Aur: Orez (fiert, condimentat)
  ('0a347d7a-533a-59af-b38b-7223c0c9a936', (select id from ingredients where lower(btrim(name_ro)) = lower('Somon pârjolit')), 80, null, null, null),  -- 18 Dragonul de Aur: Somon pârjolit
  ('0a347d7a-533a-59af-b38b-7223c0c9a936', (select id from ingredients where lower(btrim(name_ro)) = lower('Brânză cremă')), 60, null, null, null),  -- 18 Dragonul de Aur: Brânză cremă
  ('0a347d7a-533a-59af-b38b-7223c0c9a936', (select id from ingredients where lower(btrim(name_ro)) = lower('Castravete')), 30, null, null, null),  -- 18 Dragonul de Aur: Castravete
  ('0a347d7a-533a-59af-b38b-7223c0c9a936', (select id from ingredients where lower(btrim(name_ro)) = lower('Creveți tempura')), 50, '3 buc', '3 шт.', '3 pcs'),  -- 18 Dragonul de Aur: Creveți tempura
  ('b1e9bfb7-55a3-51f4-8ef7-da0f6e4ea32e', (select id from ingredients where lower(btrim(name_ro)) = lower('Nori')), null, '1 foaie întreagă', '1 лист (целый)', '1 whole sheet'),  -- 19 IMPERIAL: Nori
  ('b1e9bfb7-55a3-51f4-8ef7-da0f6e4ea32e', (select id from ingredients where lower(btrim(name_ro)) = lower('Somon')), 120, null, null, null),  -- 19 IMPERIAL: Somon
  ('b1e9bfb7-55a3-51f4-8ef7-da0f6e4ea32e', (select id from ingredients where lower(btrim(name_ro)) = lower('Orez (fiert, condimentat)')), 70, null, null, null),  -- 19 IMPERIAL: Orez (fiert, condimentat)
  ('b1e9bfb7-55a3-51f4-8ef7-da0f6e4ea32e', (select id from ingredients where lower(btrim(name_ro)) = lower('Brânză cremă')), 70, null, null, null),  -- 19 IMPERIAL: Brânză cremă
  ('b1e9bfb7-55a3-51f4-8ef7-da0f6e4ea32e', (select id from ingredients where lower(btrim(name_ro)) = lower('Tobiko')), 20, null, null, null),  -- 19 IMPERIAL: Tobiko
  ('b1e9bfb7-55a3-51f4-8ef7-da0f6e4ea32e', (select id from ingredients where lower(btrim(name_ro)) = lower('Ulei de susan')), 5, null, null, null)  -- 19 IMPERIAL: Ulei de susan
on conflict do nothing;

-- Alergeni (doar cei declarați explicit în fișe; vezi lista de verificat în README/raport)
insert into product_allergens (product_id, allergen_id)
select p.id, a.id from (values
  ('5f893cb5-eab1-52b3-9715-b152c6e7138a'::uuid, 'Crustacee'),
  ('5f893cb5-eab1-52b3-9715-b152c6e7138a'::uuid, 'Moluște'),
  ('f6d4620d-0498-5830-bfc8-07f37dd32370'::uuid, 'Pește'),
  ('5913dd20-c2cd-53d3-b44a-48f7e9da34f7'::uuid, 'Pește'),
  ('5913dd20-c2cd-53d3-b44a-48f7e9da34f7'::uuid, 'Lapte'),
  ('6fdb04d4-e339-5c1a-a57f-ac503400e016'::uuid, 'Pește'),
  ('6fdb04d4-e339-5c1a-a57f-ac503400e016'::uuid, 'Crustacee'),
  ('6fdb04d4-e339-5c1a-a57f-ac503400e016'::uuid, 'Lapte'),
  ('6fdb04d4-e339-5c1a-a57f-ac503400e016'::uuid, 'Fructe cu coajă'),
  ('a9f6b02f-4570-54b9-a606-3f117a2cbed3'::uuid, 'Pește'),
  ('a9f6b02f-4570-54b9-a606-3f117a2cbed3'::uuid, 'Lapte'),
  ('01d2b3e1-c9fd-5cc4-a8aa-548746278e22'::uuid, 'Crustacee'),
  ('01d2b3e1-c9fd-5cc4-a8aa-548746278e22'::uuid, 'Pește'),
  ('0dd88121-bb3b-5e01-b519-c8f44e455e16'::uuid, 'Pește'),
  ('0dd88121-bb3b-5e01-b519-c8f44e455e16'::uuid, 'Lapte'),
  ('0dd88121-bb3b-5e01-b519-c8f44e455e16'::uuid, 'Susan'),
  ('216adfdc-32cb-50a1-a2de-ca705a777e46'::uuid, 'Crustacee'),
  ('216adfdc-32cb-50a1-a2de-ca705a777e46'::uuid, 'Lapte'),
  ('216adfdc-32cb-50a1-a2de-ca705a777e46'::uuid, 'Susan'),
  ('f7c80208-96f2-5a52-a28e-400317bda5db'::uuid, 'Crustacee'),
  ('f7c80208-96f2-5a52-a28e-400317bda5db'::uuid, 'Lapte'),
  ('f7c80208-96f2-5a52-a28e-400317bda5db'::uuid, 'Pește'),
  ('ffb44936-865d-55cb-8002-31128fc7dee5'::uuid, 'Pește'),
  ('ffb44936-865d-55cb-8002-31128fc7dee5'::uuid, 'Lapte'),
  ('c37cbee4-c261-5d77-afc8-6d5e9facafe8'::uuid, 'Pește'),
  ('c37cbee4-c261-5d77-afc8-6d5e9facafe8'::uuid, 'Lapte'),
  ('c37cbee4-c261-5d77-afc8-6d5e9facafe8'::uuid, 'Cereale cu gluten'),
  ('75c9f8a8-5477-52d1-a71d-bb47617e8e10'::uuid, 'Crustacee'),
  ('75c9f8a8-5477-52d1-a71d-bb47617e8e10'::uuid, 'Lapte'),
  ('75c9f8a8-5477-52d1-a71d-bb47617e8e10'::uuid, 'Cereale cu gluten'),
  ('21473fe7-b3f9-599c-8a0e-ae83cd8a6ba1'::uuid, 'Cereale cu gluten'),
  ('21473fe7-b3f9-599c-8a0e-ae83cd8a6ba1'::uuid, 'Soia'),
  ('21473fe7-b3f9-599c-8a0e-ae83cd8a6ba1'::uuid, 'Susan'),
  ('6c4ff071-39b4-503d-8a5a-b1b3371da5d9'::uuid, 'Cereale cu gluten'),
  ('6c4ff071-39b4-503d-8a5a-b1b3371da5d9'::uuid, 'Soia'),
  ('6c4ff071-39b4-503d-8a5a-b1b3371da5d9'::uuid, 'Susan'),
  ('e059befc-8917-5f5a-a22d-c2f8926e4065'::uuid, 'Pește'),
  ('e059befc-8917-5f5a-a22d-c2f8926e4065'::uuid, 'Lapte'),
  ('1b52c69a-e0d4-5a70-af0f-019cc44661b4'::uuid, 'Pește'),
  ('1b52c69a-e0d4-5a70-af0f-019cc44661b4'::uuid, 'Lapte'),
  ('1b52c69a-e0d4-5a70-af0f-019cc44661b4'::uuid, 'Susan'),
  ('0a347d7a-533a-59af-b38b-7223c0c9a936'::uuid, 'Pește'),
  ('0a347d7a-533a-59af-b38b-7223c0c9a936'::uuid, 'Crustacee'),
  ('0a347d7a-533a-59af-b38b-7223c0c9a936'::uuid, 'Lapte'),
  ('b1e9bfb7-55a3-51f4-8ef7-da0f6e4ea32e'::uuid, 'Pește'),
  ('b1e9bfb7-55a3-51f4-8ef7-da0f6e4ea32e'::uuid, 'Lapte'),
  ('b1e9bfb7-55a3-51f4-8ef7-da0f6e4ea32e'::uuid, 'Susan')
) as v(pid, aname) join products p on p.id = v.pid join allergens a on a.name_ro = v.aname
on conflict do nothing;

commit;
