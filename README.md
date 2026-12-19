# Soyu — meniu sushi + admin

React + Vite + Supabase.

## Setup
1. Creează proiectul în Supabase și rulează în SQL Editor, în ordine:
   - `supabase/schema.sql` (instalare nouă) — sau, dacă ai rulat deja o versiune mai veche, doar `supabase/migrations/002_optional_quantities.sql`;
   - Nu ești sigur ce versiune ai rulat? Rulează `supabase/check_db.sql` (doar citește). Dacă lipsește ceva și nu ai date de păstrat, `supabase/reset_dev.sql` (șterge tot!) apoi `schema.sql` de la capăt;
   - `supabase/migrations/003_unique_names.sql`: nume unice (fără diferență de majuscule) la categorii, ingrediente și alergeni; rulează-l ÎNAINTE de seed;
   - `supabase/migrations/004_coming_soon.sql`: coloana `products.coming_soon` (fără ea, salvarea produselor din admin dă eroare);
   - `supabase/seed_drinks.sql` (opțional, după migrările 005 și 006): băuturile din factură, cu preț 0 și indisponibile până completezi prețurile;
   - `supabase/seed_menu.sql` (opțional): cele 19 produse din cartea tehnică, în RO/RU/EN, fără poze. Vezi `supabase/SEED_NOTES.md` pentru ce trebuie confirmat.
2. Authentication → Users → creează un utilizator admin (email + parolă), apoi în SQL Editor:
   `insert into admins (user_id) select id from auth.users where email = '<EMAIL_ADMIN>';`
3. `cp .env.example .env` și completează `SOYU_PUBLIC_SUPABASE_URL` + `SOYU_PUBLIC_SUPABASE_ANON` (doar cheia anon!).
4. `npm install && npm run dev`

- Meniu public: `/` (comutator RO/RU/EN, fallback pe RO dacă lipsește traducerea) · Admin: `/admin` (produse, categorii, ingrediente: nume și descriere în RO/RU/EN, gramaj, alergeni, poze)
- Securitatea e dată de RLS: oricine citește meniul, doar utilizatorii din `admins` scriu.
- Dezactivează înregistrarea publică în Supabase (Auth → Providers → Email → "Allow new users to sign up" off).

## Vercel — fără variabile de mediu
Configurarea publică (URL Supabase + cheia **publishable/anon**) e în `.env.production`, comis în repo; Vite o citește automat la build, deci nu setezi nimic în Vercel.
Cheia publishable e publică prin design (ajunge oricum în browser); datele sunt protejate de RLS.
Opțional, în Vercel poți seta `SOYU_PUBLIC_SITE_URL` (sau o adaugi în `.env.production`) pentru SEO (canonical, sitemap). Variabilele din Vercel au prioritate față de fișier.
Nu pune niciodată cheia `service_role` în frontend. Doar prefixul `SOYU_PUBLIC_` ajunge în browser (vezi `vite.config.ts`).
