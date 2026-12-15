# Soyu — meniu sushi + admin

React + Vite + Supabase.

## Setup
1. Creează proiectul în Supabase, rulează `supabase/schema.sql` în SQL Editor.
2. Authentication → Users → creează un utilizator admin (email + parolă), apoi în SQL Editor:
   `insert into admins (user_id) select id from auth.users where email = '<EMAIL_ADMIN>';`
3. `cp .env.example .env` și completează `VITE_SUPABASE_URL` + `VITE_SUPABASE_ANON_KEY` (doar cheia anon!).
4. `npm install && npm run dev`

- Meniu public: `/` (comutator RO/RU/EN, fallback pe RO dacă lipsește traducerea) · Admin: `/admin` (produse, categorii, ingrediente: nume și descriere în RO/RU/EN, gramaj, alergeni, poze)
- Securitatea e dată de RLS: oricine citește meniul, doar utilizatorii din `admins` scriu.
- Dezactivează înregistrarea publică în Supabase (Auth → Providers → Email → "Allow new users to sign up" off).
