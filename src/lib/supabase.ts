import { createClient } from '@supabase/supabase-js'

// Config din variabile de mediu (vezi .env.example). Doar cheia publică "anon" (protejată de RLS) — niciodată service_role.
// Acceptă două seturi de nume (primul găsit câștigă):
//   VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY            (implicit Vite)
//   SOYU_PUBLIC_SUPABASE_URL / SOYU_PUBLIC_SUPABASE_ANON  (dacă Vercel nu permite numele de mai sus)
const env = import.meta.env
const url = (env.VITE_SUPABASE_URL ?? env.SOYU_PUBLIC_SUPABASE_URL) as string | undefined
const key = (env.VITE_SUPABASE_ANON_KEY ?? env.SOYU_PUBLIC_SUPABASE_ANON) as string | undefined

export const envOk = Boolean(url && key && !url.includes('<') && !key.includes('<'))
if (!envOk) console.error('[soyu] Lipsește configurarea Supabase (URL + cheia anon). Vezi .env.example; repornește `npm run dev` după ce o completezi.')

export const supabase = createClient(envOk ? url! : 'http://localhost', envOk ? key! : 'missing')
