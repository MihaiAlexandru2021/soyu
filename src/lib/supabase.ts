import { createClient } from '@supabase/supabase-js'

// Config din variabile de mediu (vezi .env.example). Doar cheia publică "anon" (protejată de RLS) — niciodată service_role.
// Variabile: SOYU_PUBLIC_SUPABASE_URL și SOYU_PUBLIC_SUPABASE_ANON.
const env = import.meta.env
const url = env.SOYU_PUBLIC_SUPABASE_URL as string | undefined
const key = env.SOYU_PUBLIC_SUPABASE_ANON as string | undefined

export const envOk = Boolean(url && key && !url.includes('<') && !key.includes('<'))
if (!envOk) console.error('[soyu] Lipsește configurarea Supabase (URL + cheia anon). Vezi .env.example; repornește `npm run dev` după ce o completezi.')

export const supabase = createClient(envOk ? url! : 'http://localhost', envOk ? key! : 'missing')
