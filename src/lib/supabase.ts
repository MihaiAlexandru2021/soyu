import { createClient } from '@supabase/supabase-js'

// Config din variabile de mediu (vezi .env.example). Doar cheia publică "anon".
export const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL as string,
  import.meta.env.VITE_SUPABASE_ANON_KEY as string
)
