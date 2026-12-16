import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Doar variabilele cu aceste prefixe ajung în browser. NU adăuga prefix gol: ar expune orice secret din mediu.
// SOYU_PUBLIC_* = nume alternative (fără VITE_ / KEY) pentru platforme care blochează sau avertizează la acele nume (ex. Vercel).
export default defineConfig({ plugins: [react()], envPrefix: ['VITE_', 'SOYU_PUBLIC_'] })
