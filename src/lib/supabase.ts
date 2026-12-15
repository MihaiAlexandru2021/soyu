import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined
const key = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined

// Config din variabile de mediu (vezi .env.example). Doar cheia publică "anon".
export const envOk = Boolean(url && key && !url.includes('<') && !key.includes('<'))
if (!envOk) console.error('[soyu] Lipsesc VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY din .env (repornește `npm run dev` după ce le completezi).')

export const supabase = createClient(envOk ? url! : 'http://localhost', envOk ? key! : 'missing')
