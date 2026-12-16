-- ATENȚIE: ȘTERGE toate tabelele aplicației și datele din ele (inclusiv lista `admins`).
-- Folosește-l doar în dezvoltare, când baza e goală sau ai o schemă veche. Utilizatorii din Authentication NU se șterg.
-- După el rulezi: schema.sql -> seed_menu.sql -> INSERT INTO admins (din README).
drop policy if exists "public read images" on storage.objects;
drop policy if exists "admin write images" on storage.objects;
drop table if exists product_allergens, product_ingredients, product_variants, products,
                     ingredients, allergens, categories, admins cascade;
drop function if exists is_admin();
